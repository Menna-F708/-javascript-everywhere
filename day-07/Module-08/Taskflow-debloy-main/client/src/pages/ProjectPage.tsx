import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/ui/EmptyState";
import ProjectHeader from "../components/projects/ProjectHeader";
import TaskList from "../components/tasks/TaskList";
import { useAppLayout } from "../components/layout/appLayoutContext";
import { useProjectsContext } from "../context/ProjectsContext";
import { useTasksContext } from "../context/TasksContext";

// "/projects/:projectId": one project's header and its tasks only.
export default function ProjectPage() {
  const { projectId } = useParams();
  const { tasks, isLoading: tasksLoading } = useTasksContext();
  const { projects, isLoading: projectsLoading, error } = useProjectsContext();
  const {
    searchTerm,
    onSearchChange,
    statusFilter,
    onStatusChange,
    openTaskForm,
  } = useAppLayout();

  if (tasksLoading || projectsLoading) {
    return <p className="page-loading">Loading…</p>;
  }

  const project = projects.find((item) => item.id === Number(projectId));

  // The layout already shows the error, so do not also claim "not found".
  if (!project && error) {
    return null;
  }

  if (!project) {
    return (
      <EmptyState
        title="Project not found"
        description="This project doesn't exist or may have been removed."
        action={
          <Link to="/" className="empty-btn">
            Back to all tasks
          </Link>
        }
      />
    );
  }

  const projectTasks = tasks.filter((task) => task.projectId === project.id);

  return (
    <>
      <ProjectHeader project={project} tasks={projectTasks} />

      {projectTasks.length === 0 ? (
        <EmptyState description={project.message} onAdd={openTaskForm} />
      ) : (
        <TaskList
          tasks={projectTasks}
          searchTerm={searchTerm}
          onSearchChange={onSearchChange}
          statusFilter={statusFilter}
          onStatusChange={onStatusChange}
          hideSummary
        />
      )}
    </>
  );
}
