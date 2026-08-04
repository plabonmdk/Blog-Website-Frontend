import React from "react";
import { Link } from "react-router";
import {
  FaHome,
  FaPlusCircle,
  FaUsers,
  FaClipboardList,
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="w-full md:w-[260px] bg-gray-900 text-white min-h-screen shadow-lg">
      {/* Menu */}
      <div className="p-4">
        <ul className="flex flex-col gap-2">
          <li>
            <Link
              to="/dashboard"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-white hover:bg-gray-800 transition-all duration-200"
            >
              <FaHome />
              <span>Dashboard</span>
            </Link>
          </li>

          <li>
            <Link
              to="/dashboard/addPost"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-white hover:bg-gray-800 transition-all duration-200"
            >
              <FaPlusCircle />
              <span>Add Post</span>
            </Link>
          </li>

          <li>
            <Link
              to="/dashboard/user"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-white hover:bg-gray-800 transition-all duration-200"
            >
              <FaUsers />
              <span>All Users</span>
            </Link>
          </li>

          <li>
            <Link
              to="/dashboard/allPost"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-white hover:bg-gray-800 transition-all duration-200"
            >
              <FaClipboardList />
              <span>All Posts</span>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}