import { NavLink } from "react-router-dom";

function AdminSidebar() {

  const links = [

    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: "🏠",
    },

    {
      name: "Students",
      path: "/admin/students",
      icon: "👨‍🎓",
    },

    {
      name: "Attendance",
      path: "/admin/attendance",
      icon: "📋",
    },

    {
      name: "QR Scanner",
      path: "/admin/scan",
      icon: "📷",
    },

    {
      name: "Users",
      path: "/admin/users",
      icon: "👥",
    },

    // Reports removed

    {
      name: "Settings",
      path: "/admin/settings",
      icon: "⚙️",
    },

  ];


  return (

    <aside className="fixed left-0 top-0 w-64 h-screen bg-gray-950 text-white hidden md:block shadow-xl">


      {/* BRAND */}

      <div className="p-6 border-b border-gray-800">

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center text-xl shadow-lg">

            ✓

          </div>

          <div>

            <h1 className="text-lg font-bold">
              Attendance
            </h1>

            <p className="text-gray-500 text-xs">
              Management System
            </p>

          </div>

        </div>

      </div>


      {/* ADMIN PROFILE */}

      <div className="p-5 border-b border-gray-800">

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center font-bold text-lg">

            D

          </div>

          <div>

            <p className="font-semibold">
              David
            </p>

            <p className="text-xs text-gray-500">
              Administrator
            </p>

          </div>

        </div>

      </div>


      {/* NAVIGATION */}

      <nav className="p-4 space-y-1.5">

        {links.map((link) => (

          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-xl
              transition-all
              duration-200
              ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                  : "text-gray-400 hover:bg-gray-900 hover:text-white"
              }
              `
            }
          >

            <span className="text-lg">
              {link.icon}
            </span>

            <span className="font-medium">
              {link.name}
            </span>

          </NavLink>

        ))}

      </nav>


      {/* BOTTOM */}

      <div className="absolute bottom-0 left-0 right-0 p-4">

        <div className="rounded-xl bg-gray-900 p-4">

          <p className="text-xs text-gray-500">
            Admin Panel
          </p>

          <p className="text-sm font-medium text-gray-300 mt-1">
            Secure Administration
          </p>

        </div>

      </div>

    </aside>

  );
}

export default AdminSidebar;