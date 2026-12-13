import { createContext, useContext } from "react";
import type { Status, Task } from "../types/type";

export type TasksContextValue = {
  tasks: Task[];
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  addTask: (task: Omit<Task, "id">) => Promise<boolean>;
  changeStatus: (id: number, status: Status) => Promise<boolean>;
  removeTask: (id: number) => Promise<boolean>;
};

export const TasksContext = createContext<TasksContextValue | undefined>(
  undefined,
);

export function useTasksContext(): TasksContextValue {
  const context = useContext(TasksContext);

  if (context === undefined) {
    throw new Error("useTasksContext must be used inside a <TasksProvider>");
  }

  return context;
}
