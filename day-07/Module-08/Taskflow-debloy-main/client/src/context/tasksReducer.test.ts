import { describe, expect, it } from "vitest";
import {
  initialTasksState,
  tasksReducer,
  type TasksState,
} from "./tasksReducer";
import type { Task } from "../types";

// Builds a ready Task; override only what the test cares about.
function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 1,
    projectId: 1,
    title: "Sample task",
    description: "A sample task",
    status: "todo",
    ...overrides,
  };
}

// A loaded state; override only what the test cares about.
function makeState(overrides: Partial<TasksState> = {}): TasksState {
  return { ...initialTasksState, isLoading: false, ...overrides };
}

describe("tasksReducer", () => {
  it("tasks_loaded: stores the tasks and stops loading", () => {
    const loaded = [
      makeTask({ id: 1 }),
      makeTask({ id: 2, title: "Second task" }),
    ];

    const state = tasksReducer(initialTasksState, {
      type: "tasks_loaded",
      tasks: loaded,
    });

    expect(state.tasks).toEqual(loaded);
    expect(state.isLoading).toBe(false);
  });

  it("tasks_load_failed: stops loading and keeps the list empty", () => {
    const state = tasksReducer(initialTasksState, {
      type: "tasks_load_failed",
    });

    expect(state.isLoading).toBe(false);
    expect(state.tasks).toEqual([]);
  });

  it("task_added: appends the new task to the end", () => {
    const first = makeTask({ id: 1 });
    const added = makeTask({ id: 2, title: "New task" });

    const state = tasksReducer(makeState({ tasks: [first] }), {
      type: "task_added",
      task: added,
    });

    expect(state.tasks).toEqual([first, added]);
  });

  it("task_updated: replaces only the task with the same id", () => {
    const first = makeTask({ id: 1 });
    const second = makeTask({ id: 2 });

    const state = tasksReducer(makeState({ tasks: [first, second] }), {
      type: "task_updated",
      task: { ...first, status: "done" },
    });

    expect(state.tasks.map((task) => task.status)).toEqual(["done", "todo"]);
    expect(state.tasks).toContainEqual(second);
  });

  it("task_removed: removes the task with that id", () => {
    const state = tasksReducer(
      makeState({ tasks: [makeTask({ id: 1 }), makeTask({ id: 2 })] }),
      { type: "task_removed", id: 1 },
    );

    expect(state.tasks.map((task) => task.id)).toEqual([2]);
  });

  it("request_started: increases pending and clears the old error", () => {
    const state = tasksReducer(makeState({ pending: 1, error: "Old error" }), {
      type: "request_started",
    });

    expect(state.pending).toBe(2);
    expect(state.error).toBeNull();
  });

  it("request_succeeded: decreases pending but never below zero", () => {
    const afterOne = tasksReducer(makeState({ pending: 2 }), {
      type: "request_succeeded",
    });
    expect(afterOne.pending).toBe(1);

    const atZero = tasksReducer(makeState({ pending: 0 }), {
      type: "request_succeeded",
    });
    expect(atZero.pending).toBe(0);
  });

  it("request_failed: decreases pending and stores the error", () => {
    const state = tasksReducer(makeState({ pending: 1 }), {
      type: "request_failed",
      error: "Network error",
    });

    expect(state.pending).toBe(0);
    expect(state.error).toBe("Network error");
  });
});