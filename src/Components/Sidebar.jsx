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
    <div
      className="bg-dark text-white vh-100 shadow"
      style={{ width: "260px" }}
    >

      {/* Menu */}
      <div className="p-3">
        <ul className="nav flex-column">

          <li className="nav-item mb-2">
            <Link
              to="/dashboard"
              className="nav-link text-white d-flex align-items-center gap-3 rounded py-2 px-3"
            >
              <FaHome />
              Dashboard
            </Link>
          </li>

          <li className="nav-item mb-2">
            <Link
              to="/dashboard/addPost"
              className="nav-link text-white d-flex align-items-center gap-3 rounded py-2 px-3"
            >
              <FaPlusCircle />
              Add Post
            </Link>
          </li>

          <li className="nav-item mb-2">
            <Link
              to="/dashboard/user"
              className="nav-link text-white d-flex align-items-center gap-3 rounded py-2 px-3"
            >
              <FaUsers />
              All Users
            </Link>
          </li>

          <li className="nav-item mb-2">
            <Link
              to="/dashboard/allPost"
              className="nav-link text-white d-flex align-items-center gap-3 rounded py-2 px-3"
            >
              <FaClipboardList />
              All Posts
            </Link>
          </li>

        </ul>
      </div>
    </div>
  );
}