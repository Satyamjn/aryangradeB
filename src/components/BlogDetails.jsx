import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaArrowLeft } from "react-icons/fa";

const BlogDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const blogId = location.state?.blogId;

  const BASE_URL = "http://157.66.191.24:3031/api/website";
  const IMAGE_BASE = "http://157.66.191.24:3031/uploads/";

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!blogId) navigate("/");
  }, [blogId, navigate]);

  useEffect(() => {
    const fetchBlogDetail = async () => {
      try {
        const res = await axios.post(`${BASE_URL}/getBlogsDetails`, { id: blogId });
        if (res.data.success) setBlog(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (blogId) fetchBlogDetail();
  }, [blogId]);

  if (loading) {
    return (
      <div className="min-vh-100 d-flex justify-content-center align-items-center bg-light">
        <div className="text-center">
          <div className="spinner-border text-primary" />
          <p className="mt-3 text-muted">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!blog) return null;

  return (
    <>
      {/* ================= BACK ================= */}
      <div className="container pt-4">
        <button
          onClick={() => navigate(-1)}
          className="btn btn-link text-decoration-none fw-semibold d-flex align-items-center gap-2"
        >
          <FaArrowLeft /> Back to Blogs
        </button>
      </div>

      {/* ================= HERO ================= */}
      <div className="container py-4">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-xl-9">

            {/* Category */}
            {blog.category && (
              <span className="badge rounded-pill bg-primary-subtle text-primary mb-3">
                {blog.category}
              </span>
            )}

            {/* Title */}
            <h1 className="fw-bold mb-4" style={{ lineHeight: "1.3" }}>
              {blog.title}
            </h1>

            {/* Featured Image */}
            <div className="rounded-4 overflow-hidden shadow-sm mb-4">
              <img
                src={`${IMAGE_BASE}${blog.blog_image}`}
                alt={blog.title}
                className="w-100"
                style={{ maxHeight: "480px", objectFit: "cover" }}
              />
            </div>

            {/* Caption */}
            {blog.image_caption && (
              <p className="text-center text-muted fst-italic mb-5">
                {blog.image_caption}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="container pb-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">

            <div
              className="card border-0 shadow-sm rounded-4 p-4 p-md-5"
              style={{
                fontSize: "1.05rem",
                lineHeight: "1.9",
              }}
            >
              <div
                dangerouslySetInnerHTML={{ __html: blog.description }}
                className="blog-content"
              />
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default BlogDetail;
