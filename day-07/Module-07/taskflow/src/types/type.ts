// import type { ReactNode } from "react";
// export type Priority = "low" | "medium" | "high";
// export type Status = "todo" | "doing" | "done";
// export type Task = {
//   id: number;
//   title: string;
//   description: string;
//   dueDate?: string;
//   status: Status;
//   priority?: Priority;
//   late?: boolean;
// };

// export type TaskCardProps = Task & {
//   onDelete: (id: number) => void;
//   onStatusChange: (id: number, status: Status) => void;
//   onDuplicate: (task: Omit<Task, "id">) => void;
// };
// export type BadgeTone = "neutral" | "warning" | "danger";
// export type BadgeProps = {
//   children: React.ReactNode;
//   tone?: BadgeTone;
// };

// export type SectionProps = {
//   title: string;
//   action?: ReactNode;
//   children: ReactNode;
// };

// export type SortOption = "default" | "title" | "dueDate";
// export type StatusFilter = Status | "all";



import type { ReactNode } from "react";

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
  late?: boolean;
};

export type TaskCardProps = Task & {
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: Status) => void;
  onDuplicate: (task: Omit<Task, "id">) => void;
};

export type BadgeTone = "neutral" | "warning" | "danger";

export type BadgeProps = {
  children: React.ReactNode;
  tone?: BadgeTone;
};

export type SectionProps = {
  title: string;
  action?: ReactNode;
  children: ReactNode;
};

export type SortOption = "default" | "title" | "dueDate";
export type StatusFilter = Status | "all";
 
export type Project = {
  id: number;
  name: string;
  message: string;
};

export type User = {
  id: number;
  name: string;
  email: string;
};