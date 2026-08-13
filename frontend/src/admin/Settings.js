import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Settings() {
  const navigate = useNavigate();
  const location = useLocation();

  // ==========================================
  // LOAD SETTINGS
  // ==========================================

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const [notifications, setNotifications] = useState(
    localStorage.getItem("notifications") !== "false"
  );

  const [autoRefresh, setAutoRefresh] = useState(
    localStorage.getItem("autoRefresh") !== "false"
  );

  const [scanDelay, setScanDelay] = useState(
    Number(localStorage.getItem("scanDelay")) || 3
  );

  const [message, setMessage] = useState("");

  // ==========================================
  // USER
  // ==========================================

  const userString = localStorage.getItem("user");

  let user = null;

  try {
    user = userString ? JSON.parse(userString) : null;
  } catch {
    user = null;
  }

  // ==========================================
  // APPLY THEME
  // ==========================================

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }

    // Tell other components that settings changed
    window.dispatchEvent(new Event("settingsChanged"));
  }, [darkMode]);

  // ==========================================
  // THEME CHANGE
  // ==========================================

  const handleThemeChange = () => {
    setDarkMode((current) => !current);
  };

  // ==========================================
  // SAVE SETTINGS
  // ==========================================

  const handleSave = () => {
    // Save all settings
    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );

    localStorage.setItem(
      "notifications",
      String(notifications)
    );

    localStorage.setItem(
      "autoRefresh",
      String(autoRefresh)
    );

    localStorage.setItem(
      "scanDelay",
      String(scanDelay)
    );

    // Notify the entire application
    window.dispatchEvent(new Event("settingsChanged"));

    setMessage("✅ Settings saved successfully!");

    setTimeout(() => {
      if (location.state?.from) {
        navigate(location.state.from);
      } else {
        navigate("/admin/dashboard");
      }
    }, 1000);
  };

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 p-4 md:p-8 transition-colors duration-300">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            ⚙️ Settings
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage your attendance system settings.
          </p>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="bg-gray-700 hover:bg-gray-800 text-white px-5 py-3 rounded-xl font-semibold transition"
        >
          ← Back
        </button>
      </div>

      {/* SUCCESS MESSAGE */}
      {message && (
        <div className="mb-6 bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 p-4 rounded-xl font-semibold">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* PROFILE */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 transition-colors">

          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            👤 Profile
          </h2>

          <div className="flex items-center gap-4">

            <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
              {user?.username?.charAt(0)?.toUpperCase() || "A"}
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                {user?.username || "Admin"}
              </h3>

              <p className="text-gray-500 dark:text-gray-400">
                {user?.role || "Administrator"}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t dark:border-gray-700 pt-5">

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Username
            </p>

            <p className="font-semibold text-gray-800 dark:text-white">
              {user?.username || "admin"}
            </p>
          </div>

          <div className="mt-4">

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Role
            </p>

            <p className="font-semibold text-blue-600">
              {user?.role || "admin"}
            </p>
          </div>
        </div>

        {/* APPEARANCE */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 transition-colors">

          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            🎨 Appearance
          </h2>

          <div className="flex items-center justify-between">

            <div>
              <p className="font-semibold text-gray-800 dark:text-white">
                {darkMode ? "Dark Mode" : "Light Mode"}
              </p>

              <p className="text-sm text-gray-500 dark:text-gray-400">
                Change the dashboard appearance.
              </p>
            </div>

            <button
              onClick={handleThemeChange}
              className={`relative w-16 h-8 rounded-full transition-colors duration-300 ${
                darkMode ? "bg-blue-600" : "bg-gray-300"
              }`}
            >
              <div
                className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${
                  darkMode
                    ? "translate-x-9"
                    : "translate-x-1"
                }`}
              />
            </button>

          </div>

          <div className="mt-6 p-4 rounded-xl bg-gray-100 dark:bg-gray-800">

            <p className="text-gray-700 dark:text-gray-300">
              Current mode:

              <span className="font-bold ml-2">
                {darkMode ? "🌙 Dark" : "☀️ Light"}
              </span>
            </p>

          </div>
        </div>

        {/* NOTIFICATIONS */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 transition-colors">

          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            🔔 Notifications
          </h2>

          <div className="flex items-center justify-between">

            <div>
              <p className="font-semibold text-gray-800 dark:text-white">
                Attendance Notifications
              </p>

              <p className="text-sm text-gray-500 dark:text-gray-400">
                Show attendance notifications.
              </p>
            </div>

            <button
              onClick={() =>
                setNotifications((current) => !current)
              }
              className={`relative w-14 h-7 rounded-full transition ${
                notifications
                  ? "bg-green-500"
                  : "bg-gray-300"
              }`}
            >
              <div
                className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                  notifications
                    ? "translate-x-8"
                    : "translate-x-1"
                }`}
              />
            </button>

          </div>
        </div>

        {/* ATTENDANCE SETTINGS */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 transition-colors">

          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            📋 Attendance Settings
          </h2>

          {/* AUTO REFRESH */}
          <div className="flex items-center justify-between mb-6">

            <div>
              <p className="font-semibold text-gray-800 dark:text-white">
                Automatic Refresh
              </p>

              <p className="text-sm text-gray-500 dark:text-gray-400">
                Automatically refresh dashboard data.
              </p>
            </div>

            <button
              onClick={() =>
                setAutoRefresh((current) => !current)
              }
              className={`relative w-14 h-7 rounded-full transition ${
                autoRefresh
                  ? "bg-blue-600"
                  : "bg-gray-300"
              }`}
            >
              <div
                className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                  autoRefresh
                    ? "translate-x-8"
                    : "translate-x-1"
                }`}
              />
            </button>

          </div>

          {/* SCAN DELAY */}
          <div>

            <label className="font-semibold text-gray-800 dark:text-white">
              QR Scanner Delay
            </label>

            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              Time before another QR code can be scanned.
            </p>

            <select
              value={scanDelay}
              onChange={(e) =>
                setScanDelay(Number(e.target.value))
              }
              className="w-full border rounded-xl px-4 py-3 bg-white dark:bg-gray-800 dark:text-white dark:border-gray-700"
            >
              <option value={1}>1 second</option>
              <option value={2}>2 seconds</option>
              <option value={3}>3 seconds</option>
              <option value={5}>5 seconds</option>
              <option value={10}>10 seconds</option>
            </select>

          </div>
        </div>

        {/* SECURITY */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 transition-colors">

          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            🔐 Security
          </h2>

          <p className="text-gray-500 dark:text-gray-400 mb-5">
            Protect your attendance system and account.
          </p>

          <button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition active:scale-95"
          >
            🚪 Logout
          </button>

        </div>

        {/* SYSTEM INFORMATION */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 transition-colors">

          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
            ℹ️ System Information
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between">

              <span className="text-gray-500 dark:text-gray-400">
                System
              </span>

              <span className="font-semibold text-gray-800 dark:text-white">
                Attendance System
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-gray-500 dark:text-gray-400">
                Version
              </span>

              <span className="font-semibold text-gray-800 dark:text-white">
                1.0.0
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-gray-500 dark:text-gray-400">
                Status
              </span>

              <span className="text-green-600 font-semibold">
                ● Online
              </span>

            </div>

          </div>
        </div>

      </div>

      {/* SAVE BUTTON */}
      <div className="mt-8 flex justify-end">

        <button
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white px-8 py-3 rounded-xl font-semibold transition shadow-lg"
        >
          💾 Save Changes
        </button>

      </div>

    </div>
  );
}

export default Settings;