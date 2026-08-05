import React, { useEffect, useState } from "react";
import { FaClipboardList, FaEdit, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import { get, dele } from "../services/Endpoint";
import { useNavigate } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AllPost() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  // Get All Posts
  const getPosts = async () => {
    try {
      const response = await get("/blog/getposts");

      if (response.data.success) {
        setPosts(response.data.posts);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });

    getPosts();
  }, []);

  // Edit Post
  const handleEdit = (post) => {
    navigate(`/dashboard/updatepost/${post._id}`);
  };

  // Delete Post
  const handleDelete = (post) => {
    Swal.fire({
      title: "Are you sure?",
      text: `Delete "${post.title}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Delete",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await dele(`/blog/delete/${post._id}`);

          if (response.data.success) {
            Swal.fire({
              icon: "success",
              title: "Deleted Successfully",
              timer: 1500,
              showConfirmButton: false,
            });

            setPosts((prev) =>
              prev.filter((item) => item._id !== post._id)
            );
          }
        } catch (error) {
          console.log(error);

          Swal.fire({
            icon: "error",
            title: "Delete Failed",
          });
        }
      }
    });
  };

  return (
    <section className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="mb-8 flex flex-col items-center justify-between gap-4 rounded-xl bg-indigo-600 p-5 text-white md:flex-row">
        <h2 className="flex items-center gap-3 text-2xl font-bold">
          <FaClipboardList />
          All Posts
        </h2>

        <span className="rounded-full bg-white px-5 py-2 font-semibold text-indigo-600">
          Total Posts : {posts.length}
        </span>
      </div>

      {/* Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <div
            key={post._id}
            data-aos="zoom-in-up"
            data-aos-delay={index * 100}
            className="overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={`https://blog-website-backend-one.vercel.app/images/${post.image}`}
                alt={post.title}
                className="h-60 w-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>

            {/* Body */}
            <div className="p-5">
              <h3 className="mb-3 line-clamp-1 text-xl font-bold text-gray-800">
                {post.title}
              </h3>

              <p className="mb-4 line-clamp-3 text-gray-600">
                {post.desc}
              </p>

              <div className="mb-5 flex items-center justify-between border-t pt-4 text-sm text-gray-500">
                <span>
                  {new Date(post.createdAt).toLocaleDateString()}
                </span>

                <span className="font-medium">
                  #{post._id.slice(-6)}
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => handleEdit(post)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-yellow-500 py-2 font-semibold text-white transition hover:scale-105 hover:bg-yellow-600"
                >
                  <FaEdit />
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(post)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-500 py-2 font-semibold text-white transition hover:scale-105 hover:bg-red-600"
                >
                  <FaTrash />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {posts.length === 0 && (
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-gray-500">
            No Posts Found
          </h2>
        </div>
      )}
    </section>
  );
}