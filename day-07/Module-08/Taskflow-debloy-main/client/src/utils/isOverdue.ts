import type { Task } from "../types";

// An unfinished task is overdue once its due date is before today (local time).
export default function isOverdue(
  { dueDate, status }: Pick<Task, "dueDate" | "status">,
  today: Date = new Date(),
): boolean {
  if (!dueDate || status === "done") return false;

  const startOfToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  return new Date(`${dueDate}T00:00:00`) < startOfToday;
}
