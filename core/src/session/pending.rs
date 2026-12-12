//! Normalise approval and user-input requests, including a cold reconnect.
//! The host keeps the public Maps. Only the record receiving a partial update
//! crosses into Rust. A stale pending list must not revive a settled request.
use serde_json::{Value, json};
use std::collections::{HashSet, VecDeque};

const RECENT: usize = 200;

#[derive(Default)]
pub(super) struct Pending {
    approvals: VecDeque<Value>,
    questions: VecDeque<Value>,
}

fn remember(ids: &mut VecDeque<Value>, id: &Value) {
    if ids.contains(id) {
        return;
    }
    if ids.len() >= RECENT {
        ids.pop_front();
    }
    ids.push_back(id.clone());
}

fn copy_fields(to: &mut Value, from: &Value, fields: &[&str]) {
    for &key in fields {
        if let Some(v) = from.get(key) {
            to[key] = v.clone();
        }
    }
}

fn approval(p: &Value, now: &Value) -> Value {
    let mut record = json!({
        "approvalId":p["approvalId"], "receivedAt":now,
        "choices":p["availableChoices"].as_array().map(Vec::as_slice).unwrap_or_default(),
        "rawArgs":p.get("rawArgs").filter(|v| !v.is_null()).cloned().unwrap_or(json!("")),
        "protectedWrite":p["protectedWrite"] == true, "judgeEscalated":p["judgeEscalated"] == true
    });
    copy_fields(&mut record, p, &["toolName", "itemId", "turnId", "subject"]);
    if let Some(id) = p.get("currentRequirementId") {
        record["requirementId"] = id.clone();
    }
    record
}

// Never replace the identity, arguments or protective flags of a request
// with fields from an approval/updated notification.
fn merge(record: &mut Value, p: &Value, now: &Value) {
    if p["availableChoices"].is_array() {
        record["choices"] = p["availableChoices"].clone();
    }
    if let Some(id) = p.get("currentRequirementId") {
        record["requirementId"] = id.clone();
    }
    copy_fields(record, p, &["subject", "change"]);
    record["updatedAt"] = now.clone();
}

fn question(p: &Value, now: &Value, backfill: bool) -> Value {
    let mut record = json!({
        "userInputId":p["userInputId"], "receivedAt":now,
        "questions":p["questions"].as_array().map(Vec::as_slice).unwrap_or_default()
    });
    copy_fields(&mut record, p, &["itemId", "turnId"]);
    if backfill {
        copy_fields(&mut record, p, &["viewCursor", "sessionId"]);
    }
    json!({"type":"question", "question":record})
}

impl Pending {
    pub fn notice(&mut self, method: &str, args: &Value) -> Value {
        let (p, now) = (&args["params"], &args["now"]);
        let (aid, qid) = (&p["approvalId"], &p["userInputId"]);
        let event = match method {
            "approval/request" | "approval/requested" if !aid.is_null() => {
                json!({"type":"approval", "approval":approval(p,now)})
            }
            "approval/updated" if !aid.is_null() && !self.approvals.contains(aid) => {
                let Some(mut record) = args.get("previous").filter(|v| v.is_object()).cloned()
                else {
                    return json!({"backfill":true});
                };
                merge(&mut record, p, now);
                json!({"type":"approval","approval":record})
            }
            "approval/resolved" if !aid.is_null() => {
                remember(&mut self.approvals, aid);
                json!({"type":"approval-resolved","approvalId":aid,"decision":p["decision"]})
            }
            "userInput/requested" | "userInput/request" if !qid.is_null() => {
                question(p, now, false)
            }
            "userInput/settled" if !qid.is_null() => {
                remember(&mut self.questions, qid);
                json!({"type":"question-settled","userInputId":qid})
            }
            _ => return json!({}),
        };
        json!({"events":[event]})
    }

    pub fn recover(&self, args: &Value) -> Value {
        let (p, now, list) = (&args["params"], &args["now"], &args["result"]);
        let mut events = Vec::new();
        let mut approvals: HashSet<_> = rows(&args["approvals"]).iter().collect();
        let mut questions: HashSet<_> = rows(&args["questions"]).iter().collect();
        for row in rows(&list["approvals"]) {
            let id = &row["approvalId"];
            if id.is_null() || self.approvals.contains(id) || !approvals.insert(id) {
                continue;
            }
            let mut record = approval(row, now);
            if *id == p["approvalId"] {
                merge(&mut record, p, now);
            }
            events.push(json!({"type":"approval","approval":record}));
        }
        for row in rows(&list["userInputs"]) {
            let id = &row["userInputId"];
            if id.as_str().is_none_or(str::is_empty)
                || self.questions.contains(id)
                || !questions.insert(id)
            {
                continue;
            }
            events.push(question(row, now, true));
        }
        json!({"events":events})
    }
}

fn rows(value: &Value) -> &[Value] {
    value.as_array().map(Vec::as_slice).unwrap_or_default()
}
