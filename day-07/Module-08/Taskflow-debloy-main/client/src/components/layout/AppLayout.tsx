import { useState } from "react";
import { Outlet, useMatch } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Toolbar from "./Toolbar";
import Footer from "./Footer";
import TaskForm from "../tasks/TaskForm";
import ErrorMessage from "../ui/ErrorMessage";
import { useProjectsContext } from "../../context/ProjectsContext";
import { useTasksContext } from "../../context/TasksContext";
import useTaskFilters from "../../hooks/useTaskFilters";
import type { AppLayoutContext } from "./appLayoutContext";

// The shell shared by the task pages: header, sidebar, search bar, footer and
// the "new task" form. The page itself is rendered where <Outlet /> is.
export default function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  const { error: tasksError } = useTasksContext();
  const { error: projectsError } = useProjectsContext();
  const error = tasksError ?? projectsError;

  const { searchTerm, setSearchTerm, statusFilter, setStatusFilter } =
    useTaskFilters();

  // When we are on /projects/:projectId, new tasks default to that project.
  const projectMatch = useMatch("/projects/:projectId");
  const projectId = projectMatch ? Number(projectMatch.params.projectId) : undefined;

  const outletContext: AppLayoutContext = {
    searchTerm,
    onSearchChange: setSearchTerm,
    statusFilter,
    onStatusChange: setStatusFilter,
    openTaskForm: () => setFormOpen(true),
  };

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

        {error && <ErrorMessage message={error} />}

        <Outlet context={outletContext} />

        <Footer />
      </main>

      <TaskForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        defaultProjectId={projectId}
      />
    </div>
  );
}
