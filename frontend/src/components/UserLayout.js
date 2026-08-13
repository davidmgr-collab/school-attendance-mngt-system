import { Outlet, Link } from "react-router-dom";

function UserLayout() {

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href =
      "/login";
  };

  return (

    <div className="min-h-screen bg-gray-100">

      <header className="bg-white shadow px-6 py-4 flex items-center justify-between">

        <Link
          to="/user/dashboard"
          className="font-bold text-xl text-blue-600"
        >
          Attendance System
        </Link>

        <div className="flex items-center gap-4">

          <span className="text-gray-600">
            User
          </span>

          <button
            onClick={logout}
            className="text-red-600 font-semibold bg-gray-200 hover:bg-gray-300 rounded-lg p-4 m-2"
          >
            Logout
          </button>

        </div>

      </header>


      <main className="p-4 md:p-8">

        <Outlet />

      </main>

    </div>

  );
}

export default UserLayout;
