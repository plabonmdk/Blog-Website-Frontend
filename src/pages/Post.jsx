import React, { useState } from "react";
import { useParams } from "react-router";
import Swal from "sweetalert2";

export default function Post() {
  const { id } = useParams();

  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  const [comments, setComments] = useState([
    {
      name: "John Doe",
      text: "Amazing article! I learned a lot from this post.",
      time: "2 hours ago",
      image: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "Sarah Ahmed",
      text: "Excellent explanation! Everything is easy to understand.",
      time: "Yesterday",
      image: "https://i.pravatar.cc/150?img=1",
    },
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !comment) {
      Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Please fill all fields!",
      });
      return;
    }

    const newComment = {
      name,
      text: comment,
      time: "Just now",
    };

    setComments([newComment, ...comments]);

    setName("");
    setComment("");

    Swal.fire({
      icon: "success",
      title: "Comment Posted!",
      text: "Your comment has been added successfully.",
      confirmButtonColor: "#198754",
    });
  };

  return (
    <section
      className="py-5"
      style={{ background: "#121212", minHeight: "100vh" }}
    >
      <div className="container">
        <div
          className="card border-0 shadow-lg"
          style={{
            backgroundColor: "#1e1e1e",
            borderRadius: "20px",
            overflow: "hidden",
          }}
        >
          {/* Featured Image */}
          <img
            src="https://i.ibb.co/8JhfhsG/81u-KLTXx-Ib-L-AC-UF894-1000-QL80.jpg"
            className="card-img-top"
            alt="Blog"
            style={{ height: "450px", objectFit: "cover" }}
          />

          <div className="card-body p-5 text-white">
            <span className="badge bg-success mb-3">Technology</span>

            <h1 className="fw-bold mb-3">My First Blog</h1>

            <div className="d-flex flex-wrap gap-4 mb-4 text-secondary">
              <span>📅 July 17, 2026</span>
              <span>👁 1.2k Views</span>
              <span>📝 Post ID: {id}</span>
            </div>

            <hr className="border-secondary" />

            <p className="fs-5 text-light lh-lg">
              Welcome to my first blog! In this article, we'll explore how to
              build modern web applications using React, Bootstrap, Node.js,
              and MongoDB.
            </p>

            <button
              className="btn btn-success mt-4 px-4"
              onClick={() => window.history.back()}
            >
              ← Back to Posts
            </button>

            {/* Comment Form */}
            <hr className="border-secondary my-5" />

            <h3 className="fw-bold mb-4"> Leave a Comment</h3>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <textarea
                  rows="3"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="form-control bg-dark text-white border-secondary"
                  placeholder="Write your comment..."
                ></textarea>
              </div>

              <button type="submit" className="btn btn-success px-4">
                Post Comment
              </button>
            </form>

 {/* Comments List */}
<hr className="border-secondary my-5" />

<h3 className="fw-bold mb-4">
  💬 Comments ({comments.length})
</h3>

{comments.map((c, index) => (
  <div
    key={index}
    className="p-4 rounded mb-3"
    style={{ backgroundColor: "#2b2b2b" }}
  >
    <div className="d-flex align-items-start">
      {/* User Image */}
      <img
        src={c.image}
        alt={c.name}
        className="rounded-circle me-3"
        style={{
          width: "60px",
          height: "60px",
          objectFit: "cover",
          border: "2px solid #198754",
        }}
      />

      {/* Comment Content */}
      <div className="flex-grow-1">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="text-success mb-1">{c.name}</h5>
          <small className="text-secondary">{c.time}</small>
        </div>

        <p className="text-light mb-0 mt-2">{c.text}</p>
      </div>
    </div>
  </div>
))}
          </div>
        </div>
      </div>
    </section>
  );
}