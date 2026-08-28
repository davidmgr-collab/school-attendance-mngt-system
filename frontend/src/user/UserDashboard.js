import { useEffect, useState } from "react";
import api from "../services/api";

function UserDashboard() {

  const [stats, setStats] = useState({
    total: 0,
    present: 0,
    absent: 0,
    percentage: 0,
  });

  const [loading, setLoading] = useState(true);


  // ==========================================
  // LOAD ATTENDANCE STATISTICS
  // ==========================================

  const loadDashboard = async () => {

    try {

      setLoading(true);

      const response = await api.get("/dashboard");

      setStats(response.data);

    } catch (error) {

      console.error("Dashboard error:", error);

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    loadDashboard();

  }, []);


  return (

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">


      {/* ==========================================
          HERO SECTION
      ========================================== */}

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white shadow-xl">

        {/* Background decorations */}

        <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full"></div>

        <div className="absolute -bottom-24 -left-16 w-72 h-72 bg-white/10 rounded-full"></div>


        <div className="relative px-6 py-12 sm:px-10 lg:px-14 lg:py-16">

          <div className="max-w-3xl">

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm mb-6">

              <span className="w-2 h-2 rounded-full bg-green-400"></span>

              Attendance System

            </div>


            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">

              Student Attendance
              <br />

              Management System

            </h1>


            <p className="mt-5 text-blue-100 text-base sm:text-lg max-w-2xl leading-relaxed">

              Monitor daily attendance, track students,
              and keep attendance information organized
              in one simple system.

            </p>


            <div className="mt-8 flex flex-wrap gap-3">

              <div className="px-5 py-3 rounded-xl bg-white text-blue-700 font-semibold shadow-lg">

                📊 Live Attendance

              </div>

              <div className="px-5 py-3 rounded-xl bg-white/10 border border-white/20 font-semibold">

                ✓ Easy Management

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ==========================================
          STATISTICS
      ========================================== */}

      <section className="mt-8">

        <div className="flex items-center justify-between mb-5">

          <div>

            <h2 className="text-2xl font-bold text-gray-900">
              Today's Overview
            </h2>

            <p className="text-gray-500 mt-1">
              Current attendance statistics
            </p>

          </div>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">


          {/* TOTAL */}

          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm font-medium text-gray-500">
                  Total Students
                </p>

                <h3 className="text-4xl font-bold text-gray-900 mt-3">

                  {loading ? "..." : stats.total}

                </h3>

              </div>

              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-2xl">
                👨‍🎓
              </div>

            </div>

            <p className="text-sm text-gray-400 mt-5">
              Registered students
            </p>

          </div>


          {/* PRESENT */}

          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm font-medium text-gray-500">
                  Present Today
                </p>

                <h3 className="text-4xl font-bold text-green-600 mt-3">

                  {loading ? "..." : stats.present}

                </h3>

              </div>

              <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-2xl">
                ✓
              </div>

            </div>

            <p className="text-sm text-gray-400 mt-5">
              Students present today
            </p>

          </div>


          {/* ABSENT */}

          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm font-medium text-gray-500">
                  Absent Today
                </p>

                <h3 className="text-4xl font-bold text-red-500 mt-3">

                  {loading ? "..." : stats.absent}

                </h3>

              </div>

              <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center text-2xl">
                !
              </div>

            </div>

            <p className="text-sm text-gray-400 mt-5">
              Students absent today
            </p>

          </div>

        </div>

      </section>


      {/* ==========================================
          ATTENDANCE RATE
      ========================================== */}

      <section className="mt-8 bg-white border border-gray-100 rounded-2xl shadow-sm p-6 sm:p-8">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div>

            <h2 className="text-xl font-bold text-gray-900">
              Today's Attendance Rate
            </h2>

            <p className="text-gray-500 mt-1">
              Overall student attendance percentage
            </p>

          </div>


          <div className="text-4xl font-bold text-blue-600">

            {loading ? "..." : `${stats.percentage}%`}

          </div>

        </div>


        <div className="mt-6">

          <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">

            <div
              className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full transition-all duration-700"
              style={{
                width: `${Math.min(
                  Math.max(stats.percentage, 0),
                  100
                )}%`,
              }}
            />

          </div>

        </div>

      </section>


      {/* ==========================================
          FEATURES
      ========================================== */}

      <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">


        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">

          <div className="text-3xl mb-4">
            📷
          </div>

          <h3 className="font-bold text-lg text-gray-900">
            QR Attendance
          </h3>

          <p className="text-gray-500 text-sm mt-2 leading-relaxed">
            Attendance can be recorded quickly using
            the QR scanning system.
          </p>

        </div>


        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">

          <div className="text-3xl mb-4">
            📊
          </div>

          <h3 className="font-bold text-lg text-gray-900">
            Attendance Reports
          </h3>

          <p className="text-gray-500 text-sm mt-2 leading-relaxed">
            Administrators can view attendance information
            and generate useful reports.
          </p>

        </div>


        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">

          <div className="text-3xl mb-4">
            🔐
          </div>

          <h3 className="font-bold text-lg text-gray-900">
            Secure Administration
          </h3>

          <p className="text-gray-500 text-sm mt-2 leading-relaxed">
            Administrative functions are protected by
            secure authentication.
          </p>

        </div>

      </section>


    </div>

  );
}

export default UserDashboard;