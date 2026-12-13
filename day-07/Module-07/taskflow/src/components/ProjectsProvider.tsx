import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { getProjects } from "../data/api";
import type { Project } from "../types/type";
import { ProjectsContext, type ProjectsContextValue } from "../context/ProjectsContext";

type ProjectsProviderProps = {
  children: ReactNode;
};

export default function ProjectsProvider({ children }: ProjectsProviderProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    getProjects()
      .then((data) => {
        if (!cancelled) setProjects(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Something went wrong");
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<ProjectsContextValue>(
    () => ({ projects, isLoading, error }),
    [projects, isLoading, error],
  );

  return (
    <ProjectsContext.Provider value={value}>
      {children}
    </ProjectsContext.Provider>
  );
}
