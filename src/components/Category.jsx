import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Category = () => {
  const [tab, setTab] = useState("Beginner"); // ✅ default Beginner
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const FILE_URL = import.meta.env.VITE_API_FILE_URL;

  const navigate = useNavigate();

  // 🔹 API call function
  const fetchCourses = async (category) => {
    try {
      setLoading(true);
      const res = await axios.post(
        "http://157.66.191.24:3031/api/website/getCourses",
        { category },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (res.data?.success) {
        // 👇 sirf pehle 4 items
        setCourses((res.data.data || []).slice(0, 4));
      } else {
        setCourses([]);
      }
    } catch (err) {
      console.error(err);
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };


  // 🔹 tab change par API hit
  useEffect(() => {
    fetchCourses(tab);
  }, [tab]);

  const renderStars = (rating = 0) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <span key={i} style={{ color: "#4f46e5" }}>★</span>
        );
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <span key={i} style={{ color: "#4f46e5" }}>☆</span>
        );
      } else {
        stars.push(
          <span key={i} style={{ color: "#d1d5db" }}>★</span>
        );
      }
    }
    return stars;
  };

  const platformsText =
    courses.length > 0
      ? [...new Set(courses.flatMap(item => item.platforms || []))].join(" & ")
      : "";

  console.log(platformsText)
  return (
    <div className="container my-5">
      {/* Tabs */}
      <div className="row mb-5">
        {["Beginner", "Intermediate", "Advanced"].map((t) => (
          <div key={t} className="col-md-4 text-center">
            <button
              onClick={() => setTab(t)}
              style={{
                width: "100%",
                padding: "14px",
                fontWeight: "600",
                background: tab === t ? "#000" : "#fff",
                color: tab === t ? "#fff" : "#000",
                border: "1px solid #000",
              }}
            >
              {t}
            </button>
          </div>
        ))}
      </div>

      {/* Heading */}
      <h2 className="text-center fw-bold mb-4">{tab} Courses {platformsText}
      </h2>

      {/* Sub heading */}
      <div
        style={{
          borderLeft: "4px solid #f4c430",
          paddingLeft: "10px",
          marginBottom: "30px",
          fontSize: "16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span>
          {tab} Courses {platformsText}
        </span>

        <Link
          to="/viewlist"
          className="text-decoration-none fw-semibold"
        >
          View All
        </Link>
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
  onClick={() =>
    navigate("/details", {
      state: {
        courseId: item._id,
        category: item.category,
      },
    })
  }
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

                  {/* Stars */}
                  <div style={{ fontSize: "14px" }}>
                    {renderStars(item.averageRating)}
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
  onClick={(e) => {
    e.stopPropagation(); // 🔥 THIS IS THE KEY
    navigate("/details", {
      state: {
        courseId: item._id,
        category: item.category,
      },
    });
  }}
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

export default Category;
