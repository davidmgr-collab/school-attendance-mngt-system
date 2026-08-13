import { NavLink } from "react-router-dom";

function AdminSidebar() {

  const links = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: "🏠"
    },
    {
      name: "Students",
      path: "/admin/students",
      icon: "👨‍🎓"
    },
    {
      name: "Attendance",
      path: "/admin/attendance",
      icon: "📋"
    },
    {
      name: "QR Scanner",
      path: "/admin/scan",
      icon: "📷"
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: "👥"
    },
    {
      name: "Reports",
      path: "/admin/reports",
      icon: "📊"
    },
    {
      name: "Settings",
      path: "/admin/settings",
      icon: "⚙️"
    }
  ];

 

  return (

    <aside className="fixed left-0 top-0 w-64 h-screen bg-gray-900 text-white hidden md:block">

      <div className="p-6 border-b border-gray-700">

        <h1 className="text-xl font-bold">
          Attendance System
        </h1>

        <p className="text-gray-400 text-sm">
          Admin Panel
        </p>

      </div>


      <div className="p-5 border-b border-gray-700">

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center font-bold">
            D
          </div>

          <div>

            <p className="font-semibold">
              David
            </p>

            <p className="text-xs text-gray-400">
              Administrator
            </p>

          </div>

        </div>

      </div>


      <nav className="p-4 space-y-2">

        {links.map((link) => (

          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-600"
                  : "text-gray-300 hover:bg-gray-800"
              }`
            }
          >

            <span>
              {link.icon}
            </span>

            <span>
              {link.name}
            </span>

          </NavLink>

        ))}

      </nav>


     

    </aside>
  );
}

export default AdminSidebar;
