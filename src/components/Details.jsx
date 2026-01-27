import React, { useEffect, useState } from "react";
import CartModal from "./CartModal";

const Details = () => {
  const [showCart, setShowCart] = useState(false);
const [activeTab, setActiveTab] = useState("description");
 useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth", // smooth scroll
    });
  }, []);
  return (
    <div className="container-fluid py-3 mt-4" style={{ background: "#fff" }}>
      <div className="container">

        {/* Breadcrumb */}
        <div
          className="mb-3"
          style={{ fontSize: "14px", color: "#6b7280" }}
        >
          Store / Courses /{" "}
          <span style={{ color: "#4f46e5", cursor: "pointer" }}>
            Android And iOS Courses
          </span>
        </div>
        <hr />
        <div className="row">
          {/* ================= LEFT CONTENT ================= */}
          <div className="col-lg-9">

            {/* Top section */}
            <div className="row align-items-start">
              {/* Image box */}
              <div className="col-md-5">
                <div
                  style={{

                    borderRadius: "8px",
                    padding: "12px",
                    position: "relative",
                  }}
                >


                  <img
                    src="https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=80"

                    alt=""
                    className="img-fluid"
                    style={{ borderRadius: "6px" }}
                  />

                  <div
                    style={{
                      position: "absolute",
                      bottom: "10px",
                      left: "10px",
                      display: "flex",
                      gap: "6px",
                    }}
                  >
                    <img src="/assets/android.png" alt="" width="20" />
                    <img src="/assets/apple.png" alt="" width="20" />
                  </div>
                </div>
              </div>

              {/* Text content */}
           <div className="col-md-7">
  <h4 style={{ fontWeight: "600", lineHeight: "1.4" }}>
    RRB NTPC / Group-D / ALP CBT Exam Complete Preparation Course
    <br />
    (Railway Exams – Hindi + English)
  </h4>

  <div className="d-flex align-items-center mb-2">
    <span style={{ color: "#facc15" }}>★★★★★</span>
    <span
      className="ms-2"
      style={{ fontSize: "13px", color: "#6b7280" }}
    >
      4.7 (1,248 ratings)
    </span>
  </div>

  <div style={{ fontSize: "14px", marginBottom: "4px" }}>
    📘 <b>5 Railway Exam Modules</b>
  </div>
  <div style={{ fontSize: "14px", marginBottom: "4px" }}>
    Language: <b>Hindi + English</b>
  </div>
  <div style={{ fontSize: "14px", marginBottom: "10px" }}>
    Validity Period: <b>12 Months</b>
  </div>

  <div style={{ fontSize: "14px" }}>
    <span
      style={{
        textDecoration: "line-through",
        color: "#9ca3af",
      }}
    >
      ₹9,999
    </span>{" "}
    <span style={{ color: "#ef4444", fontWeight: "600" }}>
      40% OFF
    </span>
  </div>

  <div
    style={{
      fontSize: "26px",
      fontWeight: "700",
      color: "#f59e0b",
    }}
  >
    ₹5,999{" "}
    <span style={{ fontSize: "12px", color: "#6b7280" }}>
      including 18% GST
    </span>
  </div>

  <button
    className="btn mt-3"
    style={{
      background: "#4f46e5",
      color: "#fff",
      padding: "8px 30px",
      borderRadius: "0",
    }}
    onClick={() => setShowCart(true)}
  >
    Add to Cart
  </button>

  <CartModal
    show={showCart}
    onClose={() => setShowCart(false)}
  />
</div>

            </div>

            {/* Tabs */}
          <div
  className="mt-4 d-flex justify-content-center gap-5"
  style={{ fontSize: "14px" }}
>
  {["description", "content", "usage"].map((tab) => (
    <span
      key={tab}
      onClick={() => setActiveTab(tab)}
      style={{
        cursor: "pointer",
        color: activeTab === tab ? "#4f46e5" : "#6b7280",
        borderBottom:
          activeTab === tab ? "2px solid #4f46e5" : "none",
        paddingBottom: "4px",
        fontWeight: "500",
      }}
    >
      {tab === "description"
        ? "Description"
        : tab === "content"
        ? "Package Content"
        : "How to Use"}
    </span>
  ))}
</div>


            {/* Description */}
     {activeTab === "description" && (
  <div className="mt-4" style={{ fontSize: "14px", lineHeight: "1.8" }}>
    <h6 style={{ fontWeight: "700" }}>
      Basics Of Stock Market + Technical Analysis
    </h6>

    <p>
      I have designed the Basics Of Stock Market, Fundamental analysis and
      Technical Analysis courses for those who wish to learn about the
      stock market in a simplified and practical way.
    </p>

    <p>
      This course has helped more than 2,000 learners to confidently
      analyze and invest in the stock market.
    </p>

    <ol>
      <li>Certificate on completion</li>
      <li>WhatsApp & Email support</li>
    </ol>
  </div>
)}
{activeTab === "content" && (
  <div className="mt-4" style={{ fontSize: "14px" }}>
    <h6 style={{ fontWeight: "700" }}>What’s Included</h6>

    <ul style={{ lineHeight: "2" }}>
      <li>📘 Basics of Stock Market – 11 Video Lectures</li>
      <li>📊 Technical Analysis – 11 Video Lectures</li>
      <li>⏱️ Total Duration: 30+ Hours</li>
      <li>📄 Study Material & Notes</li>
      <li>🏆 Completion Certificate</li>
    </ul>
  </div>
)}
{activeTab === "usage" && (
  <div className="mt-4" style={{ fontSize: "14px", lineHeight: "1.8" }}>
    <h6 style={{ fontWeight: "700" }}>How to Access the Course</h6>

    <ol>
      <li>Purchase the course</li>
      <li>Login to your account</li>
      <li>Open “My Courses” section</li>
      <li>Start learning on Android / iOS</li>
      <li>Track your progress anytime</li>
    </ol>

    <p style={{ marginTop: "10px", color: "#6b7280" }}>
      💡 Course access remains valid for 365 days from purchase date.
    </p>
  </div>
)}

            {/* ================= REVIEWS SECTION ================= */}
        <div className="mt-5">
  {/* Header */}
  <div
    style={{
      fontSize: "18px",
      fontWeight: "700",
      marginBottom: "20px",
      borderLeft: "4px solid #4f46e5",
      paddingLeft: "12px",
    }}
  >
    Reviews & Ratings
  </div>

  {/* Rating Summary Card */}
  <div
    className="row mb-4"
    style={{
      background: "#f8fafc",
      borderRadius: "14px",
      padding: "20px",
    }}
  >
    {/* LEFT */}
    <div className="col-md-4 text-center">
      <div style={{ fontSize: "46px", fontWeight: "800" }}>4.5</div>

      <div style={{ color: "#facc15", fontSize: "20px" }}>
        ★ ★ ★ ★ ☆
      </div>

      <div style={{ fontSize: "13px", marginTop: "6px", color: "#6b7280" }}>
        Based on <b>2</b> reviews
      </div>
    </div>

    {/* RIGHT */}
    <div className="col-md-8">
      {[5, 4, 3, 2, 1].map((star) => (
        <div
          key={star}
          className="d-flex align-items-center mb-2"
          style={{ fontSize: "13px" }}
        >
          <span style={{ width: "24px" }}>{star}★</span>

          <div
            style={{
              flex: 1,
              height: "10px",
              background: "#e5e7eb",
              borderRadius: "10px",
              margin: "0 10px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width:
                  star === 5
                    ? "95%"
                    : star === 4
                    ? "95%"
                    : "2%",
                height: "100%",
                background:
                  star >= 4
                    ? "linear-gradient(90deg,#22c55e,#16a34a)"
                    : "#f59e0b",
              }}
            />
          </div>

          <span style={{ width: "20px", color: "#6b7280" }}>
            {star >= 4 ? 1 : 0}
          </span>
        </div>
      ))}
    </div>
  </div>

  {/* Write Review Card */}
  <div
    className="p-3 mb-4"
    style={{
      borderRadius: "14px",
      border: "1px solid #e5e7eb",
    }}
  >
   <div className="d-flex align-items-center mb-2">
  <div
    style={{
      width: "38px",
      height: "38px",
      borderRadius: "50%",
      overflow: "hidden",
      border: "2px solid #e5e7eb",
    }}
  >
    <img
      src="/assets/girl.png"
      alt=""
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
      }}
    />
  </div>
  <b className="ms-2">You</b>
</div>

    <div style={{ color: "#facc15", fontSize: "18px" }}>
      ☆ ☆ ☆ ☆ ☆
    </div>

    <textarea
      className="form-control mt-2"
      placeholder="Share your experience..."
      rows="3"
      style={{
        fontSize: "14px",
        borderRadius: "10px",
      }}
    />

    <div className="text-end mt-2">
      <button
        className="btn btn-sm"
        style={{
          background: "#4f46e5",
          color: "#fff",
          borderRadius: "20px",
          padding: "6px 20px",
          fontWeight: "600",
        }}
      >
        Submit Review
      </button>
    </div>
  </div>

  {/* User Review */}
  <div
    className="p-4"
    style={{
      borderRadius: "14px",
      border: "1px solid #e5e7eb",
    }}
  >
    <div className="d-flex align-items-center mb-2">
      <div
        style={{
          width: "38px",
          height: "38px",
          borderRadius: "50%",
          background: "#6366f1",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: "700",
        }}
      >
        H
      </div>

      <div className="ms-2">
        <b>HARSHAD MANOHAR JOSHI</b>
        <span
          className="ms-2 px-2 py-1"
          style={{
            fontSize: "11px",
            background: "#e0e7ff",
            color: "#3730a3",
            borderRadius: "10px",
          }}
        >
          VERIFIED PURCHASE
        </span>
      </div>
    </div>

    <div style={{ color: "#facc15" }}>
      ★ ★ ★ ★ ★{" "}
      <span style={{ color: "#9ca3af", fontSize: "12px" }}>
        5 years ago
      </span>
    </div>

    <p style={{ fontSize: "14px", marginTop: "8px", lineHeight: "1.6" }}>
      Hello, I have purchased this course recently and I already feel
      confident and empowered by the way concepts are explained.
      Teaching style is simple and motivating. 😊
    </p>
  </div>
</div>


          </div>

          {/* ================= RIGHT SIDEBAR ================= */}
          <div className="col-lg-3">
            <h6 style={{ fontWeight: "700" }}>Other Courses</h6>

            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="border mb-3"
                style={{ borderRadius: "4px" }}
              >
                <img
                  src="https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=80"
                  alt=""
                  className="img-fluid"
                />
                <div className="p-2">
                  <div style={{ fontSize: "13px", fontWeight: "600" }}>
                    Basics Of Stock Market + Fundamental Analysis + Technical...
                  </div>

                  <div style={{ fontSize: "12px", color: "#6b7280" }}>
                    ⭐ 5.0 (1 ratings)
                  </div>

                  <div
                    className="d-flex justify-content-between align-items-center mt-2"
                  >
                    <span
                      style={{
                        textDecoration: "line-through",
                        fontSize: "12px",
                        color: "#9ca3af",
                      }}
                    >
                      ₹80,000
                    </span>
                    <span style={{ fontWeight: "700" }}>₹61,999</span>
                  </div>

                  <button
                    className="btn btn-dark w-100 mt-2"
                    style={{ borderRadius: "0", fontSize: "13px" }}
                  >
                    BUY NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Details;
