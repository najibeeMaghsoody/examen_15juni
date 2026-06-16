import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import ErrorBoundary from "./components/ErrorBoundary";

// Layouts
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";

// Public pages
import Login from "./pages/Login";
import Register from "./pages/Register";

// Dashboard pages
import StudentDashboard from "./pages/student/Dashboard";
import InstructorDashboard from "./pages/instructor/Dashboard";
import OwnerDashboard from "./pages/owner/Dashboard";
import HomePage from "./pages/Home";

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Routes>
          {/* Public routes - AuthLayout (no sidebar) */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>
          <Route path="/home" element={<HomePage />} />
          {/* Protected routes - with sidebar/navigation */}
          <Route element={<PrivateRoute />}>
            <Route element={<MainLayout />}>
              {/* Default redirect */}
              <Route path="/" element={<Navigate to="/dashboard" />} />

              {/* Dashboard router */}
              <Route path="/dashboard" element={<DashboardRouter />} />

              {/* Role-specific dashboards */}
              <Route path="/student/dashboard" element={<StudentDashboard />} />
              <Route
                path="/instructor/dashboard"
                element={<InstructorDashboard />}
              />
              <Route path="/owner/dashboard" element={<OwnerDashboard />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </ErrorBoundary>
  );
}

function DashboardRouter() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  console.log(`[DashboardRouter] User role: ${user.role}`);

  switch (user.role) {
    case "student":
      console.log("[DashboardRouter] Redirecting to StudentDashboard");
      return <Navigate to="/student/dashboard" />;
    case "instructor":
      console.log("[DashboardRouter] Redirecting to InstructorDashboard");
      return <Navigate to="/instructor/dashboard" />;
    case "owner":
      console.log("[DashboardRouter] Redirecting to OwnerDashboard");
      return <Navigate to="/owner/dashboard" />;
    default:
      console.warn("[DashboardRouter] Unknown role:", user.role);
      return <Navigate to="/login" />;
  }
}

export default App;
