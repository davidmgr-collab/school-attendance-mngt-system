import { useEffect, useState } from "react";
import api from "../services/api";

function Students() {
  const [students, setStudents] = useState([]);

  const [form, setForm] = useState({
    name: "",
    className: ""
  });

  const [editingId, setEditingId] = useState(null);

  // LOAD STUDENTS
  const loadStudents = async () => {
    try {
      const res = await api.get("/students");
      setStudents(res.data);
    } catch (error) {
      console.error("Error loading students:", error);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // SAVE (ADD or UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        // UPDATE
        await api.put(`/students/${editingId}`, form);

        setEditingId(null);
      } else {
        // ADD
        await api.post("/students", form);
      }

      setForm({
        name: "",
        className: ""
      });

      loadStudents();

    } catch (error) {
      console.error("Error saving student:", error);

      alert(
        error.response?.data?.message ||
        "Failed to save student"
      );
    }
  };

  // EDIT BUTTON
  const handleEdit = (student) => {
    setForm({
      name: student.name,
      className: student.className
    });

    setEditingId(student.id);
  };

  // DELETE BUTTON
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await api.delete(`/students/${id}`);

      loadStudents();

    } catch (error) {
      console.error("Delete error:", error);

      alert(
        error.response?.data?.message ||
        "Failed to delete student"
      );
    }
  };

  // CANCEL EDIT
  const handleCancel = () => {
    setEditingId(null);

    setForm({
      name: "",
      className: ""
    });
  };

  return (
    <div className="p-6">

      {/* TITLE */}

      <h1 className="text-2xl font-bold mb-6">
        Students
      </h1>


      {/* FORM */}

      <form
        onSubmit={handleSubmit}
        className="mb-6 flex flex-wrap gap-3"
      >

        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
          className="border border-gray-300 rounded px-4 py-2"
          required
        />

        <input
          type="text"
          name="className"
          placeholder="Class"
          value={form.className}
          onChange={handleChange}
          className="border border-gray-300 rounded px-4 py-2"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
        >
          {editingId ? "Update" : "Add"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={handleCancel}
            className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded"
          >
            Cancel
          </button>
        )}

      </form>


      {/* TABLE */}

      <div className="overflow-x-auto">

        <table className="w-full border-collapse border border-gray-300">

          <thead>

            <tr className="bg-gray-200">

              <th className="w-1/4 border border-gray-300 px-4 py-3 text-left">
                Name
              </th>

              <th className="w-1/4 border border-gray-300 px-4 py-3 text-left">
                Class
              </th>

              <th className="w-1/4 border border-gray-300 px-4 py-3 text-center">
                QR Code
              </th>

              <th className="w-1/4 border border-gray-300 px-4 py-3 text-center">
                Actions
              </th>

            </tr>

          </thead>


          <tbody>

            {students.length === 0 ? (

              <tr>

                <td
                  colSpan="4"
                  className="border border-gray-300 px-4 py-6 text-center text-gray-500"
                >
                  No students found
                </td>

              </tr>

            ) : (

              students.map((s) => (

                <tr
                  key={s.id}
                  className="border-b border-gray-300 hover:bg-gray-50"
                >

                  {/* NAME */}

                  <td className="w-1/4 border border-gray-300 px-4 py-3 text-left">
                    {s.name}
                  </td>


                  {/* CLASS */}

                  <td className="w-1/4 border border-gray-300 px-4 py-3 text-left">
                    {s.className}
                  </td>


                  {/* QR CODE */}

                  <td className="w-1/4 border border-gray-300 px-4 py-3 text-center">

                    {s.qr ? (

                      <div className="flex justify-center">

                        <img
                          src={s.qr}
                          alt={`QR Code for ${s.name}`}
                          className="w-24 h-24 object-contain"
                        />

                      </div>

                    ) : (

                      <span className="text-gray-400">
                        No QR
                      </span>

                    )}

                  </td>


                  {/* ACTIONS */}

                  <td className="w-1/4 border border-gray-300 px-4 py-3 text-center">

                    <button
                      onClick={() => handleEdit(s)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded mr-2"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(s.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Students;