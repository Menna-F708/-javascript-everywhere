import type { User } from "../types";
import { ApiError, request } from "./client";

// Demo auth only: the API checks the credentials and returns the user without
// the password. It does not issue tokens, so do not treat it as real security.
export async function loginUser(
  email: string,
  password: string,
): Promise<User> {
  try {
    return await request<User>("/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      throw new Error("Invalid email or password", { cause: error });
    }
    throw error;
  }
}
