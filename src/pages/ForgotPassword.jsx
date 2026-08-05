import React, { useState } from "react";
import { Link } from "react-router";
import axios from "axios";
import Swal from "sweetalert2";
import { FaEnvelope, FaArrowLeft } from "react-icons/fa";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    // Email validation
    if (!normalizedEmail) {
      return Swal.fire({
        icon: "warning",
        title: "Email Required",
        text: "Please enter your email address.",
        confirmButtonColor: "#2563eb",
      });
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "https://blog-website-backend-one.vercel.app/auth/forgot-password",
        {
          email: normalizedEmail,
        },
        {
          withCredentials: true,
        }
      );

      // Success alert
      await Swal.fire({
        icon: "success",
        title: "Email Sent!",
        text:
          response.data?.message ||
          "Password reset link has been sent to your email.",
        confirmButtonColor: "#2563eb",
      });

      // Clear email
      setEmail("");
    } catch (error) {
      console.error(
        "Forgot Password Error:",
        error.response?.data || error.message
      );

      Swal.fire({
        icon: "error",
        title: "Failed!",
        text:
          error.response?.data?.message ||
          "Unable to send password reset email.",
        confirmButtonColor: "#dc2626",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8">

        {/* Icon + Heading */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
            <FaEnvelope className="text-blue-600 text-2xl" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Forgot Password?
          </h2>

          <p className="text-gray-500 mt-2 text-sm leading-6">
            Enter your registered email address and we'll send you a
            password reset link.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>

          {/* Email Label */}
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Email Address
          </label>

          {/* Email Input */}
          <div className="relative mb-5">
            <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              autoComplete="email"
              disabled={loading}
              className="w-full border border-gray-300 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {/* Back to Login */}
        <div className="text-center mt-6">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition"
          >
            <FaArrowLeft />
            Back to Login
          </Link>
        </div>

      </div>
    </div>
  );
}
