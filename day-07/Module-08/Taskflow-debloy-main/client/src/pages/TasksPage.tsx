import TaskList from "../components/tasks/TaskList";
import { useAppLayout } from "../components/layout/appLayoutContext";
import { useTasksContext } from "../context/TasksContext";

// "/" and "/dashboard": every task from every project.
export default function TasksPage() {
  const { tasks, isLoading } = useTasksContext();
  const { searchTerm, onSearchChange, statusFilter, onStatusChange } =
    useAppLayout();

  if (isLoading) {
    return <p className="page-loading">Loading…</p>;
  }

  return (
    <TaskList
      tasks={tasks}
      searchTerm={searchTerm}
      onSearchChange={onSearchChange}
      statusFilter={statusFilter}
      onStatusChange={onStatusChange}
    />
  );
}
