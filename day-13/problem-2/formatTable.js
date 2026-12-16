 
export function formatTable(tasks) {
  const idWidth = Math.max(2, ...tasks.map((task) => String(task.id).length));

  const statusWidth = Math.max(6, ...tasks.map((task) => task.status.length));

  const header = [
    "id".padStart(idWidth),
    "status".padEnd(statusWidth),
    "title",
  ].join("  ");

  const separator = [
    "-".repeat(idWidth),
    "-".repeat(statusWidth),
    "-----",
  ].join("  ");

  const rows = tasks.map((task) => {
    const id = String(task.id).padStart(idWidth);
    const status = task.status.padEnd(statusWidth);

    const prefix = task.status === "done" ? "[x] " : "[ ] ";
    const title = prefix + task.title;

    return [id, status, title].join("  ");
  });

  return [header, separator, ...rows].join("\n");
}
