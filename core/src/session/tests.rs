use super::*;

fn notify(session: &mut Session, method: &str, params: Value) -> Value {
    session
        .dispatch(
            "notice",
            json!({"method":method, "params":params, "now":123}),
        )
        .unwrap()
}

#[test]
fn revision_and_incremental_output_are_independent() {
    let mut s = Session::default();
    let item = json!({"itemId":"a","kind":"reasoning","status":"inProgress","revision":5});
    notify(&mut s, "item/started", json!({"item":item}));
    for (field, delta) in [
        ("summary.0", "一"),
        ("summary.1", "二"),
        ("summary.1", "🌱"),
    ] {
        let p = json!({"itemId":"a","field":field,"delta":delta});
        let result = notify(&mut s, "item/delta", p);
        assert_eq!(
            result,
            json!({"events":[{"type":"delta","itemId":"a","field":field,"delta":delta}]})
        );
    }
    let stale = json!({"item":{"itemId":"a","revision":4,"summary":["stale"]}});
    assert_eq!(notify(&mut s, "item/updated", stale), json!({}));
    notify(
        &mut s,
        "item/completed",
        json!({"item":{"itemId":"a","status":"completed","revision":6}}),
    );
    assert_eq!(s.items.text(&Value::Null), "[思考 (completed)] 一 / 二🌱");
}

#[test]
fn history_bound_applies_to_index_and_snapshot() {
    let mut s = Session::default();
    for id in 0..402 {
        s.items
            .upsert(json!({"itemId":id,"kind":"userMessage","text":id.to_string()}));
    }
    s.items
        .upsert(json!({"itemId":403,"kind":"monitorFeed","text":"hidden"}));
    let snapshot = s.items.snapshot();
    assert_eq!(snapshot.as_array().unwrap().len(), 400);
    assert_eq!(snapshot[0]["itemId"], 3);
    assert!(s.items.delta(&json!({"itemId":2,"delta":"old"})).is_none());
    assert_eq!(s.items.text(&json!({"limit":2})), "用户: 400\n用户: 401");
    assert_eq!(s.items.text(&json!({"limit":9999})).lines().count(), 200);
    assert_eq!(
        s.items.text(&json!({"kinds":"toolCall"})),
        "（暂无对话内容）"
    );
}

#[test]
fn rejected_field_paths_have_no_effect() {
    let mut s = Session::default();
    let item = json!({"itemId":"x","kind":"agentMessage"});
    s.items.upsert(item.clone());
    for field in [
        "itemId",
        "revision",
        "__proto__.text",
        "foo.constructor.text",
        "summary.2000000000",
        "a..b",
    ] {
        assert!(
            s.items
                .delta(&json!({"itemId":"x","field":field,"delta":"bad"}))
                .is_none()
        );
    }
    assert_eq!(s.items.snapshot(), json!([item]));
}

#[test]
fn text_limits_are_utf16_safe() {
    let mut s = Session::default();
    s.items.upsert(json!({"itemId":"a","kind":"agentMessage","status":"inProgress","text":"🚀".repeat(13_000)}));
    let line = s.items.text(&Value::Null);
    assert_eq!(line.encode_utf16().count(), MAX_TOOL_TEXT);
    let output = render(
        &json!({"kind":"toolCall","tool":"read","status":"completed","visibleOutput":format!("a{}", "🌱".repeat(900))}),
    );
    assert_eq!(output.lines().last().unwrap().encode_utf16().count(), 1499);
}

#[test]
fn recover_only_pending_requests_and_apply_current_stage() {
    let mut s = Session::default();
    notify(&mut s, "approval/resolved", json!({"approvalId":"old"}));
    notify(
        &mut s,
        "userInput/settled",
        json!({"userInputId":"settled"}),
    );
    let params = json!({"approvalId":"a","currentRequirementId":"r2","toolName":"must not override","availableChoices":["new"]});
    assert_eq!(
        notify(&mut s, "approval/updated", params.clone()),
        json!({"backfill":true})
    );
    let result = s.dispatch("pending",json!({
        "now":100,"approvals":["known"],"questions":[],"params":params,
        "result":{
            "approvals":[{"approvalId":"old"},{"approvalId":"known"},{"approvalId":"a","toolName":"write","protectedWrite":true,"availableChoices":["old"]}],
            "userInputs":[{"userInputId":"settled"},{"userInputId":"new","viewCursor":"c2"},{"userInputId":"new"}]
        }
    })).unwrap();
    assert_eq!(result["events"].as_array().unwrap().len(), 2);
    let approval = &result["events"][0]["approval"];
    assert_eq!(approval["toolName"], "write");
    assert_eq!(approval["protectedWrite"], true);
    assert_eq!(approval["choices"], json!(["new"]));
    assert_eq!(approval["requirementId"], "r2");
    let question = &result["events"][1]["question"];
    assert_eq!(
        question,
        &json!({"userInputId":"new","questions":[],"viewCursor":"c2","receivedAt":100})
    );
}

#[test]
fn loading_does_not_override_turn_status_and_new_sessions_reset() {
    let mut s = Session::default();
    let started = notify(&mut s, "turn/started", json!({"turnId":"t"}));
    assert_eq!(started["status"], "running");
    let change = notify(
        &mut s,
        "session/statusChanged",
        json!({"status":"idle","attention":["needsApproval"],"viewCursor":"c1"}),
    );
    assert!(change.get("status").is_none());
    assert_eq!(s.view.last_turn["turnId"], "t");
    assert_eq!(s.view.view_cursor, "c1");
    let end = notify(
        &mut s,
        "session/statusChanged",
        json!({"status":"notLoaded"}),
    );
    assert_eq!(end["unload"], true);
    s.dispatch("start", json!({"status":"idle","viewCursor":"c2"}))
        .unwrap();
    assert_eq!(s.view.last_turn, Value::Null);
    assert_eq!(s.view.view_cursor, "c2");
    assert!(s.view.attention.is_empty());
}
