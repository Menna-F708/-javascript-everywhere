import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useProjectsContext } from "../../context/ProjectsContext";
import { useTasksContext } from "../../context/TasksContext";
import { STATUS_OPTIONS } from "../../constants/status";
import type { Status } from "../../types";

type TaskFormProps = {
  open: boolean;
  onClose: () => void;
  defaultProjectId?: number;
};

function dueDatePast(date: string): boolean {
  if (!date) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const selectedDate = new Date(`${date}T00:00:00`);

  return selectedDate < today;
}

export default function TaskForm({
  open,
  onClose,
  defaultProjectId,
}: TaskFormProps) {
  const { addTask } = useTasksContext();
  const { projects } = useProjectsContext();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState<Status>("todo");
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(
    null,
  );

  const [titleError, setTitleError] = useState("");
  const [dateError, setDateError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const titleRef = useRef<HTMLInputElement>(null);

  // Move the keyboard into the form when it opens (Escape then closes it).
  useEffect(() => {
    if (open) titleRef.current?.focus();
  }, [open]);

  // the user's choice, else the current page's project, else the first project
  const projectId = selectedProjectId ?? defaultProjectId ?? projects[0]?.id;

  function handleTitleChange(value: string) {
    setTitle(value);
    setTitleError("");
  }

  function handleDateChange(value: string) {
    setDueDate(value);

    if (dueDatePast(value)) {
      setDateError("Due date cannot be in the past");
    } else {
      setDateError("");
    }
  }

  function resetForm() {
    setTitle("");
    setDescription("");
    setDueDate("");
    setStatus("todo");
    setSelectedProjectId(null);
    setTitleError("");
    setDateError("");
    setSubmitError("");
  }

  function handleClose() {
    setTitleError("");
    setDateError("");
    setSubmitError("");
    onClose();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (title.trim() === "") {
      setTitleError("Title is required");
      return;
    }

    if (dueDatePast(dueDate)) {
      setDateError("Due date cannot be in the past");
      return;
    }

    if (projectId === undefined) {
      setSubmitError("Please choose a project.");
      return;
    }

    setSubmitError("");
    setIsSubmitting(true);

    const ok = await addTask({
      projectId,
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate || undefined,
      status,
    });

    setIsSubmitting(false);

    if (ok) {
      resetForm();
      onClose();
    } else {
      setSubmitError("Couldn't save the task. Is the API running?");
    }
  }

  return (
    <div
      className={`modal-backdrop ${open ? "show" : ""}`}
      onClick={handleClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") handleClose();
      }}
    >
      <form
        className="modal"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="modal-head">
          <div>
            <h2>New task</h2>
            <p>Add something small and doable.</p>
          </div>

          <button
            type="button"
            className="close-btn"
            onClick={handleClose}
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            ref={titleRef}
            className="input"
            type="text"
            placeholder="What do you need to do?"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            aria-invalid={titleError !== ""}
          />
          {titleError && <p role="alert">{titleError}</p>}
        </div>

        <div className="field">
          <label htmlFor="desc">Description</label>
          <textarea
            id="desc"
            className="input"
            rows={3}
            placeholder="A few details (optional)"
            value={description}
            maxLength={200}
            onChange={(e) => setDescription(e.target.value)}
          />

          <p
            className={description.length > 180 ? "counter danger" : "counter"}
          >
            {description.length} / 200
          </p>
        </div>

        <div className="field">
          <label htmlFor="due">
            Due date <em>optional</em>
          </label>

          <input
            id="due"
            className="input"
            type="date"
            value={dueDate}
            onChange={(e) => handleDateChange(e.target.value)}
          />

          {dateError && <p role="alert">{dateError}</p>}
        </div>

        <div className="field">
          <label htmlFor="project">Project</label>
          <select
            id="project"
            className="input select"
            value={projectId ?? ""}
            onChange={(e) => setSelectedProjectId(Number(e.target.value))}
            disabled={projects.length === 0}
          >
            {projects.length === 0 && <option value="">Loading…</option>}
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Status</label>

          <div className="choices">
            {STATUS_OPTIONS.map((o) => (
              <div key={o.value} className={`choice ${o.value}`}>
                <input
                  type="radio"
                  name="status"
                  id={`s-${o.value}`}
                  value={o.value}
                  checked={status === o.value}
                  onChange={() => setStatus(o.value)}
                />
                <label htmlFor={`s-${o.value}`}>{o.label}</label>
              </div>
            ))}
          </div>
        </div>

        {submitError && (
          <div className="field">
            <p role="alert">{submitError}</p>
          </div>
        )}

        <div className="actions">
          <button type="button" className="btn ghost" onClick={handleClose}>
            Cancel
          </button>

          <button type="submit" className="btn primary" disabled={isSubmitting}>
            {isSubmitting ? "Saving…" : "Create task"}
          </button>
        </div>
      </form>
    </div>
  );
}