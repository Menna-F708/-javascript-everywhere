import type { Task } from "../types";
import { request } from "./client";

export function getTasks(): Promise<Task[]> {
  return request<Task[]>("/tasks");
}

export function createTask(task: Omit<Task, "id">): Promise<Task> {
  return request<Task>("/tasks", {
    method: "POST",
    body: JSON.stringify(task),
  });
}

export function updateTask(
  id: number,
  changes: Partial<Omit<Task, "id">>,
): Promise<Task> {
  return request<Task>(`/tasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export async function deleteTask(id: number): Promise<void> {
  await request<unknown>(`/tasks/${id}`, { method: "DELETE" });
}
