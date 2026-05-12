import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const categories = ["Beginner", "Intermediate", "Advance"];

const ViewallCources = () => {
  const [tab, setTab] = useState("Beginner");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  const [showCategory, setShowCategory] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Beginner");

  const navigate = useNavigate();
  const FILE_URL = import.meta.env.VITE_API_FILE_URL;

  // 🔹 API call
  const fetchCourses = async (category) => {
    try {
      setLoading(true);
      const res = await axios.post(
        "http://157.66.191.24:3031/api/website/getCourses",
        { category },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (res.data?.success) {
        setCourses(res.data.data || []);
      } else {
        setCourses([]);
      }
    } catch (error) {
      console.error(error);
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 tab change → API hit
  useEffect(() => {
    fetchCourses(tab);
  }, [tab]);

  return (
    <div className="container my-5">
      {/* Top Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          {/* Category Dropdown */}
          <div className="position-relative">
            <button
              className="btn btn-primary btn-sm mb-3"
              onClick={() => setShowCategory(!showCategory)}
            >
              {selectedCategory} ▾
            </button>

            {showCategory && (
              <div
                className="position-absolute bg-white shadow-sm"
                style={{
                  width: "200px",
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
                  zIndex: 1000,
                }}
              >
                {categories.map((cat) => (
                  <div
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setTab(cat);
                      setShowCategory(false);
                    }}
                    style={{
                      padding: "10px 14px",
                      cursor: "pointer",
                      borderBottom: "1px solid #f1f1f1",
                    }}
                  >
                    {cat}
                  </div>
                ))}
              </div>
            )}
          </div>

          <h3 className="fw-bold">Stock Market Courses Android & iOS</h3>
        </div>
      </div>

      <hr />

      {/* Sub Heading */}
      <div
        style={{
          borderLeft: "4px solid #f4c430",
          paddingLeft: "10px",
          marginBottom: "30px",
          fontSize: "16px",
        }}
      >
        {tab} Courses Android & iOS
      </div>

      {/* Cards */}
      <div className="row">
        {!loading && courses.length === 0 && (
          <div className="col-12 text-center text-muted">
            No data found
          </div>
        )}

        {courses.map((item) => {
          const oldPrice = Math.round(
            item.price + (item.price * item.discountPercent) / 100
          );

          return (
            <div
              key={item._id}
              className="col-md-3 mb-4"
              onClick={() => navigate("/details")}
            >
              <div
                className="card h-100"
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: "0",
                  overflow: "hidden",
                  cursor: "pointer",
                }}
              >
                {/* Image */}
                <img
                  src={
                    item.coverImage
                      ? `${FILE_URL}${item.coverImage}`
                      : "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=80"
                  }
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                  }}
                />

                {/* Body */}
                <div className="card-body" style={{ padding: "14px" }}>
                  <h6 style={{ fontWeight: "600", marginBottom: "2px" }}>
                    {item.title}
                  </h6>

                  <small className="text-muted d-block mb-1">
                    ({item.language})
                  </small>

                  {/* Stars (static like original UI) */}
                  <div style={{ color: "#4f46e5", fontSize: "14px" }}>
                    ★ ★ ★ ★ ★
                  </div>

                  <small className="text-muted d-block">
                    {item.totalRatings > 0
                      ? `${item.averageRating} (${item.totalRatings} ratings)`
                      : "No ratings yet"}
                  </small>
                </div>

                {/* Footer */}
                <div style={{ padding: "0 14px 14px" }}>
                  <div style={{ marginBottom: "10px" }}>
                    <span
                      style={{
                        textDecoration: "line-through",
                        color: "#9ca3af",
                        marginRight: "6px",
                        fontSize: "14px",
                      }}
                    >
                      ₹{oldPrice}
                    </span>
                    <strong style={{ fontSize: "16px" }}>
                      ₹{Math.round(item.finalPrice)}
                    </strong>
                  </div>

                  <button
                    style={{
                      width: "100%",
                      background: "#000",
                      color: "#fff",
                      border: "none",
                      padding: "8px 0",
                      fontSize: "14px",
                      fontWeight: "600",
                    }}
                  >
                    BUY NOW
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ViewallCources;
