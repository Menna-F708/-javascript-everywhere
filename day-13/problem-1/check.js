 
import assert from "node:assert/strict";
import { parseArgs } from "./parseArgs.js";

function test(name, argv, options, expected) {
  const actual = parseArgs(argv, options);

  console.log(`\n${name}`);
  console.log("Input:", JSON.stringify(argv));
  console.log("Options:", JSON.stringify(options));
  console.log("Result:", JSON.stringify(actual));
  console.log("Expected:", JSON.stringify(expected));

  assert.deepEqual(actual, expected);

  console.log("Status: PASSED");
}

// Test 1
test("Test 1", ["add", "Buy", "milk"], undefined, {
  command: "add",
  args: ["Buy", "milk"],
  flags: {},
});

// Test 2
test("Test 2", ["list", "--status", "done"], undefined, {
  command: "list",
  args: [],
  flags: { status: "done" },
});

// Test 3
test(
  "Test 3",
  ["list", "--status=todo", "--json"],
  { booleans: ["json", "urgent"] },
  {
    command: "list",
    args: [],
    flags: { status: "todo", json: true },
  },
);

// Test 4
test(
  "Test 4",
  ["add", "--urgent", "Pay", "rent"],
  { booleans: ["json", "urgent"] },
  {
    command: "add",
    args: ["Pay", "rent"],
    flags: { urgent: true },
  },
);

// Test 5
test("Test 5", ["add", "--urgent", "Pay", "rent"], undefined, {
  command: "add",
  args: ["rent"],
  flags: { urgent: "Pay" },
});

// Test 6
test("Test 6", ["add", "--", "--weird", "title"], undefined, {
  command: "add",
  args: ["--weird", "title"],
  flags: {},
});

// Test 7
test("Test 7", [], undefined, {
  command: null,
  args: [],
  flags: {},
});

// Test 8
test("Test 8", ["--json"], undefined, {
  command: null,
  args: [],
  flags: { json: true },
});

// Test 9
test("Test 9", ["list", "--status="], undefined, {
  command: "list",
  args: [],
  flags: { status: "" },
});

// Test 10
test("Test 10", ["list", "--status"], undefined, {
  command: "list",
  args: [],
  flags: { status: true },
});

console.log("\nAll tests completed!");
