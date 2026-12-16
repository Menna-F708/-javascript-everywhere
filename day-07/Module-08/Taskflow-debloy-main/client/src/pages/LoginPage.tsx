import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import PageShell from "../components/layout/PageShell";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { useAuthContext } from "../context/AuthContext";

export default function LoginPage() {
  const { user, login } = useAuthContext();
  useDocumentTitle("Log in");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // already logged in
  if (user) {
    return <Navigate to="/profile" replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await login(email.trim(), password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setIsSubmitting(false);
    }
  }

  return (
    <PageShell>
      <form className="detail-card auth-card" onSubmit={handleSubmit}>
        <span className="detail-badge">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="5" y="11" width="14" height="9" rx="3" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
        </span>

        <h2>Welcome back</h2>
        <p className="auth-sub">Log in to see your profile.</p>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            className="input"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            className="input"
            type="password"
            autoComplete="current-password"
            placeholder="••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && (
          <div className="field">
            <p role="alert">{error}</p>
          </div>
        )}

        <button
          type="submit"
          className="btn primary auth-submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Logging in…" : "Log in"}
        </button>

        <Link to="/" className="auth-back">
          Back to tasks
        </Link>
      </form>
    </PageShell>
  );
}
