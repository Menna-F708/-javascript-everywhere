import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import AuthProvider from "./components/AuthProvider";
import ProjectsProvider from "./components/ProjectsProvider";
import TasksProvider from "./components/TasksProvider";
import ProtectedRoute from "./components/ProtectedRoute";

const TaskDetails = lazy(() => import("./components/TaskDetails"));
const LoginPage = lazy(() => import("./components/LoginPage"));
const ProfilePage = lazy(() => import("./components/ProfilePage"));

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProjectsProvider>
          <TasksProvider>
            <Suspense fallback={<p className="page-loading">Loading…</p>}>
              <Routes>
                <Route path="/" element={<App />} />
                <Route path="/dashboard" element={<App />} />
                <Route path="/projects/:projectId" element={<App />} />
                <Route
                  path="/projects/:projectId/tasks/:taskId"
                  element={<TaskDetails />}
                />
                <Route path="/login" element={<LoginPage />} />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <ProfilePage />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </Suspense>
          </TasksProvider>
        </ProjectsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}