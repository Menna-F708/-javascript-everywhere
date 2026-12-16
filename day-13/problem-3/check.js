import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import assert from "node:assert/strict";

import { readJson, writeJsonAtomic } from "./store.js";

// Create a temporary test directory
const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "safe-json-store-"));

try {
  // Test 1: Missing file returns fallback
  const missingFile = path.join(tempDir, "missing.json");

  const missingResult = await readJson(missingFile, []);

  assert.deepEqual(missingResult, []);

  console.log("Test 1 passed: Missing file returns fallback");

  // Test 2: Write and read valid JSON
  const file = path.join(tempDir, "tasks.json");

  const tasks = [{ id: 1 }];

  await writeJsonAtomic(file, tasks);

  const result = await readJson(file, []);

  assert.deepEqual(result, tasks);

  // Check that .tmp file does not exist
  const tempFile = file + ".tmp";

  await assert.rejects(fs.access(tempFile), {
    code: "ENOENT",
  });

  console.log("Test 2 passed: Write and read JSON successfully");

  // Test 3: Broken JSON throws an Error
  const brokenFile = path.join(tempDir, "broken.json");

  await fs.writeFile(brokenFile, "{broken", "utf-8");

  await assert.rejects(readJson(brokenFile, []), (error) => {
    assert.ok(error instanceof Error);
    assert.ok(error.message.includes("broken.json"));
    return true;
  });

  console.log("Test 3 passed: Broken JSON throws an Error");

  // Test 4: Create nested folders automatically
  const nestedFile = path.join(tempDir, "a", "b", "c.json");

  await writeJsonAtomic(nestedFile, 1);

  const nestedResult = await readJson(nestedFile, null);

  assert.equal(nestedResult, 1);

  console.log("Test 4 passed: Nested folders created successfully");

  console.log("\nAll 4 tests passed!");
} finally {
  // Clean up temporary test directory
  await fs.rm(tempDir, { recursive: true, force: true });
}
