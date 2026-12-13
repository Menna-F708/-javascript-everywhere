import { describe, expect, it } from "vitest";
import isOverdue from "./isOverdue";

const today = new Date(2026, 11, 13, 15, 0);

describe("isOverdue", () => {
  it("is true for an unfinished task due yesterday", () => {
    expect(isOverdue({ dueDate: "2026-12-12", status: "todo" }, today)).toBe(true);
  });

  it("is false for a task due today", () => {
    expect(isOverdue({ dueDate: "2026-12-13", status: "doing" }, today)).toBe(false);
  });

  it("is false for a finished task or one without a date", () => {
    expect(isOverdue({ dueDate: "2026-12-01", status: "done" }, today)).toBe(false);
    expect(isOverdue({ status: "todo" }, today)).toBe(false);
  });
});
