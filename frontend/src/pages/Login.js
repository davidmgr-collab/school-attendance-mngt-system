
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../services/api";

// function Login() {
//   const navigate = useNavigate();

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     setError("");
//     setLoading(true);

//     try {
//       const response = await api.post("/auth/login", {
//         username,
//         password,
//       });

//       // Save login information
//       localStorage.setItem("token", response.data.token);

//       localStorage.setItem(
//         "user",
//         JSON.stringify(response.data.user)
//       );

//       // Get role from backend
//       const role = response.data.user.role;

//       // ADMIN
//       if (role === "admin") {
//         navigate("/admin/AdminDashboard", {
//           replace: true,
//         });
//         return;
//       }

//       // USER
//       if (role === "user") {
//         navigate("/user/UserDashboard", {
//           replace: true,
//         });
//         return;
//       }

//       // Unknown role
//       setError("Invalid user role.");
//     } catch (error) {
//       console.error("Login error:", error);

//       setError(
//         error.response?.data?.message ||
//           "Invalid username or password"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center px-4">

//       <div className="w-full max-w-md">

//         <div className="text-center mb-8">

//           <div className="mx-auto w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg mb-4">
//             <span className="text-3xl">📋</span>
//           </div>

//           <h1 className="text-3xl font-bold text-gray-800">
//             Attendance System
//           </h1>

//           <p className="text-gray-500 mt-2">
//             Login to continue
//           </p>

//         </div>

//         <form
//           onSubmit={handleLogin}
//           className="bg-white rounded-3xl shadow-2xl p-8"
//         >

//           {/* ERROR */}
//           {error && (
//             <div className="mb-5 bg-red-100 text-red-700 p-3 rounded-xl">
//               ⚠️ {error}
//             </div>
//           )}

//           {/* USERNAME */}
//           <div className="mb-5">

//             <label className="block font-semibold text-gray-700 mb-2">
//               Username
//             </label>

//             <input
//               type="text"
//               value={username}
//               onChange={(e) => {
//                 setUsername(e.target.value);
//                 setError("");
//               }}
//               placeholder="Enter username"
//               className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               required
//             />

//           </div>

//           {/* PASSWORD */}
//           <div className="mb-6">

//             <label className="block font-semibold text-gray-700 mb-2">
//               Password
//             </label>

//             <div className="relative">

//               <input
//                 type={
//                   showPassword
//                     ? "text"
//                     : "password"
//                 }
//                 value={password}
//                 onChange={(e) => {
//                   setPassword(e.target.value);
//                   setError("");
//                 }}
//                 placeholder="Enter password"
//                 className="w-full border border-gray-300 rounded-xl px-4 py-3 pr-14 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 required
//               />

//               <button
//                 type="button"
//                 onClick={() =>
//                   setShowPassword(!showPassword)
//                 }
//                 className="absolute right-4 top-1/2 -translate-y-1/2"
//               >
//                 {showPassword ? "🙈" : "👁️"}
//               </button>

//             </div>

//           </div>

//           {/* LOGIN BUTTON */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
//           >
//             {loading
//               ? "Logging in..."
//               : "Login"}
//           </button>

//         </form>

//       </div>

//     </div>
//   );
// }

// export default Login;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        username: username.trim(),
        password: password,
      });

      console.log("LOGIN RESPONSE:", response.data);

      const user = response.data.user;
      const token = response.data.token;

      if (!user || !user.role || !token) {
        setError("Login response is missing user or role.");
        return;
      }

      // Save login
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      console.log("LOGGED USER:", user);
      console.log("ROLE:", user.role);

      // ADMIN
      if (user.role === "admin") {
        console.log("Going to Admin Dashboard");

        navigate("/admin/dashboard", {
          replace: true,
        });

        return;
      }

      // USER
      if (user.role === "user") {
        console.log("Going to User Dashboard");

        navigate("/user/dashboard", {
          replace: true,
        });

        return;
      }

      setError("Unknown user role: " + user.role);

    } catch (error) {
      console.error("LOGIN ERROR:", error);

      setError(
        error.response?.data?.message ||
        "Invalid username or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        <div className="text-center mb-8">

          <div className="mx-auto w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg mb-4">
            <span className="text-3xl">📋</span>
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Attendance System
          </h1>

          <p className="text-gray-500 mt-2">
            Login to continue
          </p>

        </div>

        <form
          onSubmit={handleLogin}
          className="bg-white rounded-3xl shadow-2xl p-8"
        >

          {error && (
            <div className="mb-5 bg-red-100 border border-red-200 text-red-700 p-3 rounded-xl">
              ⚠️ {error}
            </div>
          )}

          {/* USERNAME */}

          <div className="mb-5">

            <label className="block font-semibold text-gray-700 mb-2">
              Username
            </label>

            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError("");
              }}
              placeholder="Enter username"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={loading}
              required
            />

          </div>

          {/* PASSWORD */}

          <div className="mb-6">

            <label className="block font-semibold text-gray-700 mb-2">
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter password"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={loading}
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>

            </div>

          </div>

          {/* LOGIN */}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;

