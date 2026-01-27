import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const VideoCarasol = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  // 🎓 Dummy education video data
  const videos = [
    {
      id: 1,
      title: "What is Machine Learning?",
      thumbnail: "https://img.youtube.com/vi/aircAruvnKk/hqdefault.jpg",
      videoUrl: "https://www.youtube.com/embed/aircAruvnKk",
    },
    {
      id: 2,
      title: "Learn JavaScript in 30 Minutes",
      thumbnail: "https://img.youtube.com/vi/hdI2bqOjy3c/hqdefault.jpg",
      videoUrl: "https://www.youtube.com/embed/hdI2bqOjy3c",
    },
    {
      id: 3,
      title: "React JS Explained Simply",
      thumbnail: "https://img.youtube.com/vi/bMknfKXIFA8/hqdefault.jpg",
      videoUrl: "https://www.youtube.com/embed/bMknfKXIFA8",
    },
    {
      id: 4,
      title: "Modern Web Development",
      thumbnail: "https://img.youtube.com/vi/Ke90Tje7VS0/hqdefault.jpg",
      videoUrl: "https://www.youtube.com/embed/Ke90Tje7VS0",
    },
  ];

  // ✅ Separate Swiper settings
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

        {/* HEADER */}
        <h3 className="fw-bold mb-4 text-center">
          Popular Learning Videos
        </h3>

        {/* SLIDER */}
        <Swiper {...swiperSettings()}>
          {videos.map((item) => (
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
                onClick={() => setActiveVideo(item.id)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.02)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                {activeVideo === item.id ? (
                  <iframe
                    src={`${item.videoUrl}?autoplay=1`}
                    title={item.title}
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />

                    {/* Play Button */}
                    <img
                      src="https://img.icons8.com/ios-filled/100/ff0000/play-button-circled.png"
                      alt="Play"
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        width: 64,
                        transform: "translate(-50%, -50%)",
                        opacity: 0.95,
                      }}
                    />
                  </>
                )}
              </div>

              <h6 className="fw-bold mt-3 text-center">
                {item.title}
              </h6>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </div>
  );
};

export default VideoCarasol;
