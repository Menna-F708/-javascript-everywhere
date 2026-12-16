 
import path from "node:path";
import { fileURLToPath } from "node:url";

import { parseArgs } from "../problem-1/parseArgs.js";
import { formatTable } from "../problem-2/formatTable.js";
import { readJson, writeJsonAtomic } from "../problem-3/store.js";

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// db.json belongs to Problem 4 only
const DATA_FILE = path.join(__dirname, "db.json");

const VALID_STATUSES = ["todo", "in-progress", "done"];

const USAGE = `
Usage:
  node problem-4/cli.js list [--status <status>] [--json]
  node problem-4/cli.js add [--urgent] <title>
  node problem-4/cli.js edit <id> --title <new title>
  node problem-4/cli.js done <id>
  node problem-4/cli.js remove <id>
`;

// Print errors to stderr
function fail(message, code = 2) {
  console.error(message);
  process.exitCode = code;
}

// Read tasks
async function loadTasks() {
  return await readJson(DATA_FILE, []);
}

// Save tasks
async function saveTasks(tasks) {
  await writeJsonAtomic(DATA_FILE, tasks);
}

// Validate ID
function getValidId(value) {
  if (value === undefined || !/^\d+$/.test(String(value))) {
    return null;
  }

  const id = Number(value);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return null;
  }

  return id;
}

// LIST
async function listTasks(args, flags) {
  let tasks = await loadTasks();

  // Validate status
  if (flags.status !== undefined) {
    if (typeof flags.status !== "string" || !flags.status) {
      fail("Usage: list [--status <status>] [--json]");
      return;
    }

    if (!VALID_STATUSES.includes(flags.status)) {
      fail(`Unknown status: ${flags.status}`);
      return;
    }

    tasks = tasks.filter((task) => task.status === flags.status);
  }

  // JSON output
  if (flags.json) {
    console.log(JSON.stringify(tasks, null, 2));
    return;
  }

  // Table output
  console.log(formatTable(tasks));
}

// ADD
async function addTask(args, flags) {
  const title = args.join(" ").trim();

  if (!title) {
    fail("Usage: add [--urgent] <title>");
    return;
  }

  const tasks = await loadTasks();

  const nextId = Math.max(0, ...tasks.map((task) => Number(task.id) || 0)) + 1;

  const newTask = {
    id: nextId,
    status: "todo",
    title: flags.urgent ? `! ${title}` : title,
  };

  tasks.push(newTask);

  await saveTasks(tasks);

  console.log(`Task ${nextId} added successfully`);
}

// EDIT
async function editTask(args, flags) {
  const id = getValidId(args[0]);

  const newTitle = typeof flags.title === "string" ? flags.title.trim() : "";

  if (id === null || !newTitle) {
    fail("Usage: edit <id> --title <new title>");
    return;
  }

  const tasks = await loadTasks();

  const task = tasks.find((task) => Number(task.id) === id);

  if (!task) {
    fail(`Task ${id} not found`, 1);
    return;
  }

  task.title = newTitle;

  await saveTasks(tasks);

  console.log(`Task ${id} updated successfully`);
}

// DONE
async function doneTask(args) {
  const id = getValidId(args[0]);

  if (id === null) {
    fail("Usage: done <id>");
    return;
  }

  const tasks = await loadTasks();

  const task = tasks.find((task) => Number(task.id) === id);

  if (!task) {
    fail(`Task ${id} not found`, 1);
    return;
  }

  task.status = "done";

  await saveTasks(tasks);

  console.log(`Task ${id} marked as done`);
}

// REMOVE
async function removeTask(args) {
  const id = getValidId(args[0]);

  if (id === null) {
    fail("Usage: remove <id>");
    return;
  }

  const tasks = await loadTasks();

  const taskIndex = tasks.findIndex((task) => Number(task.id) === id);

  if (taskIndex === -1) {
    fail(`Task ${id} not found`, 1);
    return;
  }

  tasks.splice(taskIndex, 1);

  await saveTasks(tasks);

  console.log(`Task ${id} removed successfully`);
}

// MAIN
async function main() {
  const { command, args, flags } = parseArgs(process.argv.slice(2), {
    booleans: ["json", "urgent"],
  });

  switch (command) {
    case "list":
      await listTasks(args, flags);
      break;

    case "add":
      await addTask(args, flags);
      break;

    case "edit":
      await editTask(args, flags);
      break;

    case "done":
      await doneTask(args);
      break;

    case "remove":
      await removeTask(args);
      break;

    default:
      fail(USAGE);
  }
}

// Run CLI
main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
