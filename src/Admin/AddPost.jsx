import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function AddPost() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    content: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData({
        ...formData,
        image: files[0],
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.image) {
      return Swal.fire({
        icon: "warning",
        title: "Image Required",
        text: "Please select a featured image.",
      });
    }

    if (!formData.title || !formData.description) {
      return Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please fill all required fields.",
      });
    }

    // Confirmation Alert
    const result = await Swal.fire({
      title: "Publish Post?",
      text: "Do you want to publish this post?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Publish",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#d33",
    });

    if (!result.isConfirmed) return;

    try {
      const postData = new FormData();

      postData.append("title", formData.title);
      postData.append("category", formData.category);
      postData.append("desc", formData.description);
      postData.append("content", formData.content);
      postData.append("postimage", formData.image);

      const { data } = await axios.post(
        "https://blog-website-backend-one.vercel.app/blog/create",
        postData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: data.message || "Post Published Successfully.",
        timer: 2000,
        showConfirmButton: false,
      });

      setFormData({
        title: "",
        category: "",
        description: "",
        content: "",
        image: null,
      });

      // Reset File Input
      document.querySelector('input[type="file"]').value = "";
    } catch (error) {
      console.log(error);

      Swal.fire({
        icon: "error",
        title: "Failed!",
        text: error.response?.data?.message || "Something went wrong!",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 px-6 py-5">
          <h3 className="text-2xl font-bold text-white">
            📝 Add New Post
          </h3>
        </div>

        {/* Form */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Image */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Featured Image
              </label>

              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Post Title
              </label>

              <input
                type="text"
                name="title"
                placeholder="Enter Post Title"
                value={formData.title}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Category</option>
                <option value="Technology">Technology</option>
                <option value="Programming">Programming</option>
                <option value="Education">Education</option>
                <option value="Business">Business</option>
                <option value="Sports">Sports</option>
                <option value="Travel">Travel</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Short Description
              </label>

              <textarea
                rows="4"
                name="description"
                placeholder="Write a short description..."
                value={formData.description}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 p-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Content
              </label>

              <textarea
                rows="8"
                name="content"
                placeholder="Write full post content..."
                value={formData.content}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 p-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-300"
            >
              Publish Post
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}