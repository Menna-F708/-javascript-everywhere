import react from "@vitejs/plugin-react";
import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  // Stop a production build that has no API address or points at this computer.
  if (command === "build") {
    const apiUrl = loadEnv(mode, process.cwd()).VITE_API_URL;

    if (!apiUrl || /localhost|127\.0\.0\.1/.test(apiUrl)) {
      throw new Error("Set VITE_API_URL to the deployed API address before building.");
    }
  }

  return {
    plugins: [react()],
    test: {
      environment: "jsdom",
      setupFiles: "./src/test/setup.ts",
    },
  };
});
