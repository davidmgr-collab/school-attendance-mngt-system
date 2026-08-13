
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function AdminDashboard() {

  const [stats, setStats] =
    useState({
      total: 0,
      present: 0,
      absent: 0,
      percentage: 0
    });

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const loadDashboard = async () => {

    try {

      setRefreshing(true);

      const response =
        await api.get("/dashboard");

      setStats(response.data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

      setTimeout(() => {
        setRefreshing(false);
      }, 500);

    }

  };

  useEffect(() => {

    loadDashboard();

  }, []);
   const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href =
      "/login";
  };

  return (

    <div className="p-4 md:p-8">

      {/* =========================
          HEADER
      ========================= */}

      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">

        <div>

          <h1 className="text-3xl font-bold">
            Admin Dashboard
          </h1>

          <p className="text-gray-500">
            Welcome back, David 👋
          </p>

        </div>


        {/* REFRESH */}

        <button
          onClick={loadDashboard}
          disabled={refreshing}
          className={`px-5 py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
            refreshing
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 active:scale-95"
          }`}
        >

          <span
            className={
              refreshing
                ? "animate-spin"
                : ""
            }
          >
            ↻
          </span>

          {refreshing
            ? "Refreshing..."
            : "Refresh"}

        </button>

      </div>


      {/* =========================
          STATISTICS
      ========================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">


        {/* TOTAL STUDENTS */}

        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">
            Total Students
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {loading ? "..." : stats.total}
          </h2>

          <Link
            to="/admin/students"
            className="text-blue-600 mt-5 block font-semibold hover:underline"
          >
            Manage Students →
          </Link>

        </div>


        {/* PRESENT */}

        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">
            Present Today
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            {loading ? "..." : stats.present}
          </h2>

        </div>


        {/* ABSENT */}

        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">
            Absent Today
          </p>

          <h2 className="text-4xl font-bold text-red-500 mt-2">
            {loading ? "..." : stats.absent}
          </h2>

        </div>


        {/* ATTENDANCE RATE */}

        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">
            Attendance Rate
          </p>

          <h2 className="text-4xl font-bold text-purple-600 mt-2">

            {loading
              ? "..."
              : `${stats.percentage}%`}

          </h2>

          <div className="bg-gray-200 h-3 rounded-full mt-5 overflow-hidden">

            <div
              className="bg-purple-600 h-3 rounded-full transition-all duration-700"
              style={{
                width: `${stats.percentage}%`
              }}
            />

          </div>

        </div>

      </div>


      {/* =========================
          QUICK ACTIONS
      ========================= */}

      <h2 className="text-2xl font-bold mt-10 mb-5">
        Quick Actions
      </h2>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">


        {/* STUDENTS */}

        <Link
          to="/admin/students"
          className="bg-blue-600 text-white p-6 rounded-2xl hover:bg-blue-700 active:scale-95 transition-all duration-200"
        >

          <div className="text-4xl">
            👨‍🎓
          </div>

          <h3 className="text-xl font-bold mt-4">
            Students
          </h3>

          <p className="mt-2">
            Add, edit and delete students.
          </p>

        </Link>


        {/* ATTENDANCE */}

        <Link
          to="/admin/attendance"
          className="bg-green-600 text-white p-6 rounded-2xl hover:bg-green-700 active:scale-95 transition-all duration-200"
        >

          <div className="text-4xl">
            📋
          </div>

          <h3 className="text-xl font-bold mt-4">
            Attendance
          </h3>

          <p className="mt-2">
            View attendance records.
          </p>

        </Link>


        {/* QR SCANNER */}

        <Link
          to="/admin/scan"
          className="bg-purple-600 text-white p-6 rounded-2xl hover:bg-purple-700 active:scale-95 transition-all duration-200"
        >

          <div className="text-4xl">
            📷
          </div>

          <h3 className="text-xl font-bold mt-4">
            QR Scanner
          </h3>

          <p className="mt-2">
            Scan student QR codes.
          </p>
          

        </Link>


        {/* SETTINGS */}

        {/* <Link
          to="/admin/settings"
          className="bg-gray-800 text-white p-6 rounded-2xl hover:bg-gray-900 active:scale-95 transition-all duration-200"
        >

          <div className="text-4xl">
            ⚙️
          </div>

          <h3 className="text-xl font-bold mt-4">
            Settings
          </h3>

          <p className="mt-2">
            Manage your system settings.
          </p>

        </Link> */}

      </div>


      {/* =========================
          SETTINGS SHORTCUT
      ========================= */}

      {/* <div className="mt-8 bg-white rounded-2xl shadow p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>

          <h3 className="text-lg font-bold">
            System Settings
          </h3>

          <p className="text-gray-500">
            Configure your attendance system.
          </p>

        </div>

        <Link
          to="/admin/settings"
          className="bg-gray-800 text-white px-5 py-3 rounded-xl text-center font-semibold hover:bg-gray-900 transition"
        >
          Open Settings →
        </Link>

      </div> */}

      <button
        onClick={logout}
        className="absolute bottom-5 left- right-4 px-4 py-3 text-right text-white bg-red-400  rounded-xl"
      >
        🚪 Logout
      </button>
       

    </div>

  );
}

export default AdminDashboard;

