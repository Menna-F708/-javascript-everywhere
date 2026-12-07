import { Link, useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import PageShell from "./PageShell";

export default function ProfilePage() {
  const { user, logout } = useAuthContext();
  const navigate = useNavigate();

  // ProtectedRoute بيضمن إن user موجود، بس TypeScript محتاج التأكد
  if (!user) {
    return null;
  }

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <PageShell>
      <section className="details-page">
        <Link to="/" className="back-btn">
          <span className="arrow">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </span>
          Back to tasks
        </Link>

        <article className="detail-card profile-card">
          <span className="profile-avatar">
            {user.name.charAt(0).toUpperCase()}
          </span>

          <h2>My profile</h2>

          <div className="info-grid">
            <div className="info">
              <span className="info-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
                </svg>
              </span>
              <div>
                <span className="info-label">Name</span>
                <strong className="info-value">{user.name}</strong>
              </div>
            </div>

            <div className="info">
              <span className="info-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3.5" y="5.5" width="17" height="13" rx="4" />
                  <path d="M4.5 8l7.5 5 7.5-5" />
                </svg>
              </span>
              <div>
                <span className="info-label">Email</span>
                <strong className="info-value">{user.email}</strong>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn logout-btn"
            onClick={handleLogout}
          >
            Log out
          </button>
        </article>
      </section>
    </PageShell>
  );
}
