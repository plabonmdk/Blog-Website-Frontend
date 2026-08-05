import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import Swal from "sweetalert2";
import { get, patch } from "../services/Endpoint";

export default function UpdatePost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    image: null,
  });

  const [preview, setPreview] = useState("");

  // Get Single Post
  const getPost = async () => {
    try {
      const response = await get(`/blog/post/${id}`);

      if (response.data.success) {
        const post = response.data.post;

        setFormData({
          title: post.title,
          desc: post.desc,
          image: null,
        });

        setPreview(`https://blog-website-backend-one.vercel.app/images/${post.image}`);
      }
    } catch (error) {
      console.log(error);

      Swal.fire({
        icon: "error",
        title: "Failed to load post",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPost();
  }, [id]);

  // Input Change
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData({
        ...formData,
        image: files[0],
      });

      if (files[0]) {
        setPreview(URL.createObjectURL(files[0]));
      }
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  // Update Post
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("title", formData.title);
    data.append("desc", formData.desc);

    if (formData.image) {
      data.append("postimage", formData.image);
    }

    try {
      const response = await patch(`/blog/update/${id}`, data);

      if (response.data.success) {
        Swal.fire({
          icon: "success",
          title: "Post Updated Successfully",
          timer: 1500,
          showConfirmButton: false,
        });

        navigate("/dashboard/allpost");
      }
    } catch (error) {
      console.log(error);

      Swal.fire({
        icon: "error",
        title: "Update Failed",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-2xl font-bold">
        Loading...
      </div>
    );
  }

  return (
    <section className="flex justify-center p-6">
      <div className="w-full max-w-3xl rounded-xl bg-white p-8 shadow-lg">

        <h2 className="mb-6 text-center text-3xl font-bold">
          Update Post
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="mb-2 block font-semibold">
              Title
            </label>

            <input
              type="text"
              name="title"
              className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Description
            </label>

            <textarea
              rows="6"
              name="desc"
              className="w-full rounded-lg border p-3 outline-none focus:border-indigo-500"
              value={formData.desc}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Change Image
            </label>

            <input
              type="file"
              name="image"
              className="w-full rounded-lg border p-2"
              accept="image/*"
              onChange={handleChange}
            />
          </div>

          {preview && (
            <div>
              <img
                src={preview}
                alt="Preview"
                className="h-64 w-full rounded-lg border object-cover"
              />
            </div>
          )}

          <div className="flex gap-4">

            <button
              type="submit"
              className="flex-1 rounded-lg bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              Update Post
            </button>

            <button
              type="button"
              onClick={() => navigate("/dashboard/allpost")}
              className="flex-1 rounded-lg bg-gray-500 py-3 font-semibold text-white transition hover:bg-gray-600"
            >
              Cancel
            </button>

          </div>

        </form>
      </div>
    </section>
  );
}