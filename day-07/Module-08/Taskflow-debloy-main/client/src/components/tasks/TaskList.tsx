import { useState } from "react";
import TaskCard from "./TaskCard";
import TaskFilters from "./TaskFilters";
import TaskStats from "./TaskStats";
import UndoDeleteDialog from "./UndoDeleteDialog";
import Section from "../ui/Section";
import Badge from "../ui/Badge";
import ProgressBar from "../ui/ProgressBar";
import useDocumentTitle from "../../hooks/useDocumentTitle";
import { useTasksContext } from "../../context/TasksContext";
import countBy from "../../utils/countBy";
import countDueThisWeek from "../../utils/countDueThisWeek";
import filterTasks from "../../utils/filterTasks";
import { getProgress } from "../../utils/progress";
import type { SortOption, Status, StatusFilter, Task } from "../../types";

type TaskListProps = {
  tasks: Task[];
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  hideSummary?: boolean;
};

export default function TaskList({
  tasks,
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  hideSummary = false,
}: TaskListProps) {
  const { addTask, changeStatus, removeTask } = useTasksContext();

  const [lastDeletedTask, setLastDeletedTask] = useState<Task | null>(null);
  const [sortMode, setSortMode] = useState<SortOption>("default");

  const { done, percent } = getProgress(tasks);
  const statusCounts = countBy(tasks, (task) => task.status);
  const dueThisWeek = countDueThisWeek(tasks);

  useDocumentTitle(`Tasks (${tasks.length - done} open)`);

  const displayedTasks = filterTasks(tasks, {
    searchTerm,
    statusFilter,
    sortMode,
  });

  const hasActiveFilters =
    searchTerm.trim() !== "" || statusFilter !== "all" || sortMode !== "default";

  async function handleDelete(id: number) {
    const deletedTask = tasks.find((task) => task.id === id);

    if (!deletedTask) return;

    const ok = await removeTask(id);

    if (ok) {
      setLastDeletedTask(deletedTask);
    }
  }

  // Undo = create the deleted task again (it gets a new id).
  async function handleUndo() {
    if (!lastDeletedTask) return;

    const { projectId, title, description, dueDate, status, priority } =
      lastDeletedTask;

    const ok = await addTask({
      projectId,
      title,
      description,
      dueDate,
      status,
      priority,
    });

    if (ok) {
      setLastDeletedTask(null);
    }
  }

  async function handleStatusChange(id: number, newStatus: Status) {
    await changeStatus(id, newStatus);
  }

  async function handleDuplicate(task: Omit<Task, "id">) {
    await addTask({ ...task, status: "todo" });
  }

  function handleClearFilters() {
    onSearchChange("");
    onStatusChange("all");
    setSortMode("default");
  }

  return (
    <Section
      title={hideSummary ? "Tasks" : "My Tasks"}
      action={hideSummary ? undefined : <Badge>{tasks.length} tasks</Badge>}
    >
      {!hideSummary && (
        <>
          <TaskStats counts={statusCounts} dueThisWeek={dueThisWeek} />

          <ProgressBar
            percent={percent}
            summary={`${done} of ${tasks.length} done (${percent}%)`}
            label="Tasks completion progress"
          />
        </>
      )}

      <TaskFilters
        statusFilter={statusFilter}
        onStatusChange={onStatusChange}
        sortMode={sortMode}
        onSortChange={setSortMode}
      />

      {lastDeletedTask && (
        <UndoDeleteDialog
          task={lastDeletedTask}
          onClose={() => setLastDeletedTask(null)}
          onUndo={handleUndo}
        />
      )}

      <div className="results-summary">
        <p>
          Showing {displayedTasks.length} of {tasks.length}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            className="clear-filters-btn"
            onClick={handleClearFilters}
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="task-list">
        {displayedTasks.length > 0 ? (
          displayedTasks.map((task) => (
            <TaskCard
              key={task.id}
              {...task}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
              onDuplicate={handleDuplicate}
            />
          ))
        ) : (
          <p className="empty-results">No tasks found.</p>
        )}
      </div>
    </Section>
  );
}
