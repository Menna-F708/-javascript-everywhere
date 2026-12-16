import type { SortOption, StatusFilter, Task } from "../types";

type FilterOptions = {
  searchTerm: string;
  statusFilter: StatusFilter;
  sortMode: SortOption;
};

// Search by title, keep the chosen status, then sort. Never changes the input.
export default function filterTasks(
  tasks: Task[],
  { searchTerm, statusFilter, sortMode }: FilterOptions,
): Task[] {
  const query = searchTerm.trim().toLowerCase();

  const matching = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(query) &&
      (statusFilter === "all" || task.status === statusFilter),
  );

  return [...matching].sort((a, b) => {
    if (sortMode === "title") {
      return a.title.localeCompare(b.title);
    }

    if (sortMode === "dueDate") {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;

      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    }

    return 0;
  });
}
