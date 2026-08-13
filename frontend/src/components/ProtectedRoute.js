
import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children, role }) {
  const location = useLocation();

  // Get login information
  const token = localStorage.getItem("token");
  const userString = localStorage.getItem("user");

  // User is not logged in
  if (!token || !userString) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  let user;

  // Read saved user
  try {
    user = JSON.parse(userString);
  } catch (error) {
    console.error("Invalid user information:", error);

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  // Make sure the user has a role
  if (!user.role) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  // Check required role
  if (role && user.role !== role) {

    // Admin belongs in admin dashboard
    if (user.role === "admin") {
      return (
        <Navigate
          to="/admin/dashboard"
          replace
        />
      );
    }

    // Normal user belongs in user dashboard
    if (user.role === "user") {
      return (
        <Navigate
          to="/user/dashboard"
          replace
        />
      );
    }

    // Unknown role
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  // User is authenticated and has correct role
  return children;
}

export default ProtectedRoute;

