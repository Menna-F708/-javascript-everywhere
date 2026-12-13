import type { SortOption, StatusFilter } from "../types/type";

type TaskFiltersProps = {
  statusFilter: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  sortMode: SortOption;
  onSortChange: (value: SortOption) => void;
};

export default function TaskFilters({
  statusFilter,
  onStatusChange,
  sortMode,
  onSortChange,
}: TaskFiltersProps) {
  return (
    <div className="task-filters">
      <select
        className="status-select"
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value as StatusFilter)}
        aria-label="Filter tasks by status"
      >
        <option value="all">All statuses</option>
        <option value="todo">To do</option>
        <option value="doing">In progress</option>
        <option value="done">Done</option>
      </select>

      <select
        className="sort-select"
        value={sortMode}
        onChange={(e) => onSortChange(e.target.value as SortOption)}
        aria-label="Sort tasks"
      >
        <option value="default">Default</option>
        <option value="title">Title (A–Z)</option>
        <option value="dueDate">Due date</option>
      </select>
    </div>
  );
}