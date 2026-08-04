import React from "react";
import { Outlet } from "react-router";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <div className="w-full md:w-[260px] shrink-0">
          <Sidebar />
        </div>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 overflow-x-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}