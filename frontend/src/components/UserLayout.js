import { Outlet, Link, useNavigate } from "react-router-dom";

function UserLayout() {
  const navigate = useNavigate();

  const goToAdmin = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ==============================
          NAVBAR
      ============================== */}

      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="h-20 flex items-center justify-between">

            {/* LOGO */}

            <Link
              to="/"
              className="flex items-center gap-3"
            >

              <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md">

                <span className="text-xl">
                  ✓
                </span>

              </div>

              <div>

                <h1 className="text-lg sm:text-xl font-bold text-gray-900">
                  Attendance System
                </h1>

                <p className="text-xs text-gray-500 hidden sm:block">
                  Student Attendance Management
                </p>

              </div>

            </Link>


            {/* RIGHT SIDE */}

            <div className="flex items-center gap-3">

              <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">

                <span className="w-2 h-2 rounded-full bg-green-500"></span>

                System Online

              </div>


              {/* ADMIN BUTTON */}

              <button
                onClick={goToAdmin}
                className="
                  flex
                  items-center
                  gap-2
                  px-4
                  py-2.5
                  rounded-xl
                  bg-gray-900
                  text-white
                  text-sm
                  font-semibold
                  shadow-sm
                  hover:bg-blue-600
                  hover:shadow-md
                  transition-all
                  duration-200
                "
              >

                <span>
                  🔐
                </span>

                <span>
                  Admin
                </span>

              </button>

            </div>

          </div>

        </div>

      </header>


      {/* ==============================
          MAIN CONTENT
      ============================== */}

      <main className="min-h-[calc(100vh-80px)]">

        <Outlet />

      </main>


      {/* ==============================
          FOOTER
      ============================== */}

      <footer className="border-t border-gray-200 bg-white">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">

            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Attendance Management System
            </p>

            <p className="text-sm text-gray-400">
              Secure • Simple • Reliable
            </p>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default UserLayout;