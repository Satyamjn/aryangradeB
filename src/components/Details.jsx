import React, { useEffect, useState } from "react";
import CartModal from "./CartModal";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaFolder,
  FaVideo,
  FaFileAlt,
  FaImage,
  FaLock,
} from "react-icons/fa";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";

const Details = () => {
  const [showCart, setShowCart] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  const location = useLocation();
  const navigate = useNavigate();

  const courseId = location.state?.courseId;
  const category = location.state?.category || "Beginner";
  // console.log(category,"category hai ye ")
  const { fetchCartCount } = useCart();
  const [otherCourses, setOtherCourses] = useState([]);

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [userRating, setUserRating] = useState(0);
  const [userReview, setUserReview] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const fetchCourseReviews = async () => {
    try {
      const res = await axios.post(
        "http://157.66.191.24:3031/api/website/getCourseReviews",
        { courseId },
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data?.success) {
        setReviews(res.data.data || []);
        setAverageRating(res.data.averageRating || 0);

      }
    } catch (err) {
      console.error("Fetch reviews error", err);
    }
  };
 const submitReview = async () => {
  // ⭐ Step 1: Token check
  const token = localStorage.getItem("token");

  if (!token) {
    Swal.fire({
      icon: "info",
      title: "Login Required",
      text: "Please login to submit your review",
      showCancelButton: true,
      confirmButtonText: "Login",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#4f46e5",
    }).then((result) => {
      if (result.isConfirmed) {
        navigate("/login");
      }
    });
    return; // ⛔ yahin stop
  }

  // ⭐ Step 2: Rating & review validation
  if (!userRating || !userReview.trim()) {
    Swal.fire({
      icon: "warning",
      title: "Incomplete Review",
      text: "Please give both rating and review 🙂",
      confirmButtonColor: "#4f46e5",
    });
    return;
  }

  try {
    setSubmitting(true);

    const res = await axios.post(
      "http://157.66.191.24:3031/api/website/addOrUpdateReview",
      {
        courseId,
        rating: userRating,
        review: userReview,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (res.data?.success) {
      Swal.fire({
        icon: "success",
        title: "Thank you!",
        text: "Your review has been submitted successfully 🎉",
        timer: 2000,
        showConfirmButton: false,
      });

      setUserRating(0);
      setUserReview("");
      fetchCourseReviews();
    }
  } catch (err) {
    console.error("Submit review error", err);
    Swal.fire({
      icon: "error",
      title: "Oops!",
      text: "Something went wrong. Please try again later.",
    });
  } finally {
    setSubmitting(false);
  }
};
  
  const fetchOtherCourses = async () => {
    try {
      const res = await axios.post(
        "http://157.66.191.24:3031/api/website/getCourses",
        { category },
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data?.success) {
        const filtered = (res.data.data || [])
          .slice(0, 3); // sirf 3

        setOtherCourses(filtered);
      }
    } catch (err) {
      console.error("Other courses error", err);
    }
  };
  useEffect(() => {
    if (courseId) {
      fetchCourseReviews();
    }

  }, [courseId]);



  useEffect(() => {
    if (!courseId) {
      navigate("/");
      return;
    }

    const fetchCourseDetails = async () => {
      try {
        setLoading(true);
        const res = await axios.post(
          "http://157.66.191.24:3031/api/website/getCoursesDetails",
          { courseId },
          {
            headers: { "Content-Type": "application/json" },
          }
        );

        if (res.data?.success) {
          setCourse(res.data.data[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourseDetails();
  }, [courseId]);


  useEffect(() => {
    if (category) {
      fetchOtherCourses();
    }
  }, [category]);


  if (!course) return null;
  const getContentIcon = (type) => {
    switch (type) {
      case "folder":
        return <FaFolder className="text-indigo-500" />;
      case "video":
        return <FaVideo className="text-red-500" />;
      case "document":
        return <FaFileAlt className="text-emerald-500" />;
      case "image":
        return <FaImage className="text-pink-500" />;
      default:
        return <FaFileAlt className="text-gray-400" />;
    }
  };

  const getStarStats = () => {
    const stats = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

    reviews.forEach((r) => {
      stats[r.rating] = (stats[r.rating] || 0) + 1;
    });

    return stats;
  };

  const starStats = getStarStats();
  const totalReviews = reviews.length;

  const getPercentage = (count) => {
    if (!totalReviews) return "0%";
    return `${Math.round((count / totalReviews) * 100)}%`;
  };


  const addToCart = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        toast.info("Please login to add course to cart");
        return;
      }

      const payload = {
        courseId: course._id,
        title: course.title,
        price: course.finalPrice,
        discountPrice: course.discountPercent,
        duration: `${course.validityDays} Days`,
        thumbnail: `http://157.66.191.24:3031/uploads/${course.coverImage}`,
      };

      const res = await axios.post(
        "http://157.66.191.24:3031/api/website/addToCart",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data?.success) {
        toast.success("Course added to cart 🛒");
        fetchCartCount();
        setShowCart(true);
      }
      else {
        toast.error(res.data?.message || "Failed to add to cart");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong, try again"
      );
    }
  };

  const platformsText =
    otherCourses.length > 0
      ? [...new Set(otherCourses.flatMap(item => item.platforms || []))].join(" & ")
      : "";



  return (
    <div className="container-fluid py-3 mt-4" style={{ background: "#fff" }}>
      <div className="container">

        {/* Breadcrumb */}
        <div
          className="mb-3"
          style={{ fontSize: "14px", color: "#6b7280" }}
        >
          Courses /{" "}
          <span style={{ color: "#4f46e5", cursor: "pointer" }}>
            {platformsText}          </span>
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
                    src={`http://157.66.191.24:3031/uploads/${course.coverImage}`}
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
                  {course.title}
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
                  Language: <b>{course.language}</b>
                </div>

                <div style={{ fontSize: "14px", marginBottom: "10px" }}>
                  Validity Period: <b>{course.validityDays} Days</b>
                </div>

                <div style={{ fontSize: "14px" }}>
                  <span style={{ textDecoration: "line-through", color: "#9ca3af" }}>
                    ₹{course.price}
                  </span>{" "}
                  <span style={{ color: "#ef4444", fontWeight: "600" }}>
                    {course.discountPercent}% OFF
                  </span>
                </div>

                <div
                  style={{
                    fontSize: "26px",
                    fontWeight: "700",
                    color: "#f59e0b",
                  }}
                >
                  ₹{course.finalPrice.toFixed(2)}
                  <span style={{ fontSize: "12px", color: "#6b7280" }}>
                    {" "}including {course.gstPercent}% GST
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
                  onClick={addToCart}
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
              <div
                className="mt-4"
                style={{ fontSize: "14px", lineHeight: "1.8" }}
                dangerouslySetInnerHTML={{ __html: course.description }}
              />
            )}

            {activeTab === "content" && (
              <div className="mt-4">
                <h6
                  style={{
                    fontWeight: "700",
                    fontSize: "16px",
                    marginBottom: "14px",
                  }}
                >
                  📦 Package Content
                </h6>

                <div
                  style={{
                    border: "1px solid #e5e7eb",
                    borderRadius: "12px",
                    overflow: "hidden",
                  }}
                >
                  {course.content.map((item, index) => (
                    <div
                      key={index}
                      className="d-flex align-items-center justify-content-between"
                      style={{
                        padding: "12px 16px",
                        borderBottom:
                          index !== course.content.length - 1
                            ? "1px solid #e5e7eb"
                            : "none",
                        background: "#fff",
                      }}
                    >
                      {/* LEFT */}
                      <div className="d-flex align-items-center gap-3">
                        <div
                          style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "8px",
                            background: "#f3f4f6",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "16px",
                          }}
                        >
                          {getContentIcon(item.type)}
                        </div>

                        <div>
                          <div
                            style={{
                              fontSize: "14px",
                              fontWeight: "600",
                            }}
                          >
                            {item.title}
                          </div>

                          <div
                            style={{
                              fontSize: "12px",
                              color: "#6b7280",
                              textTransform: "capitalize",
                            }}
                          >
                            {item.type}
                          </div>
                        </div>
                      </div>

                      {/* RIGHT */}
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          background: item.isLocked ? "#f3f4f6" : "#dcfce7",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {item.isLocked ? (
                          <FaLock style={{ color: "#6b7280", fontSize: "14px" }} />
                        ) : (
                          <span style={{ color: "#16a34a", fontSize: "16px" }}>🔓</span>
                        )}
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            )}


            {activeTab === "usage" && (
              <div
                className="mt-4"
                style={{ fontSize: "14px", lineHeight: "1.8" }}
                dangerouslySetInnerHTML={{ __html: course.how_to_use }}
              />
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
                  <div style={{ fontSize: "46px", fontWeight: "800" }}>
                    {averageRating.toFixed(1)}
                  </div>


                  <div style={{ color: "#facc15", fontSize: "20px" }}>
                    ★ ★ ★ ★ ☆
                  </div>

                  <div style={{ fontSize: "13px", marginTop: "6px", color: "#6b7280" }}>
                    Based on <b>{reviews.length}</b> reviews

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
                            width: getPercentage(starStats[star]),
                            height: "100%",
                            background:
                              star >= 4
                                ? "linear-gradient(90deg,#22c55e,#16a34a)"
                                : "#f59e0b",
                            transition: "width 0.4s ease",
                          }}
                        />
                      </div>

                      <span style={{ width: "28px", color: "#6b7280" }}>
                        {starStats[star]}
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

                <div style={{ fontSize: "22px" }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      style={{
                        cursor: "pointer",
                        color: star <= userRating ? "#facc15" : "#d1d5db",
                      }}
                      onClick={() => setUserRating(star)}
                    >
                      ★
                    </span>
                  ))}
                </div>


                <textarea
                  className="form-control mt-2"
                  placeholder="Share your experience..."
                  rows="3"
                  value={userReview}
                  onChange={(e) => setUserReview(e.target.value)}
                  style={{ fontSize: "14px", borderRadius: "10px" }}
                />


                <div className="text-end mt-2">
                  <button
                    className="btn btn-sm"
                    onClick={submitReview}
                    disabled={submitting}
                    style={{
                      background: "#4f46e5",
                      color: "#fff",
                      borderRadius: "20px",
                      padding: "6px 20px",
                      fontWeight: "600",
                    }}
                  >
                    {submitting ? "Submitting..." : "Submit Review"}
                  </button>

                </div>
              </div>

              {/* User Review */}
              {reviews.map((item) => (
                <div
                  key={item._id}
                  className="p-4 mb-3"
                  style={{
                    borderRadius: "14px",
                    border: "1px solid #e5e7eb",
                  }}
                >
                  <div className="d-flex align-items-center mb-2">
                    <img
                      src={`http://157.66.191.24:3031/uploads/${item.userId?.user_image}`}
                      alt=""
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "50%",
                        objectFit: "cover",
                      }}
                    />

                    <div className="ms-2">
                      <b>{item.userId?.name}</b>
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
                    {"★".repeat(item.rating)}
                    {"☆".repeat(5 - item.rating)}
                  </div>

                  <p style={{ fontSize: "14px", marginTop: "8px" }}>
                    {item.review}
                  </p>
                </div>
              ))}

            </div>


          </div>

          {/* ================= RIGHT SIDEBAR ================= */}
          <div className="col-lg-3">
            <h6 style={{ fontWeight: "700" }}>Other Courses</h6>

            {otherCourses.map((item) => (
              <div
                key={item._id}
                className="mb-4"
                onClick={() =>
                  navigate("/details", {
                    state: {
                      courseId: item._id,
                      category: item.category,
                    },
                  })
                }
                style={{ cursor: "pointer" }}
              >
                <div
                  className="card h-100"
                  style={{
                    border: "1px solid #e5e7eb",
                    borderRadius: "0",
                    overflow: "hidden",
                  }}
                >
                  {/* Image – SAME HEIGHT AS CATEGORY */}
                  <img
                    src={`http://157.66.191.24:3031/uploads/${item.coverImage}`}
                    alt={item.title}
                    style={{
                      width: "100%",
                      height: "180px",      // 🔥 exact same
                      objectFit: "cover",
                    }}
                  />

                  {/* Body */}
                  <div className="card-body" style={{ padding: "14px" }}>
                    <div style={{ fontSize: "13px", fontWeight: "600" }}>
                      {item.title}
                    </div>

                    <div style={{ fontSize: "12px", color: "#6b7280" }}>
                      ⭐ {item.averageRating} ({item.totalRatings} ratings)
                    </div>
                  </div>

                  {/* Footer */}
                  <div style={{ padding: "0 14px 14px" }}>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span
                        style={{
                          textDecoration: "line-through",
                          fontSize: "12px",
                          color: "#9ca3af",
                        }}
                      >
                        ₹{item.price}
                      </span>
                      <span style={{ fontWeight: "700" }}>
                        ₹{Math.round(item.finalPrice)}
                      </span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // ✅ card click se alag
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
                        fontSize: "13px",
                        fontWeight: "600",
                      }}
                    >
                      BUY NOW
                    </button>
                  </div>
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
