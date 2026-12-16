import type { ReactNode } from "react";
import AuthProvider from "./AuthProvider";
import ProjectsProvider from "./ProjectsProvider";
import TasksProvider from "./TasksProvider";

export default function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <ProjectsProvider>
        <TasksProvider>{children}</TasksProvider>
      </ProjectsProvider>
    </AuthProvider>
  );
}
