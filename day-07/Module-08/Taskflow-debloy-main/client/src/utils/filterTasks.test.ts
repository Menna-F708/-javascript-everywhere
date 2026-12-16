import { describe, expect, it } from "vitest";
import filterTasks from "./filterTasks";
import type { Task } from "../types";

function makeTask(overrides: Partial<Task>): Task {
  return {
    id: 1,
    projectId: 1,
    title: "Task",
    description: "",
    status: "todo",
    ...overrides,
  };
}

const tasks = [
  makeTask({ id: 1, title: "Buy milk", status: "todo", dueDate: "2026-12-20" }),
  makeTask({ id: 2, title: "Alpha report", status: "done" }),
  makeTask({ id: 3, title: "Call Sam", status: "doing", dueDate: "2026-12-14" }),
];

const base = { searchTerm: "", statusFilter: "all", sortMode: "default" } as const;

const ids = (list: Task[]) => list.map((task) => task.id);

describe("filterTasks", () => {
  it("returns every task in the original order by default", () => {
    expect(ids(filterTasks(tasks, base))).toEqual([1, 2, 3]);
  });

  it("searches by title, ignoring case and extra spaces", () => {
    expect(ids(filterTasks(tasks, { ...base, searchTerm: "  CALL " }))).toEqual([3]);
  });

  it("keeps only the chosen status", () => {
    expect(ids(filterTasks(tasks, { ...base, statusFilter: "done" }))).toEqual([2]);
  });

  it("sorts by title A–Z", () => {
    expect(ids(filterTasks(tasks, { ...base, sortMode: "title" }))).toEqual([2, 1, 3]);
  });

  it("sorts by due date and puts tasks without a date last", () => {
    expect(ids(filterTasks(tasks, { ...base, sortMode: "dueDate" }))).toEqual([3, 1, 2]);
  });

  it("does not change the list it receives", () => {
    const copy = [...tasks];

    filterTasks(tasks, { ...base, sortMode: "title" });

    expect(tasks).toEqual(copy);
  });
});
