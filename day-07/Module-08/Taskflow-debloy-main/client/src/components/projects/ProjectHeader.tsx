import Section from "../ui/Section";
import Badge from "../ui/Badge";
import ProgressBar from "../ui/ProgressBar";
import { getProgress } from "../../utils/progress";
import type { Project, Task } from "../../types";

type ProjectHeaderProps = {
  project: Project;
  tasks: Task[]; // only this project's tasks
};

export default function ProjectHeader({ project, tasks }: ProjectHeaderProps) {
  // Everything is derived from tasks: no extra state.
  const { done, percent } = getProgress(tasks);

  return (
    <Section
      title={project.name}
      action={
        <Badge>
          {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
        </Badge>
      }
    >
      <ProgressBar
        percent={percent}
        summary={`${done} of ${tasks.length} done`}
        label={`${project.name} progress`}
      />
    </Section>
  );
}
