import { MasterKey } from "./types.js";

export function parseMasterEnv(content: string): MasterKey[] {
  const lines = content.split("\n");
  const result: MasterKey[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (!line || line.startsWith("#")) continue;

    if (line.includes("=")) {
      const key = line.split("=")[0].trim();

      let comment = null;
      let hasEmptyLineBeforeComment = false;

      const prev = lines[i - 1]?.trim();
      if (prev && prev.startsWith("#")) {
        comment = prev;

        const beforeComment = lines[i - 2]?.trim();
        if (i >= 2 && beforeComment === "") {
          hasEmptyLineBeforeComment = true;
        }
      }

      result.push({ key, index: i, comment, hasEmptyLineBeforeComment });
    }
  }

  return result;
}

export function parseEnvLines(content: string) {
  return content.split("\n");
}
