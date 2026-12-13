import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { loginUser } from "../data/api";
import type { User } from "../types/type";
import { AuthContext, type AuthContextValue } from "../context/AuthContext";

const STORAGE_KEY = "auth-user";

function readStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

type AuthProviderProps = {
  children: ReactNode;
};

export default function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(readStoredUser);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,

      async login(email: string, password: string) {
        const loggedIn = await loginUser(email, password);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedIn));
        setUser(loggedIn);
      },

      logout() {
        localStorage.removeItem(STORAGE_KEY);
        setUser(null);
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}