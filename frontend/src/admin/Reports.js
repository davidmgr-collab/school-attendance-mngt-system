import { useEffect, useMemo, useState } from "react";
import axios from "axios";

function Reports() {
  const API_URL = "http://localhost:5000";

  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedDate, setSelectedDate] = useState("");

  // ==========================================
  // LOAD ATTENDANCE
  // ==========================================

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${API_URL}/attendance`,
        {
          timeout: 10000,
        }
      );

      if (Array.isArray(response.data)) {
        setAttendance(response.data);
      } else {
        setAttendance([]);
      }
    } catch (err) {
      console.error("REPORT ERROR:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load attendance reports."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // LOAD DATA
  // ==========================================

  useEffect(() => {
    fetchAttendance();

    const handleSettingsChange = () => {
      fetchAttendance();
    };

    window.addEventListener(
      "settingsChanged",
      handleSettingsChange
    );

    return () => {
      window.removeEventListener(
        "settingsChanged",
        handleSettingsChange
      );
    };
  }, []);

  // ==========================================
  // DATE HELPERS
  // ==========================================

  const getToday = () => {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(
      now.getMonth() + 1
    ).padStart(2, "0");
    const day = String(
      now.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const getDateObject = (dateString) => {
    if (!dateString) return null;

    const parts = String(dateString).split("-");

    if (parts.length !== 3) {
      return null;
    }

    const year = Number(parts[0]);
    const month = Number(parts[1]) - 1;
    const day = Number(parts[2]);

    return new Date(year, month, day);
  };

  // ==========================================
  // TODAY
  // ==========================================

  const today = getToday();

  const todayAttendance = useMemo(() => {
    return attendance.filter(
      (item) =>
        String(item.date).slice(0, 10) === today
    );
  }, [attendance, today]);

  // ==========================================
  // WEEK
  // ==========================================

  const weeklyAttendance = useMemo(() => {
    const now = new Date();

    const day = now.getDay();

    const difference =
      day === 0 ? 6 : day - 1;

    const monday = new Date(now);

    monday.setDate(
      now.getDate() - difference
    );

    monday.setHours(0, 0, 0, 0);

    return attendance.filter((item) => {
      const date = getDateObject(item.date);

      if (!date) return false;

      date.setHours(0, 0, 0, 0);

      return date >= monday && date <= now;
    });
  }, [attendance]);

  // ==========================================
  // MONTH
  // ==========================================

  const monthlyAttendance = useMemo(() => {
    const now = new Date();

    const year = now.getFullYear();
    const month = now.getMonth();

    return attendance.filter((item) => {
      const date = getDateObject(item.date);

      if (!date) return false;

      return (
        date.getFullYear() === year &&
        date.getMonth() === month
      );
    });
  }, [attendance]);

  // ==========================================
  // SELECTED DATE REPORT
  // ==========================================

  const selectedDateAttendance = useMemo(() => {
    if (!selectedDate) {
      return [];
    }

    return attendance.filter(
      (item) =>
        String(item.date).slice(0, 10) ===
        selectedDate
    );
  }, [attendance, selectedDate]);

  // ==========================================
  // DISPLAY DATA
  // ==========================================

  const reportData = selectedDate
    ? selectedDateAttendance
    : todayAttendance;

  // ==========================================
  // CLEAR DATE
  // ==========================================

  const clearDate = () => {
    setSelectedDate("");
  };

  // ==========================================
  // EXPORT CSV
  // ==========================================

  const exportCSV = () => {
    const data = selectedDate
      ? selectedDateAttendance
      : todayAttendance;

    if (data.length === 0) {
      alert("There is no attendance data to export.");
      return;
    }

    const headers = [
      "ID",
      "Student ID",
      "Name",
      "Class",
      "Time",
      "Date",
    ];

    const rows = data.map((item) => [
      item.id,
      item.student_id,
      item.name,
      item.className,
      item.time,
      item.date,
    ]);

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replace(
              /"/g,
              '""'
            )}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      [csv],
      {
        type: "text/csv;charset=utf-8;",
      }
    );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download = selectedDate
      ? `attendance-${selectedDate}.csv`
      : `attendance-${today}.csv`;

    link.click();

    URL.revokeObjectURL(url);
  };

  // ==========================================
  // FORMAT TIME
  // ==========================================

  const formatTime = (time) => {
    if (!time) return "-";

    const value = String(time);

    // MySQL:
    // 13:45:20
    // 2026-08-13 13:45:20
    // 2026-08-13T13:45:20

    if (value.includes(" ")) {
      return value.split(" ")[1]?.slice(0, 8);
    }

    if (value.includes("T")) {
      return value.split("T")[1]?.slice(0, 8);
    }

    return value.slice(0, 8);
  };

  // ==========================================
  // FORMAT DATE
  // ==========================================

  const formatDate = (date) => {
    if (!date) return "-";

    const value =
      String(date).slice(0, 10);

    const parts = value.split("-");

    if (parts.length !== 3) {
      return value;
    }

    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 text-gray-900 dark:text-white p-4 md:p-8 transition-colors duration-300">

      {/* ======================================
          HEADER
      ====================================== */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            📊 Attendance Reports
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-2">
            View and analyze student attendance.
          </p>
        </div>

        <button
          onClick={fetchAttendance}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition"
        >
          🔄 Refresh
        </button>
      </div>

      {/* ======================================
          ERROR
      ====================================== */}

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 font-semibold">
          ❌ {error}
        </div>
      )}

      {/* ======================================
          STATISTICS
      ====================================== */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* DAILY */}

        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow transition-colors duration-300">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-500 dark:text-gray-400">
                Today's Attendance
              </p>

              <h2 className="text-4xl font-bold text-gray-800 dark:text-white mt-2">
                {todayAttendance.length}
              </h2>
            </div>

            <div className="text-4xl">
              📅
            </div>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
            {formatDate(today)}
          </p>

        </div>

        {/* WEEKLY */}

        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow transition-colors duration-300">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-500 dark:text-gray-400">
                This Week
              </p>

              <h2 className="text-4xl font-bold text-gray-800 dark:text-white mt-2">
                {weeklyAttendance.length}
              </h2>
            </div>

            <div className="text-4xl">
              📊
            </div>

          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
            Monday - Today
          </p>

        </div>

        {/* MONTHLY */}

        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow transition-colors duration-300">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500 dark:text-gray-400">
                This Month
              </p>

              <h2 className="text-4xl font-bold text-gray-800 dark:text-white mt-2">
                {monthlyAttendance.length}
              </h2>

            </div>

            <div className="text-4xl">
              📈
            </div>

          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
            Current month
          </p>

        </div>

      </div>

      {/* ======================================
          FILTER
      ====================================== */}

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 mt-8 transition-colors duration-300">

        <div className="flex flex-col md:flex-row md:items-end gap-4">

          <div className="flex-1">

            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Select attendance date
            </label>

            <input
              type="date"
              value={selectedDate}
              onChange={(e) =>
                setSelectedDate(
                  e.target.value
                )
              }
              className="w-full md:w-auto border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {selectedDate && (
            <button
              onClick={clearDate}
              className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-3 rounded-xl font-semibold"
            >
              Clear
            </button>
          )}

          <button
            onClick={exportCSV}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-semibold"
          >
            📥 Export CSV
          </button>

        </div>

      </div>

      {/* ======================================
          REPORT TITLE
      ====================================== */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mt-8 mb-4">

        <div>

          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">

            {selectedDate
              ? `Report for ${formatDate(
                  selectedDate
                )}`
              : "Today's Report"}

          </h2>

          <p className="text-gray-500 dark:text-gray-400">
            {reportData.length} attendance record
            {reportData.length !== 1
              ? "s"
              : ""}
          </p>

        </div>

      </div>

      {/* ======================================
          REPORT TABLE
      ====================================== */}

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow overflow-hidden transition-colors duration-300">

        {loading ? (

          <div className="p-10 text-center text-gray-500 dark:text-gray-400">
            Loading reports...
          </div>

        ) : reportData.length === 0 ? (

          <div className="p-10 text-center">

            <div className="text-5xl mb-4">
              📭
            </div>

            <h3 className="text-xl font-bold text-gray-700 dark:text-gray-200">
              No attendance records
            </h3>

            <p className="text-gray-500 dark:text-gray-400 mt-2">
              There are no attendance records for this date.
            </p>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-800 dark:bg-black text-white">

                <tr>

                  <th className="text-left p-4">
                    #
                  </th>

                  <th className="text-left p-4">
                    Student ID
                  </th>

                  <th className="text-left p-4">
                    Student Name
                  </th>

                  <th className="text-left p-4">
                    Class
                  </th>

                  <th className="text-left p-4">
                    Time
                  </th>

                  <th className="text-left p-4">
                    Date
                  </th>

                  <th className="text-left p-4">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {reportData.map(
                  (item, index) => (

                    <tr
                      key={
                        item.id ||
                        index
                      }
                      className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                    >

                      <td className="p-4 text-gray-700 dark:text-gray-300">
                        {index + 1}
                      </td>

                      <td className="p-4 font-semibold text-gray-700 dark:text-gray-300">
                        {item.student_id}
                      </td>

                      <td className="p-4 font-bold text-gray-800 dark:text-white">
                        {item.name}
                      </td>

                      <td className="p-4 text-gray-600 dark:text-gray-400">
                        {item.className ||
                          "-"}
                      </td>

                      <td className="p-4 text-gray-600 dark:text-gray-400">
                        {formatTime(
                          item.time
                        )}
                      </td>

                      <td className="p-4 text-gray-600 dark:text-gray-400">
                        {formatDate(
                          item.date
                        )}
                      </td>

                      <td className="p-4">

                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm font-semibold">
                          ✓ Present
                        </span>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default Reports;