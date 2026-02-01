import fs from "fs";
import path from "path";
import { Config } from "./types.js";

export function resolveEnvFiles(config: Config) {
  const masterFile = path.resolve(config.masterEnv);
  const masterFileName = path.basename(masterFile);

  let files: string[] = [];

  if (config.autoDiscover) {
    const all = fs.readdirSync(process.cwd());
    const discovered = all.filter(
        (f: string) =>
        f.startsWith(".env.") &&
        f !== masterFileName &&
        !config.ignore.includes(f) &&
        fs.statSync(f).isFile()
    );
    files.push(...discovered);
  }

  if (Array.isArray(config.additionalEnvFiles)) {
    files.push(...config.additionalEnvFiles);
  }

  return { masterFile, files: [...new Set(files)] };
}
