use serde_json::Value;
use std::{
    fs::{self, OpenOptions},
    io::Write,
    path::{Path, PathBuf},
    sync::atomic::{AtomicU64, Ordering},
};
use tauri::{AppHandle, Manager};

const SAVE_FILE: &str = "save-store.json";
static TEMP_SEQUENCE: AtomicU64 = AtomicU64::new(0);

fn data_dir(app: &AppHandle) -> Result<PathBuf, String> {
    let dir = app.path().app_local_data_dir().map_err(|e| e.to_string())?;
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    dir.canonicalize().map_err(|e| e.to_string())
}

fn checked_save_path(app: &AppHandle, file_name: &str) -> Result<PathBuf, String> {
    // Restrict callers to one plain filename. Separators, traversal, hidden
    // names, and alternate extensions never reach filesystem resolution.
    let stem = file_name.strip_suffix(".json").ok_or("Save name must end in .json")?;
    if stem.is_empty()
        || stem.len() > 64
        || !stem.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'_' || b == b'-')
    {
        return Err("Invalid save filename".into());
    }

    let root = data_dir(app)?;
    let candidate = root.join(file_name);
    if let Ok(metadata) = fs::symlink_metadata(&candidate) {
        if metadata.file_type().is_symlink() || !metadata.is_file() {
            return Err("Save path must be a regular file inside app data".into());
        }
        let canonical = candidate.canonicalize().map_err(|e| e.to_string())?;
        if !canonical.starts_with(&root) {
            return Err("Save path escapes app data".into());
        }
    } else if candidate.parent() != Some(Path::new(&root)) {
        return Err("Save path escapes app data".into());
    }
    Ok(candidate)
}

#[tauri::command]
pub fn load_save_store(app: AppHandle, file_name: Option<String>) -> Result<Option<Value>, String> {
    let file_name = file_name.unwrap_or_else(|| SAVE_FILE.to_owned());
    let path = checked_save_path(&app, &file_name)?;
    match fs::read(&path) {
        Ok(bytes) => serde_json::from_slice(&bytes)
            .map(Some)
            .map_err(|e| format!("Save file contains invalid JSON: {e}")),
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => Ok(None),
        Err(error) => Err(error.to_string()),
    }
}

#[tauri::command]
pub fn write_save_store(
    app: AppHandle,
    contents: Value,
    file_name: Option<String>,
) -> Result<(), String> {
    let file_name = file_name.unwrap_or_else(|| SAVE_FILE.to_owned());
    let path = checked_save_path(&app, &file_name)?;
    let root = data_dir(&app)?;
    let bytes = serde_json::to_vec(&contents).map_err(|e| e.to_string())?;
    let sequence = TEMP_SEQUENCE.fetch_add(1, Ordering::Relaxed);
    let temp_path = root.join(format!(".{file_name}.{}.{}.tmp", std::process::id(), sequence));
    let mut temp = OpenOptions::new()
        .write(true)
        .create_new(true)
        .open(&temp_path)
        .map_err(|e| e.to_string())?;
    if let Err(error) = temp.write_all(&bytes) {
        let _ = fs::remove_file(&temp_path);
        return Err(error.to_string());
    }
    drop(temp);
    if let Err(error) = fs::rename(&temp_path, &path) {
        let _ = fs::remove_file(&temp_path);
        return Err(error.to_string());
    }
    Ok(())
}
