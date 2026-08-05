import React, { useEffect, useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaUserEdit,
  FaTimes,
  FaCamera,
} from "react-icons/fa";
import axios from "axios";
import Swal from "sweetalert2";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Edit modal
  const [showEdit, setShowEdit] = useState(false);
  const [saving, setSaving] = useState(false);

  // Form data
  const [formData, setFormData] = useState({
    FullName: "",
    phone: "",
    location: "",
    about: "",
    profile: null,
  });

  // Preview image
  const [preview, setPreview] = useState("");

  
  // Get Profile
 
  const getProfile = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "https://blog-website-backend-one.vercel.app/auth/profile",
        {
          withCredentials: true,
        }
      );

      setUser(res.data.user);
    } catch (error) {
      console.log("Profile Error:", error);

      if (error.response) {
        console.log(error.response.data);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  // =========================
  // Open Edit Modal
  // =========================
  const handleEdit = () => {
    setFormData({
      FullName: user.FullName || "",
      phone: user.phone || "",
      location: user.location || "",
      about: user.about || "",
      profile: null,
    });

    setPreview(
      user.imagePath
        ? `https://blog-website-backend-one.vercel.app/images/${user.imagePath}`
        : ""
    );

    setShowEdit(true);
  };

  // =========================
  // Input Change
  // =========================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // Image Change
  // =========================
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // Check image type
    if (!file.type.startsWith("image/")) {
      Swal.fire({
        icon: "warning",
        title: "Invalid File",
        text: "Please select an image file.",
        confirmButtonColor: "#4f46e5",
      });

      return;
    }

    // Check image size - 2MB
    if (file.size > 2 * 1024 * 1024) {
      Swal.fire({
        icon: "warning",
        title: "Image Too Large",
        text: "Image size must be less than 2MB.",
        confirmButtonColor: "#4f46e5",
      });

      return;
    }

    setFormData((prev) => ({
      ...prev,
      profile: file,
    }));

    setPreview(URL.createObjectURL(file));
  };

  // =========================
  // Update Profile
  // =========================
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!formData.FullName.trim()) {
      return Swal.fire({
        icon: "warning",
        title: "Name Required",
        text: "Please enter your full name.",
        confirmButtonColor: "#4f46e5",
      });
    }

    try {
      setSaving(true);

      const data = new FormData();

      data.append("FullName", formData.FullName.trim());
      data.append("phone", formData.phone.trim());
      data.append("location", formData.location.trim());
      data.append("about", formData.about.trim());

      if (formData.profile) {
        data.append("profile", formData.profile);
      }

      const res = await axios.patch(
        "https://blog-website-backend-one.vercel.app/auth/profile/update",
        data,
        {
          withCredentials: true,
        }
      );

      if (res.data.success) {
        setUser(res.data.user);

        setShowEdit(false);

        Swal.fire({
          icon: "success",
          title: "Profile Updated!",
          text:
            res.data.message ||
            "Your profile has been updated successfully.",
          confirmButtonColor: "#4f46e5",
        });
      }
    } catch (error) {
      console.log("Update Profile Error:", error);

      Swal.fire({
        icon: "error",
        title: "Update Failed!",
        text:
          error.response?.data?.message ||
          "Unable to update profile.",
        confirmButtonColor: "#dc2626",
      });
    } finally {
      setSaving(false);
    }
  };

  // =========================
  // Loading
  // =========================
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <h2 className="text-xl font-semibold text-gray-700 mt-4">
            Loading Profile...
          </h2>
        </div>
      </div>
    );
  }

  // =========================
  // User Not Found
  // =========================
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <h2 className="text-xl font-semibold text-red-500">
          User Not Found
        </h2>
      </div>
    );
  }

  return (
    <>
      {/* =========================
          Profile Page
      ========================= */}
      <div className="min-h-screen bg-slate-100 py-10 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">

          {/* Cover */}
          <div className="h-40 bg-gradient-to-r from-indigo-600 to-purple-600"></div>

          <div className="px-5 sm:px-8 pb-8">

            {/* Profile Header */}
            <div className="-mt-16 flex flex-col md:flex-row md:items-end md:justify-between">

              <div className="flex flex-col md:flex-row items-center md:items-end gap-5">

                {/* Profile Image */}
                <img
                  src={
                    user.imagePath
                      ? `https://blog-website-backend-one.vercel.app/images/${user.imagePath}`
                      : "https://i.pravatar.cc/300"
                  }
                  alt={user.FullName}
                  className="w-32 h-32 rounded-full border-4 border-white shadow-md object-cover bg-white"
                />

                {/* Name */}
                <div className="text-center md:text-left">
                  <h2 className="text-3xl font-bold text-slate-800">
                    {user.FullName}
                  </h2>

                  <p className="text-indigo-600 font-medium capitalize">
                    {user.role || "User"}
                  </p>

                  <p className="text-gray-500 text-sm">
                    Joined:{" "}
                    {user.createdAt
                      ? new Date(user.createdAt).toLocaleDateString()
                      : "N/A"}
                  </p>
                </div>
              </div>

              {/* Edit Button */}
              <button
                onClick={handleEdit}
                className="mt-5 md:mt-0 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg transition duration-200"
              >
                <FaUserEdit />
                Edit Profile
              </button>
            </div>

            {/* =========================
                Information
            ========================= */}
            <div className="grid md:grid-cols-2 gap-6 mt-10">

              {/* Personal Information */}
              <div className="bg-slate-50 p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-semibold mb-5">
                  Personal Information
                </h3>

                <div className="space-y-4">

                  <div className="flex items-center gap-3">
                    <FaEnvelope className="text-indigo-600 flex-shrink-0" />

                    <span className="text-gray-700 break-all">
                      {user.email}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaPhone className="text-green-600 flex-shrink-0" />

                    <span className="text-gray-700">
                      {user.phone || "Not Added"}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaMapMarkerAlt className="text-red-500 flex-shrink-0" />

                    <span className="text-gray-700">
                      {user.location || "Not Added"}
                    </span>
                  </div>

                </div>
              </div>

              {/* Statistics */}
              <div className="bg-slate-50 p-6 rounded-xl shadow-sm">

                <h3 className="text-xl font-semibold mb-5">
                  Profile Statistics
                </h3>

                <div className="grid grid-cols-2 gap-4">

                  <div className="bg-indigo-100 rounded-lg p-5 text-center">
                    <h2 className="text-3xl font-bold text-indigo-700">
                      25
                    </h2>
                    <p>Posts</p>
                  </div>

                  <div className="bg-green-100 rounded-lg p-5 text-center">
                    <h2 className="text-3xl font-bold text-green-700">
                      180
                    </h2>
                    <p>Comments</p>
                  </div>

                  <div className="bg-yellow-100 rounded-lg p-5 text-center">
                    <h2 className="text-3xl font-bold text-yellow-700">
                      520
                    </h2>
                    <p>Likes</p>
                  </div>

                  <div className="bg-red-100 rounded-lg p-5 text-center">
                    <h2 className="text-3xl font-bold text-red-700">
                      15
                    </h2>
                    <p>Drafts</p>
                  </div>

                </div>
              </div>
            </div>

            {/* =========================
                About Me
            ========================= */}
            <div className="mt-8 bg-slate-50 rounded-xl p-6 shadow-sm">

              <h3 className="text-xl font-semibold mb-3">
                About Me
              </h3>

              <p className="text-gray-600 leading-7">
                {user.about ||
                  "No information added yet. Click Edit Profile to add something about yourself."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =========================
          Edit Profile Modal
      ========================= */}
      {showEdit && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4 py-6">

          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Edit Profile
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Update your profile information
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowEdit(false)}
                disabled={saving}
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600"
              >
                <FaTimes />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleUpdate}>

              <div className="p-6 space-y-5">

                {/* Profile Image */}
                <div className="flex flex-col items-center">

                  <div className="relative">

                    <img
                      src={
                        preview ||
                        "https://i.pravatar.cc/300"
                      }
                      alt="Profile Preview"
                      className="w-28 h-28 rounded-full object-cover border-4 border-indigo-100 shadow"
                    />

                    <label
                      htmlFor="profileImage"
                      className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center cursor-pointer shadow"
                    >
                      <FaCamera />

                      <input
                        id="profileImage"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <p className="text-xs text-gray-500 mt-2">
                    JPG, PNG or WEBP. Maximum 2MB.
                  </p>
                </div>

                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="FullName"
                    value={formData.FullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full border border-gray-200 bg-gray-100 text-gray-500 rounded-lg px-4 py-3 cursor-not-allowed"
                  />

                  <p className="text-xs text-gray-500 mt-1">
                    Email cannot be changed here.
                  </p>
                </div>

                {/* Phone + Location */}
                <div className="grid md:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone
                    </label>

                    <div className="relative">
                      <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter phone number"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 pl-10 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>

                    <div className="relative">
                      <FaMapMarkerAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Enter your location"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 pl-10 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                  </div>

                </div>

                {/* About */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    About Me
                  </label>

                  <textarea
                    name="about"
                    value={formData.about}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Write something about yourself..."
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-col sm:flex-row gap-3 justify-end px-6 py-4 border-t bg-gray-50">

                <button
                  type="button"
                  onClick={() => setShowEdit(false)}
                  disabled={saving}
                  className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>

              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

