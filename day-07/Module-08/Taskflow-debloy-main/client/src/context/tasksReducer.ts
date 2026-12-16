import type { Task } from "../types";

export type TasksState = {
  tasks: Task[];
  isLoading: boolean; // first load of the tasks
  pending: number; // number of requests running right now
  error: string | null;
};

export type TasksAction =
  | { type: "tasks_loaded"; tasks: Task[] }
  | { type: "tasks_load_failed" }
  | { type: "task_added"; task: Task }
  | { type: "task_updated"; task: Task }
  | { type: "task_removed"; id: number }
  | { type: "request_started" }
  | { type: "request_succeeded" }
  | { type: "request_failed"; error: string };

export const initialTasksState: TasksState = {
  tasks: [],
  isLoading: true,
  pending: 0,
  error: null,
};

export function tasksReducer(
  state: TasksState,
  action: TasksAction,
): TasksState {
  switch (action.type) {
    case "tasks_loaded":
      return { ...state, tasks: action.tasks, isLoading: false };

    case "tasks_load_failed":
      return { ...state, isLoading: false };

    case "task_added":
      return { ...state, tasks: [...state.tasks, action.task] };

    case "task_updated":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.task.id ? action.task : task,
        ),
      };

    case "task_removed":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.id),
      };

    case "request_started":
      return { ...state, pending: state.pending + 1, error: null };

    case "request_succeeded":
      return { ...state, pending: Math.max(0, state.pending - 1) };

    case "request_failed":
      return {
        ...state,
        pending: Math.max(0, state.pending - 1),
        error: action.error,
      };
  }
}
