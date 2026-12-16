import { useParams, Link } from "react-router-dom";
import BackLink from "../components/ui/BackLink";
import EmptyState from "../components/ui/EmptyState";
import ErrorMessage from "../components/ui/ErrorMessage";
import PageShell from "../components/layout/PageShell";
import useDocumentTitle from "../hooks/useDocumentTitle";
import isOverdue from "../utils/isOverdue";
import { useTasksContext } from "../context/TasksContext";
import type { Status } from "../types";

const statusLabel: Record<Status, string> = {
  todo: "To Do",
  doing: "In Progress",
  done: "Completed",
};

function StatusIcon({ status }: { status: Status }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {status === "todo" && <circle cx="12" cy="12" r="6.5" />}
      {status === "doing" && (
        <>
          <circle cx="12" cy="12" r="6.5" />
          <path d="M12 5.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" />
        </>
      )}
      {status === "done" && <path d="M7 12.5l3.5 3.5L17 9" />}
    </svg>
  );
}

export default function TaskDetailsPage() {
  const { projectId, taskId } = useParams();
  const { tasks, isLoading, error } = useTasksContext();

  const task = tasks.find(
    (item) =>
      item.id === Number(taskId) && item.projectId === Number(projectId),
  );

  useDocumentTitle(task?.title ?? "Task details");

  if (isLoading) {
    return (
      <PageShell>
        <p className="page-loading">Loading task…</p>
      </PageShell>
    );
  }

  if (!task && error) {
    return (
      <PageShell>
        <ErrorMessage message={error} />
      </PageShell>
    );
  }

  if (!task) {
    return (
      <PageShell>
        <EmptyState
          title="Task not found"
          description="This task doesn't exist or may have been removed."
          action={
            <Link to={`/projects/${projectId}`} className="empty-btn">
              Back to project
            </Link>
          }
        />
      </PageShell>
    );
  }

  return (
    <PageShell>
      <section className="details-page">
        <BackLink to={`/projects/${projectId}`}>Back to project</BackLink>

        <article className={`detail-card ${task.status}`}>
          <span className="detail-badge">
            <StatusIcon status={task.status} />
          </span>

          <span className="eyebrow">Task #{task.id}</span>
          <h2>{task.title}</h2>

          <div className="detail-block">
            <h3>Description</h3>
            <p>{task.description}</p>
          </div>

          <div className="info-grid">
            <div className="info">
              <span className="info-icon">
                <StatusIcon status={task.status} />
              </span>
              <div>
                <span className="info-label">Status</span>
                <strong className="info-value accent">
                  {statusLabel[task.status]}
                </strong>
              </div>
            </div>

            <div className="info">
              <span className="info-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="4" y="5" width="16" height="15" rx="4" />
                  <path d="M8 3v4M16 3v4M4 11h16" />
                </svg>
              </span>
              <div>
                <span className="info-label">Due Date</span>
                <strong className={`info-value ${isOverdue(task) ? "late" : ""}`}>
                  {task.dueDate ?? "No due date"}
                </strong>
              </div>
            </div>
          </div>
        </article>
      </section>
    </PageShell>
  );
}