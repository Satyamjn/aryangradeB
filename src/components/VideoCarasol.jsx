import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import axios from "axios";
import "swiper/css";
import "swiper/css/pagination";
import { useNavigate } from "react-router-dom"; // For navigation
import Swal from "sweetalert2";

const VideoCarasol = () => {
  const [videoList, setVideoList] = useState([]);
  const navigate = useNavigate();

  const fetchPopularVideos = async () => {
    try {
      const response = await axios.get(
        "http://157.66.191.24:3031/api/website/getPopularVideos"
      );

      const mappedVideos = (response?.data?.data || []).map((item) => ({
        id: item._id,
        title: item.title,
        thumbnail: `http://157.66.191.24:3031/uploads/${item.thumbNail}`,
        videoUrl: `http://157.66.191.24:3031/videos/${item.video}`,
        qualities: item.qualities || {},
        captions: item.captions || [],
        duration: item.duration || "0:00",
        description: item.description || "",
        uploadDate: item.createdAt || new Date().toISOString(),
        views: item.views || 0,
        likes: item.likes || 0,
        dislikes: item.dislikes || 0
      }));

      setVideoList(mappedVideos);
    } catch (err) {
      console.error("Error fetching videos:", err);
      setVideoList([]);
    }
  };

  useEffect(() => {
    fetchPopularVideos();
  }, []);

 const openVideoPopup = (videoId) => {
  const token = localStorage.getItem("token");

  if (token) {
    // ✅ Token hai → video page
    navigate("/videotour", {
      state: { videoId },
    });
  } else {
    // ❌ Token nahi → SweetAlert
    Swal.fire({
      title: "Login Required",
      text: "Please login to watch this video",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Login",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
    }).then((result) => {
      if (result.isConfirmed) {
        navigate("/login");
      }
    });
  }
};
  

  const swiperSettings = () => ({
    modules: [Pagination, Autoplay],
    spaceBetween: 24,
    loop: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: true,
      pauseOnMouseEnter: true,
    },
    pagination: { clickable: true },
    breakpoints: {
      0: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1200: { slidesPerView: 3 },
    },
  });

  return (
    <div className="bg-white py-4">
      <div className="container-fluid px-lg-5">
        <h3 className="fw-bold mb-4 text-center">
          Popular Learning Videos
        </h3>

        {videoList.length === 0 ? (
          <p className="text-center text-muted fw-semibold">
            No video found
          </p>
        ) : (
          <Swiper {...swiperSettings()}>
            {videoList.map((item) => (
              <SwiperSlide key={item.id}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "16 / 9",
                    borderRadius: 18,
                    overflow: "hidden",
                    boxShadow: "0 6px 16px rgba(0,0,0,0.25)",
                    cursor: "pointer",
                    transition: "transform 0.3s ease",
                  }}
                  onClick={() => openVideoPopup(item.id)}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.02)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "rgba(0,0,0,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "background 0.3s"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "rgba(0,0,0,0.5)"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "rgba(0,0,0,0.3)"}
                  >
                    <div style={{
                      width: "80px",
                      height: "80px",
                      background: "rgba(255,0,0,0.8)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: "scale(0.9)",
                      transition: "transform 0.3s"
                    }}>
                      <svg
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="white"
                        style={{ marginLeft: "5px" }}
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  {/* Video info on thumbnail */}
                  <div style={{
                    position: "absolute",
                    bottom: 10,
                    left: 10,
                    right: 10,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}>
                    <span style={{
                      background: "rgba(0,0,0,0.7)",
                      color: "#fff",
                      padding: "2px 8px",
                      borderRadius: 4,
                      fontSize: "12px",
                      fontWeight: "bold"
                    }}>
                      {item.duration}
                    </span>
                    {(item.captions?.length > 0 || Object.keys(item.qualities || {}).length > 0) && (
                      <span style={{
                        background: "rgba(0,0,0,0.7)",
                        color: "#fff",
                        padding: "2px 8px",
                        borderRadius: 4,
                        fontSize: "12px"
                      }}>
                        {item.captions?.length > 0 ? "CC" : ""}
                        {item.captions?.length > 0 && Object.keys(item.qualities || {}).length > 0 ? " | " : ""}
                        {Object.keys(item.qualities || {}).length > 0 ? "HD" : ""}
                      </span>
                    )}
                  </div>
                </div>

                <h6 className="fw-bold mt-3 text-center">
                  {item.title.length > 30
                    ? item.title.slice(0, 30) + "..."
                    : item.title}
                </h6>

                {/* Video features indicator */}
                <div className="d-flex justify-content-center gap-2 mt-2">
                  {Object.keys(item.qualities || {}).length > 0 && (
                    <span className="badge bg-primary">
                      {Object.keys(item.qualities).length} Qualities
                    </span>
                  )}
                  {item.captions?.length > 0 && (
                    <span className="badge bg-success">
                      {item.captions.length} Subtitles
                    </span>
                  )}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </div>
  );
};

export default VideoCarasol;