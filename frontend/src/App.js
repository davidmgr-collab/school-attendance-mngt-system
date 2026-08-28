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
// PUBLIC USER PAGE
// ===============================

import UserDashboard from "./user/UserDashboard";


function App() {

  return (

    <BrowserRouter>

      <Routes>


        {/* =================================
            PUBLIC HOME
            No login required
        ================================= */}

        <Route
          path="/"
          element={<UserLayout />}
        >

          <Route
            index
            element={<UserDashboard />}
          />

        </Route>


        {/* =================================
            ADMIN LOGIN
        ================================= */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* =================================
            ADMIN AREA
            LOGIN REQUIRED
        ================================= */}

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


          {/* QR SCANNER */}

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


        {/* =================================
            OLD USER URL
            Redirect to public homepage
        ================================= */}

        <Route
          path="/user"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />


        <Route
          path="/user/dashboard"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />


        {/* =================================
            PAGE NOT FOUND
        ================================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;