type TaskStatsProps = {
  counts: Record<string, number>; // tasks per status
  dueThisWeek: number;
};

export default function TaskStats({ counts, dueThisWeek }: TaskStatsProps) {
  return (
    <div className="stats">
      <div className="stat todo">To do: {counts.todo ?? 0}</div>
      <div className="stat doing">In progress: {counts.doing ?? 0}</div>
      <div className="stat done">Done: {counts.done ?? 0}</div>
      <div className="stat week">Due this week: {dueThisWeek}</div>
    </div>
  );
}
