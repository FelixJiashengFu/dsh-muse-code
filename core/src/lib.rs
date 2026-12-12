//! Pure Rust core. Each WebAssembly instance owns one independent copy of
//! the state and a synchronous request/response buffer. Only the Node host
//! can access the filesystem, clock, Muse subprocess and DSH APIs.
mod budget;
mod session;

use serde_json::Value;
use std::cell::RefCell;

#[derive(Default)]
struct Core {
    budget: budget::Budget,
    session: session::Session,
    buffer: Vec<u8>,
}

impl Core {
    fn dispatch(&mut self) -> Result<Value, String> {
        let (domain, op, args): (String, String, Value) =
            serde_json::from_slice(&self.buffer).map_err(|e| e.to_string())?;
        match domain.as_str() {
            "budget" => self.budget.dispatch(&op, args),
            "session" => self.session.dispatch(&op, args),
            _ => Err(format!("Unknown Muse domain: {domain}")),
        }
    }
}

thread_local! {
    static CORE: RefCell<Core> = RefCell::default();
}

// No raw memory ownership crosses this boundary. The returned range is
// valid until the next prepare/invoke call. The caller reacquires memory
// after every call because a growing wasm heap detaches previous views.
#[unsafe(no_mangle)]
pub extern "C" fn prepare(len: usize) -> *mut u8 {
    CORE.with_borrow_mut(|core| {
        core.buffer.resize(len, 0);
        core.buffer.as_mut_ptr()
    })
}

#[unsafe(no_mangle)]
pub extern "C" fn invoke() -> *const u8 {
    CORE.with_borrow_mut(|core| {
        let result = core.dispatch();
        core.buffer.clear();
        serde_json::to_writer(&mut core.buffer, &result).expect("JSON value is serializable");
        core.buffer.as_ptr()
    })
}

#[unsafe(no_mangle)]
pub extern "C" fn response_len() -> usize {
    CORE.with_borrow(|core| core.buffer.len())
}
