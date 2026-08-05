import React, { useEffect, useState } from "react";
import { FaTrash, FaUsers, FaEnvelope, FaUserShield } from "react-icons/fa";
import Swal from "sweetalert2";
import { get, dele } from "../services/Endpoint";
import AOS from "aos";
import "aos/dist/aos.css";

export default function User() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });

    getUsers();
  }, []);

  const getUsers = async () => {
    try {
      const response = await get("/auth/users");
      setUsers(response.data.users);
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: error.response?.data?.message || "Failed to load users",
      });
    }
  };

  const handleDelete = (user) => {
    Swal.fire({
      title: "Are you sure?",
      text: `Delete ${user.FullName}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Delete",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await dele(`/auth/user/${user._id}`);

          Swal.fire({
            icon: "success",
            title: "Deleted Successfully",
            timer: 1500,
            showConfirmButton: false,
          });

          getUsers();
        } catch (error) {
          Swal.fire({
            icon: "error",
            title: "Delete Failed",
            text: error.response?.data?.message || "Something went wrong",
          });
        }
      }
    });
  };

  return (
    <div className="p-5">
      {/* Header */}
      <div
        className="mb-8 flex items-center justify-between"
        data-aos="fade-down"
      >
        <h2 className="flex items-center gap-3 text-3xl font-bold text-blue-600">
          <FaUsers />
          All Users
        </h2>

        <div className="rounded-full bg-blue-600 px-5 py-2 text-white font-semibold">
          Total : {users.length}
        </div>
      </div>

      {/* Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {users.map((user, index) => (
          <div
            key={user._id}
            data-aos="zoom-in-up"
            data-aos-delay={index * 100}
            className="rounded-2xl bg-white shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden"
          >
            {/* Top */}
            <div className="bg-blue-600 h-20"></div>

            {/* Avatar */}
            <div className="-mt-10 flex justify-center">
              <img
                src={
                  user.imagePath
                    ? `https://blog-website-backend-one.vercel.app/images/${user.imagePath}`
                    : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        user.FullName
                      )}&background=2563eb&color=fff`
                }
                alt={user.FullName}
                className="h-20 w-20 rounded-full border-4 border-white object-cover"
              />
            </div>

            {/* Info */}
            <div className="p-5 text-center">
              <h3 className="text-xl font-bold text-gray-800">
                {user.FullName}
              </h3>

              <p className="mt-2 flex items-center justify-center gap-2 text-sm text-gray-500">
                <FaEnvelope />
                {user.email}
              </p>

              <div className="mt-4">
                <span
                  className={`rounded-full px-4 py-1 text-sm font-semibold text-white ${
                    user.role === "admin"
                      ? "bg-green-600"
                      : "bg-gray-500"
                  }`}
                >
                  <FaUserShield className="inline mr-1" />
                  {user.role}
                </span>
              </div>

              <button
                onClick={() => handleDelete(user)}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-red-500 py-2 text-white transition hover:bg-red-600"
              >
                <FaTrash />
                Delete User
              </button>
            </div>
          </div>
        ))}
      </div>

      {users.length === 0 && (
        <div className="mt-10 text-center text-lg text-gray-500">
          No Users Found
        </div>
      )}
    </div>
  );
}