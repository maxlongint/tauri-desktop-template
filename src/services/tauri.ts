import { invoke } from "@tauri-apps/api/core";

export function getRuntimeInfo() {
  return invoke<string>("get_runtime_info");
}
