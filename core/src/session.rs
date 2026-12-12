//! Fold MSP notifications into the session view. Rust owns the transcript,
//! turn metadata and reconnection rules. The adapter applies small patches to
//! the live host and carries out the requested effects (I/O, billing, SSE).
mod pending;
mod transcript;

use pending::Pending;
use serde::Serialize;
use serde_json::{Value, json};
use transcript::{MAX_TOOL_TEXT, Transcript, describe_subject, render};

#[derive(Default, Serialize)]
#[serde(rename_all = "camelCase")]
struct View {
    load_status: Option<String>,
    attention: Vec<Value>,
    last_turn: Value,
    usage: Value,
    view_cursor: Value,
}

#[derive(Default)]
pub struct Session {
    view: View,
    items: Transcript,
    pending: Pending,
}

impl Session {
    pub fn dispatch(&mut self, op: &str, args: Value) -> Result<Value, String> {
        Ok(match op {
            "limits" => {
                json!({"maxToolText":MAX_TOOL_TEXT,"efforts":["none","minimal","low","medium","high","xhigh","max","ultra"]})
            }
            "render" => Value::String(render(&args)),
            "subject" => Value::String(describe_subject(&args)),
            "text" => Value::String(self.items.text(&args)),
            "items" => self.items.snapshot(),
            "view" => json!(self.view),
            "start" => {
                *self = Self::default();
                self.view.load_status = Some(args["status"].as_str().unwrap_or("idle").into());
                self.view.view_cursor = args["viewCursor"].clone();
                Value::Null
            }
            "detach" => {
                // A stopped session remains readable until the next start.
                self.view.load_status = None;
                self.view.attention.clear();
                Value::Null
            }
            "notice" => self.notify(args),
            "pending" => self.pending.recover(&args),
            _ => return Err(format!("Unknown session operation: {op}")),
        })
    }

    fn notify(&mut self, mut args: Value) -> Value {
        let method = args["method"].as_str().unwrap_or_default();
        let p = &args["params"];
        if p["viewCursor"].is_string() {
            self.view.view_cursor = p["viewCursor"].clone();
        }
        match method {
            "item/started" | "item/updated" | "item/completed" => {
                if !p["item"].is_object() {
                    return json!({});
                }
                let item = args["params"]["item"].take();
                item_event(self.items.upsert(item))
            }
            "item/delta" => item_event(self.items.delta(p)),
            "turn/started" => {
                self.view.last_turn = json!({"turnId":p["turnId"], "startedAt":args["now"]});
                json!({"status":"running", "session":{"activeTurnId":p["turnId"]},
                    "events":[{"type":"status","status":"running","turnId":p["turnId"]}]})
            }
            "turn/completed" => {
                self.view.last_turn = json!({
                    "turnId":p["turnId"],"terminal":p["terminal"],"error":p["error"],
                    "durationMs":p["durationMs"],"usage":p["usage"]
                });
                json!({"status":"idle","session":{"activeTurnId":null},
                    "events":[{"type":"turn","turn":self.view.last_turn},{"type":"status","status":"idle"}]})
            }
            "session/statusChanged" | "session/closed" => {
                // A load-status change is independent of turn progress.
                let closed = method == "session/closed";
                if closed {
                    self.view.load_status = Some("notLoaded".into());
                    self.view.attention.clear();
                } else {
                    if let Some(status) = p["status"].as_str() {
                        self.view.load_status = Some(status.into());
                    }
                    self.view.attention = p["attention"].as_array().cloned().unwrap_or_default();
                }
                if self.view.load_status.as_deref() == Some("notLoaded") {
                    return json!({"status":"off","unload":true,"closed":closed,"snapshot":true,
                        "events":[{"type":"status","status":"off"}]});
                }
                json!({"events":[{"type":"load","loadStatus":self.view.load_status,"attention":self.view.attention}]})
            }
            "session/contextUsage" => {
                self.view.usage = json!({"usedTokens":p["usedTokens"],"windowTokens":p["windowTokens"],"pressure":p["pressure"]});
                json!({"events":[{"type":"usage","usage":self.view.usage}]})
            }
            "session/approvalModeChanged" if p["mode"].is_string() => {
                let previous = &args["mode"];
                let source = p["source"].as_str().or_else(|| previous["source"].as_str());
                let command = p["commandId"]
                    .as_str()
                    .or_else(|| previous["lastCommandId"].as_str());
                json!({"snapshot":true,"session":{"approvalMode":{"mode":p["mode"],"source":source,"lastCommandId":command}}})
            }
            "session/modelChanged" if p["modelId"].as_str().is_some_and(|id| !id.is_empty()) => {
                json!({"snapshot":true,"session":{"modelId":p["modelId"]}})
            }
            "session/reasoningEffortChanged"
                if p["reasoningEffort"].as_str().is_some_and(|s| !s.is_empty()) =>
            {
                json!({"snapshot":true,"effort":p["reasoningEffort"]})
            }
            _ => self.pending.notice(method, &args),
        }
    }
}

fn item_event(event: Option<Value>) -> Value {
    match event {
        Some(event) => {
            // Move the (possibly large) item into the response without copying it again.
            let mut result = json!({});
            result["events"] = Value::Array(vec![event]);
            result
        }
        None => json!({}),
    }
}

#[cfg(test)]
mod tests;
