import { NavLink } from "react-router-dom";
import { useProjectsContext } from "../../context/ProjectsContext";

type SidebarProps = {
  open: boolean;
  onClose: () => void;
  title: string;
};

export default function Sidebar({ open, onClose, title }: SidebarProps) {
  const { projects, isLoading, error } = useProjectsContext();

  return (
    <>
      <div className={`overlay ${open ? "show" : ""}`} onClick={onClose} />

      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-top">
          <h2>{title}</h2>
          <button
            className="close-btn"
            onClick={onClose}
            aria-label="Close menu"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {isLoading && (
          <div aria-busy="true">
            <p className="sidebar-note">Loading projects…</p>
            <ul aria-hidden="true">
              <li className="skeleton" />
              <li className="skeleton" />
              <li className="skeleton" />
            </ul>
          </div>
        )}

        {!isLoading && error && (
          <p className="sidebar-note">Couldn't load projects.</p>
        )}

        {!isLoading && !error && (
          <ul>
            {projects.map((project, index) => (
              <li key={project.id}>
                <NavLink
                  to={`/projects/${project.id}`}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `project-link p${(index % 4) + 1} ${isActive ? "active" : ""}`
                  }
                >
                  {project.name}
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </>
  );
}