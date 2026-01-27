import React from "react";
import { FaGooglePlay, FaApple } from "react-icons/fa";

const DownloadAppSection = () => {
  return (
    <div className="container py-5">
      <div
        className="row align-items-center"
        style={{
          background: "#f9fafb",
          borderRadius: "20px",
          padding: "50px 40px",
          border: "1px solid #e5e7eb",
        }}
      >
        {/* LEFT CONTENT */}
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h2
            style={{
              fontWeight: "800",
              fontSize: "2rem",
              color: "#111827",
              marginBottom: "16px",
            }}
          >
            Download Our Mobile App
          </h2>

          <p
            style={{
              fontSize: "16px",
              lineHeight: "1.8",
              color: "#4b5563",
              maxWidth: "480px",
            }}
          >
            Learn anytime, anywhere with our mobile app. Access expert-designed
            courses, high-quality video lectures, and offline learning — all in
            one simple platform.
          </p>

          {/* BUTTONS */}
          <div className="d-flex gap-3 mt-4 flex-wrap">
            <a
              href="#"
              className="d-flex align-items-center gap-2"
              style={{
                backgroundColor: "#111827",
                color: "#fff",
                padding: "12px 22px",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              <FaGooglePlay size={20} />
              Google Play
            </a>

            <a
              href="#"
              className="d-flex align-items-center gap-2"
              style={{
                backgroundColor: "#ffffff",
                color: "#111827",
                padding: "12px 22px",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: "600",
                border: "1px solid #d1d5db",
              }}
            >
              <FaApple size={20} />
              App Store
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="col-lg-6 text-center">
          <img
            src="/assets/unnamed.webp"
            alt="App Preview"
            style={{
              maxWidth: "45%",   // 👈 image size reduced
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
