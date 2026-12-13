import { useCallback, useEffect, useMemo, useReducer } from "react";
import type { Dispatch, ReactNode } from "react";
import { createTask, deleteTask, getTasks, updateTask } from "../data/api";
import type { Status, Task } from "../types/type";
import {
  initialTasksState,
  tasksReducer,
  type TasksAction,
} from "../context/tasksReducer";
import { TasksContext, type TasksContextValue } from "../context/tasksContext";

type Outcome<T> = { ok: true; value: T } | { ok: false };

// أي request بيعدي من هنا: بيزوّد pending، وفي الآخر بينقصه سواء نجح أو فشل
async function track<T>(
  dispatch: Dispatch<TasksAction>,
  request: () => Promise<T>,
): Promise<Outcome<T>> {
  dispatch({ type: "request_started" });

  try {
    const value = await request();
    dispatch({ type: "request_succeeded" });
    return { ok: true, value };
  } catch (error) {
    dispatch({
      type: "request_failed",
      error: error instanceof Error ? error.message : "Something went wrong",
    });
    return { ok: false };
  }
}

type TasksProviderProps = {
  children: ReactNode;
};

export default function TasksProvider({ children }: TasksProviderProps) {
  const [state, dispatch] = useReducer(tasksReducer, initialTasksState);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const result = await track(dispatch, getTasks);

      if (cancelled) return;

      if (result.ok) {
        dispatch({ type: "tasks_loaded", tasks: result.value });
      } else {
        dispatch({ type: "tasks_load_failed" });
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, []);

  const addTask = useCallback(async (task: Omit<Task, "id">) => {
    const result = await track(dispatch, () => createTask(task));

    if (result.ok) {
      dispatch({ type: "task_added", task: result.value });
    }

    return result.ok;
  }, []);

  const changeStatus = useCallback(async (id: number, status: Status) => {
    const result = await track(dispatch, () => updateTask(id, { status }));

    if (result.ok) {
      dispatch({ type: "task_updated", task: result.value });
    }

    return result.ok;
  }, []);

  const removeTask = useCallback(async (id: number) => {
    const result = await track(dispatch, () => deleteTask(id));

    if (result.ok) {
      dispatch({ type: "task_removed", id });
    }

    return result.ok;
  }, []);

  const value = useMemo<TasksContextValue>(
    () => ({
      tasks: state.tasks,
      isLoading: state.isLoading,
      isSaving: state.pending > 0,
      error: state.error,
      addTask,
      changeStatus,
      removeTask,
    }),
    [state, addTask, changeStatus, removeTask],
  );

  return (
    <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
  );
}
