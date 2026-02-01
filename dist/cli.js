#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { loadConfig } from "./config.js";
import { resolveEnvFiles } from "./utils.js";
import { parseMasterEnv } from "./parser.js";
import { findMissing } from "./compare.js";
import { insertMissingKeysInOrder } from "./repair.js";
const command = process.argv[2];
if (command === "init") {
    const configPath = path.join(process.cwd(), "env-sync-guardian.config.json");
    if (fs.existsSync(configPath)) {
        console.log("  env-sync-guardian.config.json already exists in this directory");
        console.log(`  Location: ${configPath}`);
        process.exit(0);
    }
    const defaultConfig = {
        masterEnv: ".env",
        autoDiscover: true,
        additionalEnvFiles: [],
        ignore: []
    };
    try {
        fs.writeFileSync(configPath, JSON.stringify(defaultConfig, null, 2), "utf-8");
        console.log("✓ Created env-sync-guardian.config.json");
        console.log(`  Location: ${configPath}`);
        console.log("\n  Edit this file to configure your sync settings:");
        console.log("   - Set your master .env file path");
        console.log("   - Add files to ignore array");
        console.log("   - Add additional env files to sync");
        process.exit(0);
    }
    catch (error) {
        console.error(`Error creating config file: ${error.message}`);
        process.exit(2);
    }
}
const mode = command;
if (!mode || !["check", "fix"].includes(mode)) {
    console.log("env-sync-guardian - CLI tool for .env file synchronization\n");
    console.log("Usage: env-sync-guardian <command>\n");
    console.log("Commands:");
    console.log("  init   Create env-sync-guardian.config.json config file");
    console.log("  check  Compare env files and report missing keys");
    console.log("  fix    Insert missing keys into env files\n");
    console.log("Examples:");
    console.log("  env-sync-guardian init");
    console.log("  env-sync-guardian check");
    console.log("  env-sync-guardian fix");
    process.exit(1);
}
const config = loadConfig();
const { masterFile, files } = resolveEnvFiles(config);
const masterContent = fs.readFileSync(masterFile, "utf8");
const masterParsed = parseMasterEnv(masterContent);
const masterKeys = masterParsed.map(m => m.key);
let hasMissing = false;
files.forEach(file => {
    const content = fs.readFileSync(file, "utf8");
    const lines = content.split("\n");
    const otherKeys = lines
        .filter(l => l.includes("=") && !l.trim().startsWith("#"))
        .map(l => l.split("=")[0].trim());
    const missing = findMissing(masterKeys, otherKeys);
    if (missing.length > 0) {
        hasMissing = true;
        console.log(`[${file}] Missing keys:`);
        missing.forEach(k => console.log(`  - ${k}`));
        if (mode === "fix") {
            const updated = insertMissingKeysInOrder(masterParsed, content);
            fs.writeFileSync(file, updated);
            console.log(`→ Fixed ${file}`);
        }
    }
});
if (!hasMissing) {
    console.log("All env files are in sync with .env 🎉");
    process.exit(0);
}
if (mode === "check") {
    process.exit(1);
}
