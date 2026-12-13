import { Link } from "react-router-dom";
import Logo from "../ui/Logo";
import { useAuthContext } from "../../context/AuthContext";
import { useTasksContext } from "../../context/TasksContext";

type HeaderProps = {
  onMenuClick: () => void;
};

export default function Header({ onMenuClick }: HeaderProps) {
  const { isSaving } = useTasksContext();
  const { user } = useAuthContext();

  const initial = (user?.name ?? "Guest").charAt(0).toUpperCase();

  return (
    <header className="header">
      <div className="brand">
        <Logo />
        Taskflow
      </div>

      <div className="greeting">
        <span className="saving-slot" aria-live="polite">
          {isSaving && <span className="saving">Saving…</span>}
        </span>

        <Link to="/profile" className="circle-avatar" aria-label="Open profile">
          {initial}
        </Link>
      </div>

      <button className="menu-btn" onClick={onMenuClick} aria-label="Open menu">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16M4 12h16M10 17h10" />
        </svg>
      </button>
    </header>
  );
}