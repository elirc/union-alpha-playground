// Finds the OpenRouter key: env var first, then the per-user variable stored by `setx`.
import { execFileSync } from "node:child_process";

export function getKey() {
  if (process.env.OPENROUTER_API_KEY) return process.env.OPENROUTER_API_KEY;
  if (process.platform === "win32") {
    try {
      const out = execFileSync(
        "reg",
        ["query", "HKCU\\Environment", "/v", "OPENROUTER_API_KEY"],
        { encoding: "utf8" },
      );
      const m = out.match(/REG_\w+\s+(\S+)/);
      if (m) return m[1];
    } catch {}
  }
  return "";
}
