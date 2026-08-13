import { useEffect, useState } from "react";
import api from "../services/api";

function Users() {

  const [users, setUsers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    role: "user"
  });

  const [message, setMessage] =
    useState("");

  const [messageType, setMessageType] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [loadingUsers, setLoadingUsers] =
    useState(true);

  const [deletingId, setDeletingId] =
    useState(null);

  const [showPassword, setShowPassword] =
    useState(false);


  // ==========================================
  // LOAD USERS
  // ==========================================

  const loadUsers = async () => {

    try {

      setLoadingUsers(true);

      const response =
        await api.get("/users");

      setUsers(response.data);

    } catch (error) {

      console.error(
        "LOAD USERS ERROR:",
        error
      );

      setMessage(
        error.response?.data?.message ||
        "Failed to load users"
      );

      setMessageType("error");

    } finally {

      setLoadingUsers(false);

    }
  };


  useEffect(() => {

    loadUsers();

  }, []);


  // ==========================================
  // HANDLE INPUT
  // ==========================================

  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

  };


  // ==========================================
  // CREATE USER
  // ==========================================

  const createUser = async (e) => {

    e.preventDefault();

    setMessage("");

    if (
      form.password.length < 6
    ) {

      setMessage(
        "Password must contain at least 6 characters."
      );

      setMessageType("error");

      return;
    }

    try {

      setLoading(true);

      const response =
        await api.post(
          "/users",
          form
        );

      setMessage(
        response.data.message ||
        "User created successfully"
      );

      setMessageType("success");


      // Clear form

      setForm({
        name: "",
        username: "",
        password: "",
        role: "user"
      });

      setShowPassword(false);


      // Refresh users

      await loadUsers();


    } catch (error) {

      console.error(
        "CREATE USER ERROR:",
        error
      );

      setMessage(
        error.response?.data?.message ||
        "Failed to create user"
      );

      setMessageType("error");

    } finally {

      setLoading(false);

    }

  };


  // ==========================================
  // DELETE USER
  // ==========================================

  const deleteUser = async (id) => {

    const confirmed =
      window.confirm(
        "Are you sure you want to delete this user?"
      );

    if (!confirmed) {
      return;
    }

    try {

      setDeletingId(id);

      const response =
        await api.delete(
          `/users/${id}`
        );

      setMessage(
        response.data.message ||
        "User deleted successfully"
      );

      setMessageType("success");

      await loadUsers();

    } catch (error) {

      console.error(
        "DELETE USER ERROR:",
        error
      );

      setMessage(
        error.response?.data?.message ||
        "Failed to delete user"
      );

      setMessageType("error");

    } finally {

      setDeletingId(null);

    }

  };


  // ==========================================
  // CLEAR FORM
  // ==========================================

  const clearForm = () => {

    setForm({
      name: "",
      username: "",
      password: "",
      role: "user"
    });

    setMessage("");

  };


  return (

    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">

      {/* =====================================
          HEADER
      ===================================== */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>

          <h1 className="text-3xl font-bold text-gray-800">
            Users
          </h1>

          <p className="text-gray-500 mt-1">
            Create and manage system users
          </p>

        </div>


        <button
          onClick={loadUsers}
          disabled={loadingUsers}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-3 rounded-xl font-semibold transition"
        >
          {loadingUsers
            ? "Loading..."
            : "↻ Refresh Users"}
        </button>

      </div>


      {/* =====================================
          MESSAGE
      ===================================== */}

      {message && (

        <div
          className={`mb-6 p-4 rounded-xl font-semibold ${
            messageType === "success"
              ? "bg-green-100 text-green-700 border border-green-200"
              : "bg-red-100 text-red-700 border border-red-200"
          }`}
        >
          {message}
        </div>

      )}


      <div className="grid lg:grid-cols-3 gap-6">


        {/* =====================================
            CREATE USER FORM
        ===================================== */}

        <div className="bg-white rounded-2xl shadow-lg p-6">

          <div className="flex items-center gap-3 mb-6">

            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-2xl">
              👤
            </div>

            <div>

              <h2 className="text-xl font-bold text-gray-800">
                Add User
              </h2>

              <p className="text-sm text-gray-500">
                Create a login account
              </p>

            </div>

          </div>


          <form
            onSubmit={createUser}
          >

            {/* NAME */}

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter full name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
              required
            />


            {/* USERNAME */}

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Username
            </label>

            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={form.username}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 mb-4 outline-none focus:ring-2 focus:ring-blue-500"
              required
            />


            {/* PASSWORD */}

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <div className="relative mb-4">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                placeholder="Enter password"
                value={form.password}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl p-3 pr-20 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-blue-600"
              >
                {showPassword
                  ? "Hide"
                  : "Show"}
              </button>

            </div>


            {/* ROLE */}

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Role
            </label>

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 mb-6 outline-none focus:ring-2 focus:ring-blue-500"
            >

              <option value="user">
                User
              </option>

              <option value="admin">
                Admin
              </option>

            </select>


            {/* BUTTONS */}

            <div className="flex gap-3">

              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3 rounded-xl font-semibold transition"
              >

                {loading
                  ? "Creating..."
                  : "Create User"}

              </button>


              <button
                type="button"
                onClick={clearForm}
                className="px-5 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold"
              >
                Clear
              </button>

            </div>

          </form>

        </div>


        {/* =====================================
            USERS TABLE
        ===================================== */}

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="p-6 border-b">

            <div className="flex items-center justify-between">

              <div>

                <h2 className="text-xl font-bold text-gray-800">
                  System Users
                </h2>

                <p className="text-sm text-gray-500">
                  {users.length} user
                  {users.length !== 1
                    ? "s"
                    : ""} registered
                </p>

              </div>

              <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl font-bold">
                {users.length}
              </div>

            </div>

          </div>


          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-900 text-white">

                <tr>

                  <th className="p-4 text-left">
                    #
                  </th>

                  <th className="p-4 text-left">
                    Name
                  </th>

                  <th className="p-4 text-left">
                    Username
                  </th>

                  <th className="p-4 text-left">
                    Role
                  </th>

                  <th className="p-4 text-left">
                    Action
                  </th>

                </tr>

              </thead>


              <tbody>

                {loadingUsers ? (

                  <tr>

                    <td
                      colSpan="5"
                      className="p-8 text-center text-gray-500"
                    >
                      Loading users...
                    </td>

                  </tr>

                ) : users.length === 0 ? (

                  <tr>

                    <td
                      colSpan="5"
                      className="p-8 text-center text-gray-500"
                    >
                      No users found.
                    </td>

                  </tr>

                ) : (

                  users.map(
                    (user, index) => (

                      <tr
                        key={user.id}
                        className="border-b hover:bg-gray-50 transition"
                      >

                        <td className="p-4 text-gray-500">
                          {index + 1}
                        </td>


                        <td className="p-4">

                          <div className="flex items-center gap-3">

                            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">

                              {user.name
                                ?.charAt(0)
                                ?.toUpperCase()}

                            </div>

                            <span className="font-semibold text-gray-800">
                              {user.name}
                            </span>

                          </div>

                        </td>


                        <td className="p-4 text-gray-600">
                          @{user.username}
                        </td>


                        <td className="p-4">

                          <span
                            className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              user.role ===
                              "admin"
                                ? "bg-purple-100 text-purple-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {user.role}
                          </span>

                        </td>


                        <td className="p-4">

                          <button
                            onClick={() =>
                              deleteUser(
                                user.id
                              )
                            }
                            disabled={
                              deletingId ===
                              user.id
                            }
                            className="bg-red-100 hover:bg-red-200 disabled:opacity-50 text-red-700 px-3 py-2 rounded-lg font-semibold transition"
                          >

                            {deletingId ===
                            user.id
                              ? "Deleting..."
                              : "Delete"}

                          </button>

                        </td>

                      </tr>

                    )
                  )

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Users;