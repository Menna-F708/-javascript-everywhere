import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppProviders from "../context/AppProviders";
import AppLayout from "../components/layout/AppLayout";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import TasksPage from "../pages/TasksPage";
import ProjectPage from "../pages/ProjectPage";

// Pages that are not needed for the first screen load on demand.
const TaskDetailsPage = lazy(() => import("../pages/TaskDetailsPage"));
const LoginPage = lazy(() => import("../pages/LoginPage"));
const ProfilePage = lazy(() => import("../pages/ProfilePage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <AppProviders>
        <Suspense fallback={<p className="page-loading">Loading…</p>}>
          <Routes>
            {/* Pages that share the app shell (header, sidebar, search) */}
            <Route element={<AppLayout />}>
              <Route index element={<TasksPage />} />
              <Route path="dashboard" element={<TasksPage />} />
              <Route path="projects/:projectId" element={<ProjectPage />} />
            </Route>

            <Route
              path="projects/:projectId/tasks/:taskId"
              element={<TaskDetailsPage />}
            />
            <Route path="login" element={<LoginPage />} />
            <Route
              path="profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </AppProviders>
    </BrowserRouter>
  );
}
