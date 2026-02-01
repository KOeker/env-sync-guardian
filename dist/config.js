import fs from "fs";
import path from "path";
export function loadConfig() {
    const configPath = path.join(process.cwd(), "env-sync-guardian.config.json");
    if (!fs.existsSync(configPath)) {
        throw new Error("Config file 'env-sync-guardian.config.json' not found");
    }
    return JSON.parse(fs.readFileSync(configPath, "utf8"));
}
