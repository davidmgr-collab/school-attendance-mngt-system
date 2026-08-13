import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";

function AdminLayout() {

  return (

    <div className="min-h-screen bg-gray-100">

      <AdminSidebar />

      <main className="md:ml-64 min-h-screen">

        <Outlet />

      </main>

    </div>

  );
}

export default AdminLayout;
