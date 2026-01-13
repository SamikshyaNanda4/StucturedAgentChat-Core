import dotenv from "dotenv";

let loaded = false;

export function loadEnv(): void {
  if (loaded) return;
  function loadConfig(): void {
    dotenv.config();
    loaded = true;
  }
  loadConfig();
}
