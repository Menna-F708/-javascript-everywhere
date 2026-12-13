import type { Task } from "../types";

export function getProgress(tasks: Task[]): { done: number; percent: number } {
  const done = tasks.filter((task) => task.status === "done").length;
  const percent =
    tasks.length === 0 ? 0 : Math.round((done / tasks.length) * 100);

  return { done, percent };
}
