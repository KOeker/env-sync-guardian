export function insertMissingKeysInOrder(masterKeys, targetContent) {
    const lines = targetContent.split("\n");
    const targetKeyPositions = {};
    const existingComments = new Set();
    lines.forEach((line, i) => {
        const trimmed = line.trim();
        if (trimmed.includes("=") && !trimmed.startsWith("#")) {
            const key = trimmed.split("=")[0].trim();
            targetKeyPositions[key] = i;
        }
        if (trimmed.startsWith("#")) {
            existingComments.add(trimmed);
        }
    });
    const newLines = [...lines];
    masterKeys.forEach((master, idx) => {
        const key = master.key;
        if (key in targetKeyPositions)
            return;
        let insertAt = newLines.length;
        for (let i = idx + 1; i < masterKeys.length; i++) {
            const nextKey = masterKeys[i].key;
            if (nextKey in targetKeyPositions) {
                insertAt = targetKeyPositions[nextKey];
                let checkIndex = insertAt - 1;
                const nextMasterKey = masterKeys[i];
                const masterHasExistingComment = master.comment && existingComments.has(master.comment);
                const nextKeyHasNoComment = !nextMasterKey.comment;
                if (!(masterHasExistingComment && nextKeyHasNoComment)) {
                    while (checkIndex >= 0) {
                        const prevLine = newLines[checkIndex].trim();
                        if (prevLine.startsWith("#")) {
                            insertAt = checkIndex;
                            checkIndex--;
                        }
                        else if (prevLine === "") {
                            insertAt = checkIndex;
                            checkIndex--;
                        }
                        else {
                            break;
                        }
                    }
                }
                break;
            }
        }
        const block = [];
        if (master.comment && !existingComments.has(master.comment)) {
            if (master.hasEmptyLineBeforeComment) {
                block.push("");
            }
            block.push(master.comment);
            existingComments.add(master.comment);
        }
        block.push(`${key}=`);
        newLines.splice(insertAt, 0, ...block);
        Object.keys(targetKeyPositions).forEach(k => {
            if (targetKeyPositions[k] >= insertAt) {
                targetKeyPositions[k] += block.length;
            }
        });
    });
    return newLines.join("\n");
}
