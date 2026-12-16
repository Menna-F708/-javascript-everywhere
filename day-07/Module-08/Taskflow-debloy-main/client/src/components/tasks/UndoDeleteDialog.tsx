import type { Task } from "../../types";

type UndoDeleteDialogProps = {
  task: Task;
  onClose: () => void;
  onUndo: () => void;
};

export default function UndoDeleteDialog({
  task,
  onClose,
  onUndo,
}: UndoDeleteDialogProps) {
  return (
    <div className="undo-overlay">
      <div className="undo-modal">
        <button className="undo-close" onClick={onClose} aria-label="Close">
          &times;
        </button>

        <div className="undo-icon">✓</div>

        <h3>Task Deleted!</h3>

        <p>
          <strong>{task.title}</strong> has been deleted.
        </p>

        <div className="undo-actions">
          <button className="undo-cancel" onClick={onClose}>
            Dismiss
          </button>

          <button className="undo-confirm" onClick={onUndo}>
            Undo
          </button>
        </div>
      </div>
    </div>
  );
}
