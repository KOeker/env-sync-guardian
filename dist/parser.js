export function parseMasterEnv(content) {
    const lines = content.split("\n");
    const result = [];
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line || line.startsWith("#"))
            continue;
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
export function parseEnvLines(content) {
    return content.split("\n");
}
