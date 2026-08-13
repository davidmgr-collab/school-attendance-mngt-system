
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";

import AdminLayout from "./components/AdminLayout";
import UserLayout from "./components/UserLayout";
import ProtectedRoute from "./components/ProtectedRoute";

// ===============================
// ADMIN PAGES
// ===============================

import AdminDashboard from "./admin/AdminDashboard";
import Students from "./admin/Students";
import Attendance from "./admin/Attendance";
import Scan from "./admin/Scan";
import Users from "./admin/Users";
import Reports from "./admin/Reports";
import Settings from "./admin/Settings";

// ===============================
// USER PAGES
// ===============================

import UserDashboard from "./user/UserDashboard";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* =========================
            LOGIN
        ========================= */}

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/login"
          element={<Login />}
        />


        {/* =========================
            ADMIN AREA
        ========================= */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >

          {/* /admin → /admin/dashboard */}
          <Route
            index
            element={
              <Navigate
                to="dashboard"
                replace
              />
            }
          />

          {/* ADMIN DASHBOARD */}
          <Route
            path="dashboard"
            element={<AdminDashboard />}
          />

          {/* STUDENTS */}
          <Route
            path="students"
            element={<Students />}
          />

          {/* ATTENDANCE */}
          <Route
            path="attendance"
            element={<Attendance />}
          />

          {/* SCAN QR */}
          <Route
            path="scan"
            element={<Scan />}
          />

          {/* USERS */}
          <Route
            path="users"
            element={<Users />}
          />

          {/* REPORTS */}
          <Route
            path="reports"
            element={<Reports />}
          />

          {/* SETTINGS */}
          <Route
            path="settings"
            element={<Settings />}
          />

        </Route>


        {/* =========================
            USER AREA
        ========================= */}

        <Route
          path="/user"
          element={
            <ProtectedRoute role="user">
              <UserLayout />
            </ProtectedRoute>
          }
        >

          {/* /user → /user/dashboard */}
          <Route
            index
            element={
              <Navigate
                to="dashboard"
                replace
              />
            }
          />

          {/* USER DASHBOARD */}
          <Route
            path="dashboard"
            element={<UserDashboard />}
          />

        </Route>


        {/* =========================
            PAGE NOT FOUND
        ========================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;

