import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Get Logged In User
  const getUser = async () => {
    try {
      const { data } = await axios.get(
        "https://blog-website-backend-one.vercel.app/public/me",
        {
          withCredentials: true,
        }
      );

      if (data.success) {
        setUser(data.user);
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
      setUser(null);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  // Logout
  const handleLogout = async () => {
    try {
      const { data } = await axios.post(
        "https://blog-website-backend-one.vercel.app/auth/logout",
        {},
        {
          withCredentials: true,
        }
      );

      alert(data.message);

      setUser(null);

      navigate("/login");
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const profileImage =
    user?.imagePath ||
    user?.image ||
    user?.profile ||
    "";

  return (
    <nav className="navbar d-flex justify-content-between align-items-center px-4 py-3">
      {/* Logo */}
      <Link
        to="/"
        className="text-white text-decoration-none fs-2 fw-bold"
      >
        BlogSphere
      </Link>

      {/* Right Side */}
      {!user ? (
        <Link to="/login">
          <button className="btn btn-primary">
            Sign In
          </button>
        </Link>
      ) : (
        <div className="dropdown">
          <img
            src={
              profileImage
                ? `https://blog-website-backend-one.vercel.app/images/${profileImage}`
                : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
            }
            alt="Profile"
            className="rounded-circle border border-2 border-light"
            style={{
              width: "45px",
              height: "45px",
              objectFit: "cover",
              cursor: "pointer",
            }}
            data-bs-toggle="dropdown"
          />

          <ul className="dropdown-menu dropdown-menu-end">
            <li>
              <h6 className="dropdown-header">
                {user.FullName}
              </h6>
            </li>

            <li>
              <hr className="dropdown-divider" />
            </li>

            <li>
              <Link
                className="dropdown-item"
                to="/dashboard"
              >
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                className="dropdown-item"
                to="/profile"
              >
                Profile
              </Link>
            </li>

            <li>
              <button
                className="dropdown-item text-danger"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}