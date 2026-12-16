const rawUrl = import.meta.env.VITE_API_URL;

// Fail loudly instead of sending requests to "undefined/tasks" in production.
if (!rawUrl) {
  throw new Error(
    "VITE_API_URL is not set. Locally: copy client/.env.example to client/.env.development. " +
      "In production: add it in your hosting dashboard, then redeploy.",
  );
}

export const API_URL = rawUrl.replace(/\/+$/, "");
