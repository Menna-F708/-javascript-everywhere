import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentProps } from "react";
import TaskFilters from "./TaskFilters";
import type { SortOption, StatusFilter } from "../../types";

type Props = ComponentProps<typeof TaskFilters>;

// Renders with default props and returns the fake callbacks.
function setup(overrides: Partial<Props> = {}) {
  const onStatusChange = vi.fn<(value: StatusFilter) => void>();
  const onSortChange = vi.fn<(value: SortOption) => void>();

  render(
    <TaskFilters
      statusFilter="all"
      onStatusChange={onStatusChange}
      sortMode="default"
      onSortChange={onSortChange}
      {...overrides}
    />,
  );

  return {
    onStatusChange,
    onSortChange,
    user: userEvent.setup(),
    statusSelect: screen.getByRole("combobox", {
      name: "Filter tasks by status",
    }),
    sortSelect: screen.getByRole("combobox", { name: "Sort tasks" }),
  };
}

describe("TaskFilters", () => {
  it("shows the current status filter", () => {
    const { statusSelect } = setup({ statusFilter: "doing" });

    expect(statusSelect).toHaveValue("doing");
  });

  it("shows the current sort mode", () => {
    const { sortSelect } = setup({ sortMode: "title" });

    expect(sortSelect).toHaveValue("title");
  });

  it("does not call any callback on the first render", () => {
    const { onStatusChange, onSortChange } = setup();

    expect(onStatusChange).not.toHaveBeenCalled();
    expect(onSortChange).not.toHaveBeenCalled();
  });

  it("calls onStatusChange with the chosen status", async () => {
    const { user, statusSelect, onStatusChange } = setup();

    await user.selectOptions(statusSelect, "done");

    expect(onStatusChange).toHaveBeenCalledTimes(1);
    expect(onStatusChange).toHaveBeenCalledWith("done");
  });

  it("calls onSortChange with the chosen sort mode", async () => {
    const { user, sortSelect, onSortChange } = setup();

    await user.selectOptions(sortSelect, "dueDate");

    expect(onSortChange).toHaveBeenCalledTimes(1);
    expect(onSortChange).toHaveBeenCalledWith("dueDate");
  });

  it("changing the status does not call onSortChange", async () => {
    const { user, statusSelect, onSortChange } = setup();

    await user.selectOptions(statusSelect, "todo");

    expect(onSortChange).not.toHaveBeenCalled();
  });

  it("changing the sort does not call onStatusChange", async () => {
    const { user, sortSelect, onStatusChange } = setup();

    await user.selectOptions(sortSelect, "title");

    expect(onStatusChange).not.toHaveBeenCalled();
  });
});
