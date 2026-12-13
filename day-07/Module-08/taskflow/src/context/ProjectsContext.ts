import { createContext, useContext } from "react";
import type { Project } from "../types/type";

export type ProjectsContextValue = {
  projects: Project[];
  isLoading: boolean;
  error: string | null;
};

export const ProjectsContext = createContext<ProjectsContextValue | undefined>(
  undefined,
);

export function useProjectsContext(): ProjectsContextValue {
  const context = useContext(ProjectsContext);

  if (context === undefined) {
    throw new Error(
      "useProjectsContext must be used inside a <ProjectsProvider>",
    );
  }

  return context;
}
