import React, { useEffect, useState } from "react";
import { FaUsers, FaClipboardList, FaComments } from "react-icons/fa";
import { get } from "../services/Endpoint";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Dashboard() {
  const [dashboard, setDashboard] = useState({
    totalUsers: 0,
    totalPosts: 0,
    totalComments: 0,
  });

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });

    getDashboard();
  }, []);

  const getDashboard = async () => {
    try {
      const response = await get("/dashboard");

      setDashboard({
        totalUsers: response.data.totalUsers,
        totalPosts: response.data.totalPosts,
        totalComments: response.data.totalComments || 0,
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">
      {/* Heading */}
      <div className="mb-8" data-aos="fade-right">
        <h2 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h2>
        <p className="mt-2 text-gray-500">
          Welcome to Admin Dashboard
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">

        {/* Users */}
        <div
          data-aos="fade-up"
          className="rounded-2xl bg-gradient-to-r from-blue-500 to-blue-700 p-6 text-white shadow-lg transition duration-300 hover:scale-105"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-medium">Total Users</h4>
              <h2 className="mt-2 text-4xl font-bold">
                {dashboard.totalUsers}
              </h2>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
              <FaUsers className="text-3xl" />
            </div>
          </div>
        </div>

        {/* Posts */}
        <div
          data-aos="fade-up"
          data-aos-delay="150"
          className="rounded-2xl bg-gradient-to-r from-green-500 to-green-700 p-6 text-white shadow-lg transition duration-300 hover:scale-105"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-medium">Total Posts</h4>
              <h2 className="mt-2 text-4xl font-bold">
                {dashboard.totalPosts}
              </h2>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
              <FaClipboardList className="text-3xl" />
            </div>
          </div>
        </div>

        {/* Comments */}
        <div
          data-aos="fade-up"
          data-aos-delay="300"
          className="rounded-2xl bg-gradient-to-r from-orange-500 to-yellow-500 p-6 text-white shadow-lg transition duration-300 hover:scale-105"
        >
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-medium">Total Comments</h4>
              <h2 className="mt-2 text-4xl font-bold">
                {dashboard.totalComments}
              </h2>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
              <FaComments className="text-3xl" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}