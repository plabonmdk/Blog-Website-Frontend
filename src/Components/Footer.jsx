
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaGithub,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaArrowUp,
} from "react-icons/fa";
import { Link } from "react-router";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-slate-900 text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold mb-4">
              <span className="text-indigo-400">Blog</span>Sphere
            </h2>

            <p className="text-gray-400 leading-7 text-sm">
              BlogSphere is a modern blogging platform where you can
              discover interesting stories, share your ideas and connect
              with other readers.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 mt-6">

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 transition"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-gray-600 transition"
              >
                <FaGithub />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400 text-sm">

              <li>
                <Link
                  to="/"
                  className="hover:text-indigo-400 transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/post"
                  className="hover:text-indigo-400 transition"
                >
                  Posts
                </Link>
              </li>

              <li>
                <Link
                  to="/profile"
                  className="hover:text-indigo-400 transition"
                >
                  Profile
                </Link>
              </li>

              <li>
                <Link
                  to="/login"
                  className="hover:text-indigo-400 transition"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/register"
                  className="hover:text-indigo-400 transition"
                >
                  Register
                </Link>
              </li>

            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Categories
            </h3>

            <ul className="space-y-3 text-gray-400 text-sm">

              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  Technology
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  Web Development
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  Programming
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  JavaScript
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  React
                </a>
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Contact Us
            </h3>

            <div className="space-y-4 text-gray-400 text-sm">

              <div className="flex items-start gap-3">
                <FaEnvelope className="text-indigo-400 mt-1" />
                <span>plabonmdk@gmail.com</span>
              </div>

              <div className="flex items-start gap-3">
                <FaPhone className="text-indigo-400 mt-1" />
                <span>+880 1717448042</span>
              </div>

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-indigo-400 mt-1" />
                <span>Gaibandha</span>
              </div>

            </div>

            {/* Newsletter */}
            <div className="mt-6">

              <p className="text-sm text-gray-300 mb-3">
                Subscribe to our newsletter
              </p>

              <div className="flex">

                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full min-w-0 px-3 py-2 bg-slate-800 border border-slate-700 rounded-l-lg outline-none text-sm text-white focus:border-indigo-500"
                />

                <button
                  type="button"
                  className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-r-lg text-sm font-medium transition"
                >
                  Subscribe
                </button>

              </div>

            </div>

          </div>

        </div>
      </div>

      {/* Bottom Footer */}

<div className="border-t border-slate-800">
  <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-5">

    <div className="flex flex-col md:flex-row items-center justify-between gap-4">

      {/* Copyright */}
      <p className="text-gray-500 text-sm text-center md:text-left">
        © {new Date().getFullYear()} BlogSphere. All rights reserved.
        <span className="text-indigo-400 font-medium ml-1">
          Plabon Chandro Modak
        </span>
      </p>

      {/* Links */}
      <div className="flex items-center gap-5 text-sm text-gray-500">

        <a
          href="#"
          className="hover:text-indigo-400 transition"
        >
          Privacy Policy
        </a>

        <a
          href="#"
          className="hover:text-indigo-400 transition"
        >
          Terms & Conditions
        </a>

      </div>

      {/* Back To Top */}
      <button
        onClick={scrollToTop}
        className="w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-700 flex items-center justify-center transition"
        title="Back to top"
      >
        <FaArrowUp />
      </button>

    </div>

  </div>
</div>



    </footer>
  );
}

