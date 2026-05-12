import React from "react";
import { FaGooglePlay, FaApple } from "react-icons/fa";

const DownloadAppSection = () => {
  return (
    <div className="container py-4 py-md-5">
      <div
        className="d-flex flex-column flex-lg-row align-items-center justify-content-between"
        style={{
          background: "#f9fafb",
          borderRadius: "20px",
          padding: "40px 30px",
          border: "1px solid #e5e7eb",
          gap: "2rem",
        }}
      >
        {/* CONTENT SECTION */}
        <div className="flex-grow-1" style={{ maxWidth: "650px" }}>
          <h2
            className="text-center text-lg-start"
            style={{
              fontWeight: "800",
              fontSize: "clamp(1.5rem, 4vw, 2rem)",
              color: "#111827",
              marginBottom: "1rem",
            }}
          >
            Download Our Mobile App
          </h2>

          <p
            className="text-center text-lg-start"
            style={{
              fontSize: "clamp(14px, 2vw, 16px)",
              lineHeight: "1.7",
              color: "#4b5563",
              marginBottom: "1.5rem",
            }}
          >
            Learn anytime, anywhere with our mobile app. Access expert-designed
            courses, high-quality video lectures, and offline learning — all in
            one simple platform.
          </p>

          {/* BUTTONS */}
          <div className="d-flex gap-3 flex-wrap justify-content-center justify-content-lg-start">
            <a
              href="#"
              className="d-flex align-items-center gap-2"
              style={{
                backgroundColor: "#111827",
                color: "#fff",
                padding: "clamp(8px, 2vw, 12px) clamp(16px, 3vw, 22px)",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "clamp(13px, 1.5vw, 14px)",
                flexShrink: 0,
              }}
            >
              <FaGooglePlay size="clamp(16px, 2vw, 20px)" />
              Google Play
            </a>

            <a
              href="#"
              className="d-flex align-items-center gap-2"
              style={{
                backgroundColor: "#ffffff",
                color: "#111827",
                padding: "clamp(8px, 2vw, 12px) clamp(16px, 3vw, 22px)",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: "600",
                border: "1px solid #d1d5db",
                fontSize: "clamp(13px, 1.5vw, 14px)",
                flexShrink: 0,
              }}
            >
              <FaApple size="clamp(16px, 2vw, 20px)" />
              App Store
            </a>
          </div>
        </div>

        {/* IMAGE SECTION - Always aligned to right on large screens */}
        <div className="d-flex justify-content-center justify-content-lg-end">
          <img
            src="/assets/unnamed.webp"
            alt="App Preview"
            className="img-fluid"
            style={{
              maxWidth: "min(100%, 300px)",
              height: "auto",
              borderRadius: "16px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default DownloadAppSection;