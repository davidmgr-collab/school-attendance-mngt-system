
// import { Scanner } from "@yudiel/react-qr-scanner";
// import axios from "axios";
// import { useEffect, useState } from "react";

// export default function Scan() {
//   const [attendance, setAttendance] = useState([]);
//   const [message, setMessage] = useState("");
//   const [scanning, setScanning] = useState(true);
//   const [lastScanned, setLastScanned] = useState("");
//   const [cameraError, setCameraError] = useState("");

//   // ==========================================
//   // BACKEND URL
//   // ==========================================

//   const API_URL = "http://localhost:5000";

//   // ==========================================
//   // LOAD ATTENDANCE
//   // ==========================================

//   const fetchAttendance = async () => {
//     try {
//       const response = await axios.get(
//         `${API_URL}/attendance`
//       );

//       setAttendance(response.data);
//     } catch (error) {
//       console.error(
//         "Failed to load attendance:",
//         error
//       );
//     }
//   };

//   useEffect(() => {
//     fetchAttendance();
//   }, []);

//   // ==========================================
//   // QR CODE SCANNED
//   // ==========================================

//   const handleScan = async (results) => {
//     if (!results || results.length === 0) {
//       return;
//     }

//     if (!scanning) {
//       return;
//     }

//     try {
//       const qrValue = results[0]?.rawValue;

//       if (!qrValue) {
//         return;
//       }

//       console.log("QR VALUE:", qrValue);

//       // ==========================================
//       // READ QR DATA
//       // ==========================================

//       let student;

//       try {
//         student = JSON.parse(qrValue);
//       } catch (error) {
//         console.error("Invalid QR data:", error);

//         setMessage("❌ Invalid QR code");

//         setTimeout(() => {
//           setMessage("");
//         }, 2000);

//         return;
//       }

//       console.log("STUDENT:", student);

//       if (!student.name) {
//         setMessage(
//           "❌ QR code does not contain student information"
//         );

//         setTimeout(() => {
//           setMessage("");
//         }, 2000);

//         return;
//       }

//       // Stop scanning while saving
//       setScanning(false);

//       // ==========================================
//       // SAVE ATTENDANCE
//       // ==========================================

//       await axios.post(
//         `${API_URL}/attendance`,
//         {
//           name: student.name,
//           className: student.className || "",
//           time: new Date().toISOString(),
//         }
//       );

//       // ==========================================
//       // SUCCESS
//       // ==========================================

//       setLastScanned(student.name);

//       setMessage(
//         `✅ ${student.name} marked present`
//       );

//       // Refresh attendance
//       await fetchAttendance();

//       // Start scanning again
//       setTimeout(() => {
//         setScanning(true);
//         setMessage("");
//       }, 2000);

//     } catch (error) {
//       console.error(
//         "Attendance error:",
//         error
//       );

//       setMessage(
//         error.response?.data?.message ||
//           "❌ Failed to save attendance"
//       );

//       setTimeout(() => {
//         setScanning(true);
//         setMessage("");
//       }, 2000);
//     }
//   };

//   // ==========================================
//   // CAMERA ERROR
//   // ==========================================

//   // const handleCameraError = (error) => {
//   //   console.error("Camera error:", error);

//   //   setCameraError(
//   //     "Camera could not be accessed. Please allow camera permission."
//   //   );
//   // };

//   // ==========================================
//   // UI
//   // ==========================================

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">

//       {/* HEADER */}

//       <div className="mb-6">

//         <h1 className="text-3xl font-bold text-gray-800">
//           QR Attendance Scanner
//         </h1>

//         <p className="text-gray-500 mt-1">
//           Scan a student's QR code to automatically
//           record attendance.
//         </p>

//       </div>

//       <div className="grid lg:grid-cols-2 gap-6">

//         {/* ======================================
//             SCANNER
//         ====================================== */}

//         <div className="bg-white rounded-2xl shadow-lg p-5">

//           <div className="flex items-center justify-between mb-4">

//             <div>

//               <h2 className="text-xl font-bold text-gray-800">
//                 📷 Scan QR Code
//               </h2>

//               <p className="text-sm text-gray-500">
//                 Point the camera at a student's QR
//               </p>

//             </div>

//             {/* STATUS */}

//             <div
//               className={`px-3 py-1 rounded-full text-sm font-semibold ${
//                 scanning
//                   ? "bg-green-100 text-green-700"
//                   : "bg-yellow-100 text-yellow-700"
//               }`}
//             >
//               {scanning
//                 ? "● Scanning"
//                 : "● Processing"}
//             </div>

//           </div>

//           {/* CAMERA */}

//           <div className="relative w-full h-[360px] rounded-2xl overflow-hidden bg-black border-2 border-gray-300">

//             <Scanner
//               onScan={scanning ? handleScan : undefined}
//               // onError={handleCameraError}
//               constraints={{
//                 facingMode: "environment",
//               }}
//               scanDelay={300}
//               styles={{
//                 container: {
//                   width: "100%",
//                   height: "100%",
//                 },
//                 video: {
//                   width: "100%",
//                   height: "100%",
//                   objectFit: "cover",
//                 },
//               }}
//             />

//             {/* DARK OVERLAY */}

//             <div className="absolute inset-0 pointer-events-none bg-black/20">
//             </div>

//             {/* SCAN BOX */}

//             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

//               <div className="relative w-64 h-64 border-2 border-green-400 rounded-xl">

//                 {/* TOP LEFT */}

//                 <div className="absolute -top-1 -left-1 w-10 h-10 border-t-4 border-l-4 border-green-400 rounded-tl-lg">
//                 </div>

//                 {/* TOP RIGHT */}

//                 <div className="absolute -top-1 -right-1 w-10 h-10 border-t-4 border-r-4 border-green-400 rounded-tr-lg">
//                 </div>

//                 {/* BOTTOM LEFT */}

//                 <div className="absolute -bottom-1 -left-1 w-10 h-10 border-b-4 border-l-4 border-green-400 rounded-bl-lg">
//                 </div>

//                 {/* BOTTOM RIGHT */}

//                 <div className="absolute -bottom-1 -right-1 w-10 h-10 border-b-4 border-r-4 border-green-400 rounded-br-lg">
//                 </div>

//                 {/* NORMAL MOVING SCAN LINE */}

//                 {scanning && (
//                   <div
//                     className="absolute left-0 right-0 h-1 bg-green-400 shadow-lg shadow-green-400"
//                     style={{
//                       animation:
//                         "scanLine 3s linear infinite",
//                     }}
//                   ></div>
//                 )}

//               </div>

//             </div>

//             {/* CAMERA ERROR */}

//             {cameraError && (
//               <div className="absolute inset-0 flex items-center justify-center bg-black/70 text-white text-center p-6">

//                 <div>

//                   <div className="text-4xl mb-3">
//                     📷
//                   </div>

//                   <p>
//                     {cameraError}
//                   </p>

//                 </div>

//               </div>
//             )}

//           </div>

//           {/* STATUS MESSAGE */}

//           {message && (
//             <div
//               className={`mt-4 p-4 rounded-xl font-semibold ${
//                 message.startsWith("✅")
//                   ? "bg-green-100 text-green-700"
//                   : "bg-red-100 text-red-700"
//               }`}
//             >
//               {message}
//             </div>
//           )}

//           {/* LAST SCANNED */}

//           {lastScanned && (
//             <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">

//               <p className="text-sm text-blue-500">
//                 Last scanned student
//               </p>

//               <p className="text-lg font-bold text-blue-800">
//                 {lastScanned}
//               </p>

//             </div>
//           )}

//         </div>

//         {/* ======================================
//             ATTENDANCE TABLE
//         ====================================== */}

//         <div className="bg-white rounded-2xl shadow-lg p-5">

//           <div className="flex items-center justify-between mb-4">

//             <div>

//               <h2 className="text-xl font-bold text-gray-800">
//                 📋 Attendance
//               </h2>

//               <p className="text-sm text-gray-500">
//                 Recently scanned students
//               </p>

//             </div>

//             <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl font-bold">
//               {attendance.length}
//             </div>

//           </div>

//           <div className="max-h-[450px] overflow-y-auto">

//             <table className="w-full">

//               <thead className="bg-gray-800 text-white sticky top-0">

//                 <tr>

//                   <th className="text-left p-3">
//                     #
//                   </th>

//                   <th className="text-left p-3">
//                     Name
//                   </th>

//                   <th className="text-left p-3">
//                     Class
//                   </th>

//                   <th className="text-left p-3">
//                     Time
//                   </th>

//                 </tr>

//               </thead>

//               <tbody>

//                 {attendance.length > 0 ? (

//                   attendance.map((item, index) => (

//                     <tr
//                       key={item.id || index}
//                       className={`border-b transition ${
//                         item.name === lastScanned
//                           ? "bg-green-100"
//                           : "hover:bg-gray-50"
//                       }`}
//                     >

//                       <td className="p-3 text-gray-500">
//                         {index + 1}
//                       </td>

//                       <td className="p-3 font-semibold">
//                         {item.name}
//                       </td>

//                       <td className="p-3">
//                         {item.className || "-"}
//                       </td>

//                       <td className="p-3 text-gray-600">

//                         {item.time
//                           ? new Date(
//                               item.time
//                             ).toLocaleTimeString()
//                           : "-"}

//                       </td>

//                     </tr>

//                   ))

//                 ) : (

//                   <tr>

//                     <td
//                       colSpan="4"
//                       className="text-center p-8 text-gray-500"
//                     >
//                       No attendance records yet.
//                     </td>

//                   </tr>

//                 )}

//               </tbody>

//             </table>

//           </div>

//         </div>

//       </div>

//       {/* SCAN LINE ANIMATION */}

//       <style>
//         {`
//           @keyframes scanLine {
//             0% {
//               top: 0;
//             }

//             50% {
//               top: calc(100% - 4px);
//             }

//             100% {
//               top: 0;
//             }
//           }
//         `}
//       </style>

//     </div>
//   );
// }

import { Scanner } from "@yudiel/react-qr-scanner";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Scan() {

  const [attendance, setAttendance] =
    useState([]);

  const [message, setMessage] =
    useState("");

  const [scanning, setScanning] =
    useState(true);

  const [lastScanned, setLastScanned] =
    useState("");

  const [cameraError, setCameraError] =
    useState("");

  const API_URL =
    "http://localhost:5000";


  // ==========================================
  // LOAD ATTENDANCE
  // ==========================================

  const fetchAttendance = async () => {

    try {

      const response =
        await axios.get(
          `${API_URL}/attendance`
        );

      setAttendance(response.data);

    } catch (error) {

      console.error(
        "Failed to load attendance:",
        error
      );

    }

  };


  useEffect(() => {

    fetchAttendance();

  }, []);


  // ==========================================
  // QR SCANNED
  // ==========================================

  const handleScan = async (results) => {

    if (
      !results ||
      results.length === 0 ||
      !scanning
    ) {
      return;
    }


    const qrValue =
      results[0]?.rawValue;


    if (!qrValue) {
      return;
    }


    console.log(
      "QR CODE DETECTED:",
      qrValue
    );


    // Stop scanning while processing

    setScanning(false);


    try {

      // ======================================
      // SEND QR TO BACKEND
      // ======================================

      const response =
        await axios.post(
          `${API_URL}/attendance`,
          {
            qrValue: qrValue
          }
        );


      // ======================================
      // SUCCESS
      // ======================================

      const student =
        response.data.attendance;


      setLastScanned(
        student.name
      );


      setMessage(
        `✅ ${student.name} marked present`
      );


      // Refresh table

      await fetchAttendance();


    } catch (error) {

      console.error(
        "Attendance error:",
        error
      );


      // ======================================
      // ALREADY PRESENT
      // ======================================

      if (
        error.response?.status === 409
      ) {

        setMessage(
          `⚠️ ${
            error.response.data.message
          }`
        );

      }

      // ======================================
      // QR NOT REGISTERED
      // ======================================

      else if (
        error.response?.status === 404
      ) {

        setMessage(
          "❌ This QR code is not registered."
        );

      }

      // ======================================
      // OTHER ERROR
      // ======================================

      else {

        setMessage(
          error.response?.data?.message ||
          "❌ Failed to save attendance"
        );

      }

    }


    // ======================================
    // RESTART SCANNER
    // ======================================

    setTimeout(() => {

      setScanning(true);
      setMessage("");

    }, 2500);

  };


  // ==========================================
  // CAMERA ERROR
  // ==========================================

  const handleCameraError = (error) => {

    console.error(
      "Camera error:",
      error
    );

    setCameraError(
      "Camera could not be accessed. Please allow camera permission."
    );

  };


  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}

      <div className="mb-6">

        <h1 className="text-3xl font-bold text-gray-800">
          QR Attendance Scanner
        </h1>

        <p className="text-gray-500 mt-1">
          Scan a student's QR code to automatically
          record attendance.
        </p>

      </div>


      <div className="grid lg:grid-cols-2 gap-6">


        {/* ======================================
            SCANNER
        ====================================== */}

        <div className="bg-white rounded-2xl shadow-lg p-5">

          <div className="flex items-center justify-between mb-4">

            <div>

              <h2 className="text-xl font-bold text-gray-800">
                📷 Scan QR Code
              </h2>

              <p className="text-sm text-gray-500">
                Point the camera at the QR code
              </p>

            </div>


            <div
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                scanning
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >

              {scanning
                ? "● Scanning"
                : "● Processing"}

            </div>

          </div>


          {/* CAMERA */}

          <div className="relative w-full h-[360px] rounded-2xl overflow-hidden bg-black border-2 border-gray-300">

            <Scanner
              onScan={
                scanning
                  ? handleScan
                  : undefined
              }

              onError={
                handleCameraError
              }

              constraints={{
                facingMode: "environment"
              }}

              scanDelay={300}

              styles={{
                container: {
                  width: "100%",
                  height: "100%"
                },

                video: {
                  width: "100%",
                  height: "100%",
                  objectFit: "cover"
                }
              }}
            />


            {/* DARK OVERLAY */}

            <div className="absolute inset-0 pointer-events-none bg-black/20">
            </div>


            {/* SCAN BOX */}

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

              <div className="relative w-64 h-64 border-2 border-green-400 rounded-xl overflow-hidden">


                {/* TOP LEFT */}

                <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-green-400">
                </div>


                {/* TOP RIGHT */}

                <div className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-green-400">
                </div>


                {/* BOTTOM LEFT */}

                <div className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-green-400">
                </div>


                {/* BOTTOM RIGHT */}

                <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-green-400">
                </div>


                {/* NORMAL SCAN LINE */}

                {scanning && (

                  <div
                    className="absolute left-0 right-0 h-1 bg-green-400"
                    style={{
                      animation:
                        "scanLine 4s linear infinite"
                    }}
                  />

                )}

              </div>

            </div>


            {/* CAMERA ERROR */}

            {cameraError && (

              <div className="absolute inset-0 flex items-center justify-center bg-black/80 text-white text-center p-6">

                <div>

                  <div className="text-4xl mb-3">
                    📷
                  </div>

                  <p>
                    {cameraError}
                  </p>

                </div>

              </div>

            )}

          </div>


          {/* MESSAGE */}

          {message && (

            <div
              className={`mt-4 p-4 rounded-xl font-semibold ${
                message.startsWith("✅")
                  ? "bg-green-100 text-green-700"
                  : message.startsWith("⚠️")
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
              }`}
            >

              {message}

            </div>

          )}


          {/* LAST SCANNED */}

          {lastScanned && (

            <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">

              <p className="text-sm text-blue-500">
                Last scanned student
              </p>

              <p className="text-lg font-bold text-blue-800">
                {lastScanned}
              </p>

            </div>

          )}

        </div>


        {/* ======================================
            ATTENDANCE TABLE
        ====================================== */}

        <div className="bg-white rounded-2xl shadow-lg p-5">

          <div className="flex items-center justify-between mb-4">

            <div>

              <h2 className="text-xl font-bold text-gray-800">
                📋 Attendance
              </h2>

              <p className="text-sm text-gray-500">
                Recently scanned students
              </p>

            </div>

            <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl font-bold">

              {attendance.length}

            </div>

          </div>


          <div className="max-h-[450px] overflow-y-auto">

            <table className="w-full">

              <thead className="bg-gray-800 text-white sticky top-0">

                <tr>

                  <th className="text-left p-3">
                    #
                  </th>

                  <th className="text-left p-3">
                    Name
                  </th>

                  <th className="text-left p-3">
                    Class
                  </th>

                  <th className="text-left p-3">
                    Time
                  </th>

                </tr>

              </thead>


              <tbody>

                {attendance.length > 0 ? (

                  attendance.map(
                    (item, index) => (

                      <tr
                        key={
                          item.id ||
                          index
                        }
                        className={`border-b ${
                          item.name ===
                          lastScanned
                            ? "bg-green-100"
                            : "hover:bg-gray-50"
                        }`}
                      >

                        <td className="p-3">
                          {index + 1}
                        </td>

                        <td className="p-3 font-semibold">
                          {item.name}
                        </td>

                        <td className="p-3">
                          {item.className || "-"}
                        </td>

                        <td className="p-3 text-gray-600">

                          {item.time
                            ? new Date(
                                item.time
                              ).toLocaleTimeString()
                            : "-"}

                        </td>

                      </tr>

                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan="4"
                      className="text-center p-8 text-gray-500"
                    >
                      No attendance records yet.
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>


      {/* SCAN LINE */}

      <style>
        {`
          @keyframes scanLine {

            0% {
              top: 0;
            }

            50% {
              top: calc(100% - 4px);
            }

            100% {
              top: 0;
            }

          }
        `}
      </style>

    </div>

  );
}