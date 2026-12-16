import { useNavigate } from "react-router-dom";
import Badge from "../ui/Badge";
import { NEXT_STATUS, STATUS_OPTIONS } from "../../constants/status";
import isOverdue from "../../utils/isOverdue";
import type { Priority, Status, Task } from "../../types";

type TaskCardProps = Task & {
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: Status) => void;
  onDuplicate: (task: Omit<Task, "id">) => void;
};

const PRIORITY_TONE = {
  high: "danger",
  medium: "warning",
  low: "neutral",
} as const satisfies Record<Priority, "danger" | "warning" | "neutral">;

export default function TaskCard({
  id,
  projectId,
  title,
  description,
  dueDate,
  status,
  priority,
  onDelete,
  onStatusChange,
  onDuplicate,
}: TaskCardProps) {
  const navigate = useNavigate();

  const taskPriority = priority ?? "medium";
  const next = NEXT_STATUS[status];
  const nextLabel = STATUS_OPTIONS.find((option) => option.value === next)?.label;

  return (
    <article className={`cardTask ${status}`}>
      <div className="head">
        <span className="dot" aria-hidden="true" />
        <h3>{title}</h3>
        <Badge tone={PRIORITY_TONE[taskPriority]}>{taskPriority}</Badge>
      </div>

      <p>{description}</p>

      <div className="task-actions">
        <button
          className={`segment-btn ${status}`}
          onClick={() => onStatusChange(id, next)}
        >
          Mark {nextLabel}
        </button>

        <button
          type="button"
          className="duplicate-btn"
          onClick={() =>
            onDuplicate({
              projectId,
              title: `Copy of ${title}`,
              description,
              dueDate,
              status: "todo",
              priority,
            })
          }
          aria-label={`Duplicate ${title}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="8" y="8" width="12" height="12" rx="2" />
            <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
          </svg>
          <span className="btn-label">Duplicate</span>
        </button>

        <button
          type="button"
          className="delete-btn"
          onClick={() => onDelete(id)}
          aria-label={`Delete ${title}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" />
          </svg>
          <span className="btn-label">Delete</span>
        </button>
      </div>

      <div className="foot">
        <span className={`due ${isOverdue({ dueDate, status }) ? "late" : ""} ${dueDate ? "" : "none"}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="5" width="16" height="15" rx="4" />
            <path d="M8 3v4M16 3v4M4 11h16" />
          </svg>

          {dueDate ?? "No due date"}
        </span>

        <button
          type="button"
          className="details"
          onClick={() => navigate(`/projects/${projectId}/tasks/${id}`)}
        >
          Details
          <span className="arrow">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </span>
        </button>
      </div>
    </article>
  );
}
