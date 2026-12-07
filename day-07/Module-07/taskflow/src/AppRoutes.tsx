import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import AuthProvider from "./components/AuthProvider";
import ProjectsProvider from "./components/ProjectsProvider";
import TasksProvider from "./components/TasksProvider";
import LoginPage from "./components/LoginPage";
import ProfilePage from "./components/ProfilePage";
import ProtectedRoute from "./components/ProtectedRoute";
import TaskDetails from "./components/TaskDetails";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProjectsProvider>
          <TasksProvider>
            <Routes>
              <Route path="/" element={<App />} />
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
          </TasksProvider>
        </ProjectsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
} 