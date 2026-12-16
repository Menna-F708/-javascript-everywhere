import { describe, expect, it } from "vitest";
import { getProgress } from "./progress";
import type { Task } from "../types";

function makeTask(id: number, status: Task["status"]): Task {
  return { id, projectId: 1, title: `Task ${id}`, description: "", status };
}

describe("getProgress", () => {
  it("returns 0% for an empty list", () => {
    expect(getProgress([])).toEqual({ done: 0, percent: 0 });
  });

  it("counts done tasks and rounds the percentage", () => {
    const tasks = [makeTask(1, "done"), makeTask(2, "todo"), makeTask(3, "doing")];

    expect(getProgress(tasks)).toEqual({ done: 1, percent: 33 });
  });

  it("returns 100% when every task is done", () => {
    expect(getProgress([makeTask(1, "done")])).toEqual({ done: 1, percent: 100 });
  });
});
