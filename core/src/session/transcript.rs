//! The ordered item buffer lives in Wasm. A delta crosses the boundary once
//! in each direction, irrespective of the length of the accumulated answer.
use serde_json::{Value, json};
use std::collections::{HashMap, VecDeque};

const MAX_ITEMS: usize = 400;
pub(super) const MAX_TOOL_TEXT: usize = 24_000;

#[derive(Default)]
pub(super) struct Transcript {
    order: VecDeque<Value>,
    items: HashMap<Value, Value>,
}

impl Transcript {
    pub fn snapshot(&self) -> Value {
        Value::Array(self.order.iter().map(|id| self.items[id].clone()).collect())
    }

    pub fn upsert(&mut self, item: Value) -> Option<Value> {
        let id = &item["itemId"];
        if !id.is_string() && !id.is_number() {
            return None;
        }
        if let Some(current) = self.items.get_mut(id) {
            if revision(&item) < revision(current) {
                return None;
            }
            // Full-item updates may still omit fields (e.g. streamed text).
            let Value::Object(update) = item else {
                return None;
            };
            current.as_object_mut()?.extend(update);
            return Some(json!({"type":"item", "item":current}));
        }
        if self.order.len() == MAX_ITEMS
            && let Some(oldest) = self.order.pop_front()
        {
            self.items.remove(&oldest);
        }
        self.order.push_back(id.clone());
        let event = json!({"type":"item","item":item});
        self.items.insert(id.clone(), item);
        Some(event)
    }

    pub fn delta(&mut self, params: &Value) -> Option<Value> {
        let id = &params["itemId"];
        let item = self.items.get_mut(id)?;
        let field = params["field"]
            .as_str()
            .filter(|s| !s.is_empty())
            .unwrap_or("text");
        let delta = string(&params["delta"]);
        let target = delta_target(item, field)?;
        if let Value::String(text) = target {
            text.push_str(&delta);
        } else {
            *target = Value::String(string(target) + &delta);
        }
        Some(json!({"type":"delta","itemId":id,"field":field,"delta":delta}))
    }

    pub fn text(&self, args: &Value) -> String {
        let limit = args["limit"].as_f64().unwrap_or(40.).clamp(1., 200.) as usize;
        let filter = args["kinds"].as_str().filter(|s| !s.is_empty());
        let selected: Vec<_> = self
            .order
            .iter()
            .rev()
            .map(|id| &self.items[id])
            .filter(|item| {
                let kind = item["kind"].as_str().unwrap_or_default();
                !matches!(
                    kind,
                    "reminderChild" | "hookRun" | "monitorFeed" | "scheduledFire" | "damagedRange"
                ) && filter.is_none_or(|kinds| {
                    kinds
                        .split(',')
                        .any(|s| !s.trim().is_empty() && s.trim() == kind)
                })
            })
            .take(limit)
            .collect();
        if selected.is_empty() {
            return "（暂无对话内容）".into();
        }
        let mut output = String::new();
        let mut remaining = MAX_TOOL_TEXT;
        for item in selected.into_iter().rev() {
            if !output.is_empty() {
                output.push('\n');
                remaining -= 1;
            }
            let line = render(item);
            let part = prefix(&line, remaining);
            output.push_str(part);
            remaining -= part.encode_utf16().count();
            if remaining == 0 || part.len() != line.len() {
                break;
            }
        }
        output
    }
}

fn revision(item: &Value) -> f64 {
    let rev = &item["revision"];
    rev.as_f64()
        .or_else(|| rev.as_str()?.parse().ok())
        .unwrap_or_default()
}

// Field paths are also sent to JavaScript. Restrict both traversal and
// allocation before touching the document, including sparse array indices.
fn delta_target<'a>(item: &'a mut Value, field: &str) -> Option<&'a mut Value> {
    if matches!(
        field.split('.').next(),
        Some("itemId" | "revision" | "kind")
    ) {
        return None;
    }
    let mut depth = 0;
    for part in field.split('.') {
        depth += 1;
        if depth > 24 || matches!(part, "" | "__proto__" | "constructor" | "prototype") {
            return None;
        }
        if part.bytes().all(|c| c.is_ascii_digit()) && part.parse::<usize>().ok()? >= 4096 {
            return None;
        }
    }
    let mut current = item;
    for part in field.split('.') {
        let numeric = part.bytes().all(|c| c.is_ascii_digit());
        if !current.is_object() && !current.is_array() {
            *current = if numeric { json!([]) } else { json!({}) };
        }
        if numeric {
            let index: usize = part.parse().ok()?;
            let array = current.as_array_mut()?;
            if array.len() <= index {
                array.resize(index + 1, Value::Null);
            }
            current = &mut array[index];
        } else {
            current = current.as_object_mut()?.entry(part).or_insert(Value::Null);
        }
    }
    Some(current)
}

// The public tool limits count JavaScript UTF-16 code units. Never split an
// astral character at a truncation boundary.
fn prefix(text: &str, mut units: usize) -> &str {
    if text.len() <= units {
        return text;
    }
    for (i, ch) in text.char_indices() {
        if units < ch.len_utf16() {
            return &text[..i];
        }
        units -= ch.len_utf16();
    }
    text
}

fn string(value: &Value) -> String {
    match value {
        Value::Null => String::new(),
        Value::String(s) => s.clone(),
        Value::Array(items) => items.iter().map(string).collect::<Vec<_>>().join(","),
        Value::Object(_) => "[object Object]".into(),
        _ => value.to_string(),
    }
}

pub(super) fn describe_subject(subject: &Value) -> String {
    if subject.is_null() {
        return "未知操作".into();
    }
    let kind = subject["kind"].as_str().unwrap_or_default();
    let value = match kind {
        "shell" => &subject["command"],
        "fileAccess" => &subject["path"],
        "network" => {
            return ["host", "port"]
                .iter()
                .filter_map(|k| subject.get(k))
                .map(string)
                .collect::<Vec<_>>()
                .join(":");
        }
        _ => {
            return ["target", "toolName", "path"]
                .iter()
                .filter_map(|k| subject.get(k))
                .find(|v| !v.is_null())
                .map(string)
                .unwrap_or_default();
        }
    };
    if value.is_null() {
        kind.into()
    } else {
        string(value)
    }
}

pub(super) fn render(item: &Value) -> String {
    let status = match item["status"].as_str() {
        Some("inProgress") => String::new(),
        s => format!(" ({})", s.unwrap_or("undefined")),
    };
    let output = || {
        item.get("visibleOutput")
            .map_or_else(String::new, |v| format!("\n{}", prefix(&string(v), 1500)))
    };
    match item["kind"].as_str() {
        Some("userMessage") => format!("用户: {}", string(&item["text"])),
        Some("agentMessage") => format!("Muse{status}: {}", string(&item["text"])),
        Some("reasoning") => {
            let text = if item["text"].is_null() {
                item["summary"]
                    .as_array()
                    .map(|arr| arr.iter().map(string).collect::<Vec<_>>().join(" / "))
                    .unwrap_or_default()
            } else {
                string(&item["text"])
            };
            prefix(&format!("[思考{status}] {text}"), 1200).to_owned()
        }
        Some("toolCall") => {
            let tool = item["tool"].as_str().unwrap_or("tool");
            let line = item
                .get("statusLine")
                .map_or_else(String::new, |v| format!(" — {}", string(v)));
            format!("[工具{status}] {tool}{line}{}", output())
        }
        Some("userShell") => {
            let exit = item
                .get("exitCode")
                .map_or_else(String::new, |v| format!(" → exit {}", string(v)));
            format!(
                "[终端{status}] $ {}{exit}{}",
                string(&item["commandText"]),
                output()
            )
        }
        Some("compaction") => format!("[上下文压缩{status}]"),
        kind => {
            let text = item
                .get("fallbackText")
                .filter(|v| !v.is_null())
                .unwrap_or(&item["text"]);
            prefix(
                &format!("[{}{status}] {}", kind.unwrap_or("undefined"), string(text)),
                1000,
            )
            .to_owned()
        }
    }
}
