import type { Task } from "../types";

// Number of unfinished tasks due from today up to 6 days later.
export default function countDueThisWeek(
  tasks: Task[],
  today: Date = new Date(),
): number {
  const start = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  const end = new Date(start);
  end.setDate(end.getDate() + 6);

  return tasks.filter((task) => {
    if (task.status === "done" || !task.dueDate) return false;

    const due = new Date(`${task.dueDate}T00:00:00`);

    return due >= start && due <= end;
  }).length;
}
