use serde::{Deserialize, Serialize};
use std::fs;
use tauri::{Manager, PhysicalPosition, PhysicalSize, WebviewWindow};

const MIN_WIDTH: u32 = 960;
const MIN_HEIGHT: u32 = 720;

#[derive(Debug, Serialize, Deserialize)]
struct WindowBounds {
    x: i32,
    y: i32,
    width: u32,
    height: u32,
}

fn state_path(window: &WebviewWindow) -> Result<std::path::PathBuf, String> {
    let dir = window.app_handle().path().app_local_data_dir().map_err(|e| e.to_string())?;
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    Ok(dir.join("window-state.json"))
}

pub fn restore(window: &WebviewWindow) {
    let Ok(path) = state_path(window) else { return };
    let Ok(bytes) = fs::read(path) else { return };
    let Ok(bounds) = serde_json::from_slice::<WindowBounds>(&bytes) else { return };
    let width = bounds.width.clamp(MIN_WIDTH, 7680);
    let height = bounds.height.clamp(MIN_HEIGHT, 4320);
    let _ = window.set_size(PhysicalSize::new(width, height));
    let _ = window.set_position(PhysicalPosition::new(bounds.x, bounds.y));
}

pub fn persist(window: &WebviewWindow) {
    if window.is_minimized().unwrap_or(false) || window.is_fullscreen().unwrap_or(false) {
        return;
    }
    let (Ok(position), Ok(size), Ok(path)) =
        (window.outer_position(), window.outer_size(), state_path(window))
    else {
        return;
    };
    let bounds = WindowBounds {
        x: position.x,
        y: position.y,
        width: size.width.max(MIN_WIDTH),
        height: size.height.max(MIN_HEIGHT),
    };
    let Ok(bytes) = serde_json::to_vec(&bounds) else { return };
    let temp = path.with_extension("json.tmp");
    if fs::write(&temp, bytes).is_ok() {
        let _ = fs::rename(temp, path);
    }
}

