mod common;
mod discord;
mod system;

pub use discord::*;
pub use system::*;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            // Discord
            rpc_start,
            rpc_set,
            rpc_clear,
            // System
            hide_launcher,
            show_launcher
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
