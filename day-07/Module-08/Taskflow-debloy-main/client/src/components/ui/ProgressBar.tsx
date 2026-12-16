type ProgressBarProps = {
  percent: number;
  summary: string; // e.g. "2 of 4 done"
  label: string; // accessible name of the bar
};

export default function ProgressBar({
  percent,
  summary,
  label,
}: ProgressBarProps) {
  return (
    <div className="progress-section">
      <div className="progress-info">
        <span>Progress</span>
        <span>{summary}</span>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
