import assert from "node:assert/strict";
import { test } from "node:test";
import { parseMasterEnv } from "../dist/parser.js";
import { findMissing } from "../dist/compare.js";
import { insertMissingKeysInOrder } from "../dist/repair.js";

test("inserts missing keys in master order without copying secret values", () => {
  const master = parseMasterEnv("# Database\nDB_URL=secret\nAPI_KEY=top-secret\nPORT=3000");
  const target = "PORT=8080";
  assert.deepEqual(findMissing(master.map(entry => entry.key), ["PORT"]), ["DB_URL", "API_KEY"]);

  const result = insertMissingKeysInOrder(master, target);
  assert.match(result, /DB_URL=\nAPI_KEY=\nPORT=8080/);
  assert.ok(result.includes("# Database"));
  assert.ok(!result.includes("secret"));
});
