use std::{cell::RefCell, thread, time::Duration};

use discord_presence::Client;
use tauri::command;

thread_local! {
    static RPC: RefCell<Option<Client>> = RefCell::new(None);
}

fn start_rpc(app_id: u64) {
    let mut client = Client::new(app_id);
    client.start();

    RPC.with(|rpc| {
        *rpc.borrow_mut() = Some(client);

        loop {
            thread::sleep(Duration::from_secs(16));
        }
    });
}

fn set_presence(state: &str, details: &str) {
    RPC.with(|rpc| {
        if let Some(ref mut client) = *rpc.borrow_mut() {
            _ = client.set_activity(|act| {
                act.state(state)
                    .details(details)
                    .assets(|assets| assets.large_image("logo").large_text("Panda Launcher"))
            });
        }
    });
}

fn clear_presence() {
    RPC.with(|rpc| {
        if let Some(ref mut client) = *rpc.borrow_mut() {
            _ = client.clear_activity();
        }
    });
}

#[command]
pub fn rpc_start(app_id: u64) {
    start_rpc(app_id);
}

#[command]
pub fn rpc_set(state: String, details: String) {
    set_presence(&state, &details);
}

#[command]
pub fn rpc_clear() {
    clear_presence();
}
