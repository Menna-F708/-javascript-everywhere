import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Toolbar from "./components/Toolbar";
import TaskList from "./components/Tasklist";
import TaskForm from "./components/Taskform";
import ProjectHeader from "./components/ProjectHeader";
import EmptyState from "./components/EmptyState";
import Footer from "./components/Footer";
import type { StatusFilter } from "./types/type";
import useLocalStorage from "./hooks/useLocalStorage";
import { useTasksContext } from "./context/tasksContext";
import { useProjectsContext } from "./context/ProjectsContext";
import "./App.css";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useLocalStorage<string>(
    "task-search",
    "",
  );

  const [statusFilter, setStatusFilter] = useLocalStorage<StatusFilter>(
    "task-status",
    "all",
  );

  const { tasks, isLoading: tasksLoading } = useTasksContext();
  const { projects, isLoading: projectsLoading } = useProjectsContext();
  const { projectId } = useParams();

  const isProjectPage = projectId !== undefined;
  const currentProject = projects.find(
    (project) => project.id === Number(projectId),
  );
  const projectTasks = tasks.filter(
    (task) => task.projectId === currentProject?.id,
  );

  function renderContent() {
    if (tasksLoading || (isProjectPage && projectsLoading)) {
      return <p className="page-loading">Loading…</p>;
    }

     if (!isProjectPage) {
      return (
        <TaskList
          tasks={tasks}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
        />
      );
    }

    if (!currentProject) {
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

    // صفحة مشروع: الـ header + تاسكات المشروع بس
    return (
      <>
        <ProjectHeader project={currentProject} tasks={projectTasks} />

        {projectTasks.length === 0 ? (
          <EmptyState
            description={currentProject.message}
            onAdd={() => setFormOpen(true)}
          />
        ) : (
          <TaskList
            tasks={projectTasks}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            hideSummary
          />
        )}
      </>
    );
  }

  return (
    <div className="app">
      <Header onMenuClick={() => setMenuOpen(true)} />

      <Sidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        title="My Workspace"
      />

      <main className="main">
        <Toolbar
          onAdd={() => setFormOpen(true)}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        {renderContent()}

        <Footer />
      </main>

      <TaskForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        defaultProjectId={currentProject?.id}
      />
    </div>
  );
}