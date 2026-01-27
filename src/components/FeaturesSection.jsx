import React from "react";

const features = [
  {
    title: "LEARN ANYTIME ANYWHERE",
    desc: "Learn at your own pace through our easy to navigate Android & iOS App.",
    icon: FaLaptop,
    color: "#FF6B6B",
  },
  {
    title: "CUTTING EDGE CURRICULUM",
    desc: "Educate yourself with the top-notch study material designed by EXPERTS.",
    icon: FaUserTie,
    color: "#4ECDC4",
  },
  {
    title: "VIDEO LECTURES",
    desc: "Learn through high-quality & easy to understand video lectures.",
    icon: FaPlayCircle,
    color: "#FFD166",
  },
  {
    title: "TRUSTED CONTENT",
    desc: "Learn from comprehensive & interactive course content.",
    icon: FaShieldAlt,
    color: "#06D6A0",
  },
  {
    title: "ONLINE & OFFLINE ACCESS",
    desc: "Learn even when you are offline through our in-app video lectures.",
    icon: FaCloudDownloadAlt,
    color: "#118AB2",
  },
  {
    title: "AFFORDABLE PRICING",
    desc: "Learn from the best in the industry with flexible payment plans.",
    icon: FaMoneyBillWave,
    color: "#9D4EDD",
  },
];

import {
  FaLaptop,
  FaUserTie,
  FaPlayCircle,
  FaShieldAlt,
  FaCloudDownloadAlt,
  FaMoneyBillWave,
} from "react-icons/fa";

const FeaturesSection = () => {
  return (
    <div className="container py-2">
      <div className="text-center mb-5">
        <h2 className="display-7 fw-bold mb-3" style={{ color: "#222" }}>
          Why Choose Our Platform
        </h2>
        <p className="lead text-muted " style={{ maxWidth: "700px", margin: "0 auto "  }}>
          Discover the features that make learning effective, accessible, and enjoyable
        </p>
      </div>
      
      <div className="row g-4">
        {features.map((item, index) => (
          <div key={index} className="col-lg-4 col-md-6">
            <div
              className="h-100 position-relative"
              style={{
                backgroundColor: "#FFFFFF",
                padding: "40px 30px",
                minHeight: "280px",
                borderRadius: "20px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                border: "1px solid rgba(0,0,0,0.05)",
                transition: "all 0.3s ease",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
              }}
            >
              {/* Background Accent */}
              <div
                style={{
                  position: "absolute",
                  top: "0",
                  left: "0",
                  right: "0",
                  height: "5px",
                  backgroundColor: item.color,
                }}
              ></div>
              
              {/* Icon Container */}
              {/* Icon Container */}
<div
  className="d-flex align-items-center justify-content-center mb-4"
  style={{
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    backgroundColor: `${item.color}15`,
    color: item.color,
  }}
>
  <item.icon size={32} />
</div>
 

              {/* Content */}
              <h5
                style={{
                  fontWeight: "700",
                  letterSpacing: "1px",
                  marginBottom: "15px",
                  fontSize: "1.1rem",
                  color: "#222",
                }}
              >
                {item.title}
              </h5>

              <p
                style={{
                  fontSize: "15px",
                  lineHeight: "1.7",
                  marginBottom: "0",
                  color: "#555",
                }}
              >
                {item.desc}
              </p>
              
              {/* Hover Effect Line */}
              <div
                style={{
                  position: "absolute",
                  bottom: "0",
                  left: "30px",
                  right: "30px",
                  height: "3px",
                  backgroundColor: item.color,
                  transform: "scaleX(0)",
                  transition: "transform 0.3s ease",
                  transformOrigin: "left",
                }}
                className="feature-hover-line"
              ></div>
            </div>
          </div>
        ))}
      </div>
      
 
    </div>
  );
};

export default FeaturesSection;