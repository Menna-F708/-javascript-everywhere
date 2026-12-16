 
import { formatTable } from "./formatTable.js";

const tests = [
  {
    name: "Test 1 - Example",
    tasks: [
      { id: 1, title: "Design login", status: "in-progress" },
      { id: 12, title: "Docs", status: "done" },
    ],
  },
  {
    name: "Test 2 - Empty list",
    tasks: [],
  },
  {
    name: "Test 3 - 3-digit ID",
    tasks: [
      { id: 123, title: "Login", status: "todo" },
      { id: 5, title: "Register", status: "done" },
    ],
  },
  {
    name: "Test 4 - Long status",
    tasks: [
      { id: 1, title: "Fix bug", status: "very-long-status" },
      { id: 22, title: "Docs", status: "done" },
    ],
  },
];

for (const test of tests) {
  console.log(formatTable(test.tasks).replace(/ /g, "·"));
  console.log();
}
