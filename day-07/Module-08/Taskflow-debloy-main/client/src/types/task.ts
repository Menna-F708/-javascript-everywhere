export type Priority = "low" | "medium" | "high";
export type Status = "todo" | "doing" | "done";

export type Task = {
  id: number;
  projectId: number;
  title: string;
  description: string;
  dueDate?: string;
  status: Status;
  priority?: Priority;
};

export type SortOption = "default" | "title" | "dueDate";
export type StatusFilter = Status | "all";
