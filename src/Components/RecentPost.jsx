import React from "react";
import { useNavigate } from "react-router";

export default function RecentPost() {
    const navigate = useNavigate()
    const handleNavigate = () => {
        navigate('/post/:id')
    }
  return (
    <section className="container py-5">
      {/* Section Title */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-white display-5">Recent Posts</h2>
        <p className="text-secondary">
          Discover our latest blogs and stay updated.
        </p>
      </div>

      <div className="row g-4">
        {/* Card 1 */}
        <div className="col-md-6 col-lg-4">
          <div
            className="card h-100 shadow-lg border-success"
            style={{
              backgroundColor: "#1e1e1e",
              borderWidth: "2px",
              borderRadius: "15px",
              overflow: "hidden",
              transition: "0.3s ease",
            }}
          >
            <img
              src="https://i.ibb.co/8JhfhsG/81u-KLTXx-Ib-L-AC-UF894-1000-QL80.jpg"
              className="card-img-top"
              alt="Blog"
              style={{
                height: "240px",
                objectFit: "cover",
              }}
            />

            <div className="card-body text-white d-flex flex-column">
              

              <h4 className="card-title fw-bold">
                My First Blog
              </h4>

              <p className="card-text text-secondary flex-grow-1">
                Learn how to build modern web applications using React,
                Bootstrap, and Node.js with practical examples.
              </p>

              <div className="d-flex justify-content-between align-items-center mb-3">
                <small className="text-secondary">
                  📅 July 17, 2026
                </small>

                <small className="text-warning">
                  👁 1.2k Views
                </small>
              </div>

              <button onClick={handleNavigate} className="btn btn-success w-100 fw-semibold">
                Read Article →
              </button>
            </div>
          </div>
        </div>

       
      </div>
    </section>
  );
}