import { Outlet } from "react-router-dom";

import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";


export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-[#F9F3E9]">

      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <AdminSidebar />


      {/* =====================================================
          MAIN
      ===================================================== */}

      <div className="lg:pl-[250px]">

        <AdminHeader />

        <main className="min-h-[calc(100vh-72px)] p-5 sm:p-6 lg:p-8">
          <Outlet />
        </main>

      </div>

    </div>
  );
}