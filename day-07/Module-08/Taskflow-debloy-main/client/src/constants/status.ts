import type { Status } from "../types";

export const STATUS_OPTIONS: { value: Status; label: string }[] = [
  { value: "todo", label: "To Do" },
  { value: "doing", label: "In Progress" },
  { value: "done", label: "Done" },
];

// What "Mark ..." should move a task to when its button is clicked.
export const NEXT_STATUS: Record<Status, Status> = {
  todo: "doing",
  doing: "done",
  done: "todo",
};
