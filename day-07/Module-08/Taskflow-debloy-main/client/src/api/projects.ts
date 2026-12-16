import type { Project } from "../types";
import { request } from "./client";

export function getProjects(): Promise<Project[]> {
  return request<Project[]>("/projects");
}
