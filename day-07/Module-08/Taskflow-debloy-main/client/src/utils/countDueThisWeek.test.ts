import { describe, expect, it } from "vitest";
import countDueThisWeek from "./countDueThisWeek";
import type { Task } from "../types";

function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 1,
    projectId: 1,
    title: "Task",
    description: "",
    status: "todo",
    ...overrides,
  };
}

// Wednesday 2026-12-16, in the middle of the day
const today = new Date(2026, 11, 16, 15, 30);

describe("countDueThisWeek", () => {
  it("counts tasks due today and up to 6 days later", () => {
    const tasks = [
      makeTask({ id: 1, dueDate: "2026-12-16" }),
      makeTask({ id: 2, dueDate: "2026-12-22" }),
    ];

    expect(countDueThisWeek(tasks, today)).toBe(2);
  });

  it("ignores tasks that are past, too far away or have no due date", () => {
    const tasks = [
      makeTask({ id: 1, dueDate: "2026-12-15" }),
      makeTask({ id: 2, dueDate: "2026-12-23" }),
      makeTask({ id: 3 }),
    ];

    expect(countDueThisWeek(tasks, today)).toBe(0);
  });

  it("ignores tasks that are already done", () => {
    const tasks = [makeTask({ dueDate: "2026-12-17", status: "done" })];

    expect(countDueThisWeek(tasks, today)).toBe(0);
  });
});
