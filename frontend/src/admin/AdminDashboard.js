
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
      "/user/dashboard"; 
  }; 
 
  return ( 
 
    <div className="min-h-screen p-4 sm:p-5 md:p-8 pb-24"> 
 
      {/* ========================= 
          HEADER 
      ========================= */} 
 
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6 md:mb-8"> 
 
        <div className="min-w-0"> 
 
          <h1 className="text-2xl sm:text-3xl font-bold break-words"> 
            Admin Dashboard 
          </h1> 
 
          <p className="text-gray-500 mt-1"> 
            Welcome back, David 👋 
          </p> 
 
        </div> 
 
 
        {/* REFRESH */} 
 
        <button 
          onClick={loadDashboard} 
          disabled={refreshing} 
          className={`w-full md:w-auto px-5 py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${ 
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
 
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6"> 
 
 
        {/* TOTAL STUDENTS */} 
 
        <div className="bg-white rounded-2xl shadow p-5 sm:p-6"> 
 
          <p className="text-gray-500 text-sm sm:text-base"> 
            Total Students 
          </p> 
 
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-600 mt-2"> 
            {loading ? "..." : stats.total} 
          </h2> 
 
          <Link 
            to="/admin/students" 
            className="text-blue-600 mt-4 sm:mt-5 block font-semibold hover:underline" 
          > 
            Manage Students → 
          </Link> 
 
        </div> 
 
 
        {/* PRESENT */} 
 
        <div className="bg-white rounded-2xl shadow p-5 sm:p-6"> 
 
          <p className="text-gray-500 text-sm sm:text-base"> 
            Present Today 
          </p> 
 
          <h2 className="text-3xl sm:text-4xl font-bold text-green-600 mt-2"> 
            {loading ? "..." : stats.present} 
          </h2> 
 
        </div> 
 
 
        {/* ABSENT */} 
 
        <div className="bg-white rounded-2xl shadow p-5 sm:p-6"> 
 
          <p className="text-gray-500 text-sm sm:text-base"> 
            Absent Today 
          </p> 
 
          <h2 className="text-3xl sm:text-4xl font-bold text-red-500 mt-2"> 
            {loading ? "..." : stats.absent} 
          </h2> 
 
        </div> 
 
 
        {/* ATTENDANCE RATE */} 
 
        <div className="bg-white rounded-2xl shadow p-5 sm:p-6"> 
 
          <p className="text-gray-500 text-sm sm:text-base"> 
            Attendance Rate 
          </p> 
 
          <h2 className="text-3xl sm:text-4xl font-bold text-purple-600 mt-2"> 
 
            {loading 
              ? "..." 
              : `${stats.percentage}%`} 
 
          </h2> 
 
          <div className="bg-gray-200 h-3 rounded-full mt-4 sm:mt-5 overflow-hidden"> 
 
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
 
      <h2 className="text-xl sm:text-2xl font-bold mt-8 md:mt-10 mb-4 md:mb-5"> 
        Quick Actions 
      </h2> 
 
 
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6"> 
 
 
        {/* STUDENTS */} 
 
        <Link 
          to="/admin/students" 
          className="bg-blue-600 text-white p-5 sm:p-6 rounded-2xl hover:bg-blue-700 active:scale-95 transition-all duration-200 min-h-[170px] sm:min-h-[190px]" 
        > 
 
          <div className="text-3xl sm:text-4xl"> 
            👨‍🎓 
          </div> 
 
          <h3 className="text-lg sm:text-xl font-bold mt-3 sm:mt-4"> 
            Students 
          </h3> 
 
          <p className="mt-2 text-sm sm:text-base"> 
            Add, edit and delete students. 
          </p> 
 
        </Link> 
 
 
        {/* ATTENDANCE */} 
 
        <Link 
          to="/admin/attendance" 
          className="bg-green-600 text-white p-5 sm:p-6 rounded-2xl hover:bg-green-700 active:scale-95 transition-all duration-200 min-h-[170px] sm:min-h-[190px]" 
        > 
 
          <div className="text-3xl sm:text-4xl"> 
            📋 
          </div> 
 
          <h3 className="text-lg sm:text-xl font-bold mt-3 sm:mt-4"> 
            Attendance 
          </h3> 
 
          <p className="mt-2 text-sm sm:text-base"> 
            View attendance records. 
          </p> 
 
        </Link> 
 
 
        {/* QR SCANNER */} 
 
        <Link 
          to="/admin/scan" 
          className="bg-purple-600 text-white p-5 sm:p-6 rounded-2xl hover:bg-purple-700 active:scale-95 transition-all duration-200 min-h-[170px] sm:min-h-[190px]" 
        > 
 
          <div className="text-3xl sm:text-4xl"> 
            📷 
          </div> 
 
          <h3 className="text-lg sm:text-xl font-bold mt-3 sm:mt-4"> 
            QR Scanner 
          </h3> 
 
          <p className="mt-2 text-sm sm:text-base"> 
            Scan student QR codes. 
          </p> 
 
        </Link> 
 
      </div> 
 
 
      {/* ========================= 
          MOBILE FRIENDLY LOGOUT 
      ========================= */} 
 
      <div className="mt-8 md:mt-10 flex justify-center md:justify-end"> 
 
        <button 
          onClick={logout} 
          className="w-full sm:w-auto px-6 py-3 text-center text-white bg-red-500 hover:bg-red-600 active:scale-95 rounded-xl font-semibold transition-all duration-200" 
        > 
          🚪 Logout 
        </button> 
 
      </div> 
 
 
    </div> 
 
  ); 
} 
 
export default AdminDashboard;

