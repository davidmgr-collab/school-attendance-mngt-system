import { useEffect, useState } from "react";
import api from "../services/api";

function Attendance() {

  const [records, setRecords] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");


  // ==========================================
  // LOAD ATTENDANCE
  // ==========================================

  const loadAttendance = async () => {

    try {

      const response =
        await api.get(
          "/attendance"
        );

      setRecords(
        Array.isArray(response.data)
          ? response.data
          : []
      );

    } catch (error) {

      console.error(
        "Failed to load attendance:",
        error
      );

    } finally {

      setLoading(false);

    }

  };


  // ==========================================
  // LOAD WHEN PAGE OPENS
  // ==========================================

  useEffect(() => {

    loadAttendance();

  }, []);


  // ==========================================
  // ACTIVE SEARCH
  // ==========================================

  const filtered =
    records.filter((record) => {

      const searchValue =
        search
          .toLowerCase()
          .trim();


      // If search is empty,
      // show all records

      if (!searchValue) {
        return true;
      }


      // Student name

      const name =
        String(
          record.name || ""
        ).toLowerCase();


      // Class

      const className =
        String(
          record.className || ""
        ).toLowerCase();


      // Student ID

      const studentId =
        String(
          record.student_id || ""
        ).toLowerCase();


      // Date

      const date =
        String(
          record.date || ""
        ).toLowerCase();


      // Time

      const time =
        String(
          record.time || ""
        ).toLowerCase();


      return (

        name.includes(searchValue) ||

        className.includes(searchValue) ||

        studentId.includes(searchValue) ||

        date.includes(searchValue) ||

        time.includes(searchValue)

      );

    });


  return (

    <div className="p-4 md:p-8">


      <h1 className="text-3xl font-bold">
        Attendance
      </h1>


      <p className="text-gray-500 mb-6">
        View attendance records
      </p>


      {/* ======================================
          ACTIVE SEARCH
      ====================================== */}

      <input
        type="text"
        placeholder="Search student..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="w-full bg-white border rounded-xl p-3 mb-6"
      />


      <div className="bg-white rounded-2xl shadow overflow-x-auto">


        {loading ? (

          <div className="p-8 text-center">
            Loading attendance...
          </div>

        ) : (

          <table className="w-full">


            <thead className="bg-gray-900 text-white">

              <tr>

                <th className="p-4 text-left">
                  Student
                </th>

                <th className="p-4 text-left">
                  Class
                </th>

                <th className="p-4 text-left">
                  Date
                </th>

                <th className="p-4 text-left">
                  Time
                </th>

                <th className="p-4 text-left">
                  Status
                </th>

              </tr>

            </thead>


            <tbody>


              {filtered.length > 0 ? (

                filtered.map(
                  (record) => {

                    /*
                     * Your attendance table
                     * uses separate date and time
                     * columns.
                     */

                    const recordDate =
                      record.date
                        ? String(record.date).slice(0, 10)
                        : "";

                    const recordTime =
                      record.time
                        ? String(record.time).slice(0, 8)
                        : "";


                    return (

                      <tr
                        key={record.id}
                        className="border-b"
                      >


                        <td className="p-4 font-semibold">
                          {record.name || "-"}
                        </td>


                        <td className="p-4">
                          {record.className || "-"}
                        </td>


                        <td className="p-4">
                          {recordDate || "-"}
                        </td>


                        <td className="p-4">
                          {recordTime || "-"}
                        </td>


                        <td className="p-4">

                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                            Present
                          </span>

                        </td>


                      </tr>

                    );

                  }
                )

              ) : (

                <tr>

                  <td
                    colSpan="5"
                    className="p-8 text-center text-gray-500"
                  >

                    {search
                      ? `No attendance records found for "${search}"`
                      : "No attendance records found."
                    }

                  </td>

                </tr>

              )}


            </tbody>


          </table>

        )}


      </div>


    </div>

  );

}

export default Attendance;