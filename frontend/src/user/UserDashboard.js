import { useEffect, useState } from "react";
import api from "../services/api";

function UserDashboard() {

  const [stats, setStats] =
    useState({
      total: 0,
      present: 0,
      absent: 0,
      percentage: 0
    });

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );


  const loadDashboard = async () => {

    try {

      const response =
        await api.get("/dashboard");

      setStats(response.data);

    } catch (error) {

      console.error(error);

    }

  };


  useEffect(() => {

    loadDashboard();

  }, []);


  return (

    <div className="max-w-6xl mx-auto">

      <div className="mb-8">

        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome, {user?.name || "User"} 👋
        </p>

      </div>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">
            Total Students
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-3">
            {stats.total}
          </h2>

        </div>


        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">
            Present Today
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-3">
            {stats.present}
          </h2>

        </div>


        <div className="bg-white rounded-2xl shadow p-6">

          <p className="text-gray-500">
            Absent Today
          </p>

          <h2 className="text-4xl font-bold text-red-500 mt-3">
            {stats.absent}
          </h2>

        </div>

      </div>


      <div className="bg-white rounded-2xl shadow p-6 mt-8">

        <h2 className="text-xl font-bold">
          Today's Attendance
        </h2>

        <div className="mt-5">

          <div className="flex justify-between mb-2">

            <span>
              Attendance rate
            </span>

            <span className="font-bold">
              {stats.percentage}%
            </span>

          </div>

          <div className="w-full bg-gray-200 h-4 rounded-full">

            <div
              className="bg-green-600 h-4 rounded-full"
              style={{
                width: `${stats.percentage}%`
              }}
            />

          </div>

        </div>

      </div>

    </div>

  );
}

export default UserDashboard;
