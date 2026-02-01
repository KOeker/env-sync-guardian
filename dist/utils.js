import fs from "fs";
import path from "path";
export function resolveEnvFiles(config) {
    const masterFile = path.resolve(config.masterEnv);
    const masterFileName = path.basename(masterFile);
    let files = [];
    if (config.autoDiscover) {
        const all = fs.readdirSync(process.cwd());
        const discovered = all.filter((f) => f.startsWith(".env.") &&
            f !== masterFileName &&
            !config.ignore.includes(f) &&
            fs.statSync(f).isFile());
        files.push(...discovered);
    }
    if (Array.isArray(config.additionalEnvFiles)) {
        files.push(...config.additionalEnvFiles);
    }
    return { masterFile, files: [...new Set(files)] };
}
