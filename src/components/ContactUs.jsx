import React from "react";

const ContactUs = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #6b7be8, #7a5bbd)",
        padding: "60px 20px",
      }}
    >
      <div
        className="container"
        style={{
          background: "#fff",
          borderRadius: "18px",
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
          maxWidth: "1100px",
        }}
      >
        <div className="row g-0">
          {/* LEFT FORM */}
          <div
            className="col-md-6"
            style={{
              background: "linear-gradient(180deg, #6f79d8, #7a5bbd)",
              padding: "45px",
              color: "#fff",
            }}
          >
            <h3 style={{ fontWeight: "600" }}>Create a Support Ticket</h3>
            <p style={{ opacity: 0.9, marginBottom: "30px" }}>
              Fill out the form below and we'll get back to you as soon as possible.
            </p>

            {["Name", "Email", "Contact Number"].map((label, i) => (
              <div key={i} style={{ marginBottom: "18px" }}>
                <label style={{ fontSize: "14px" }}>{label}</label>
                <input
                  type="text"
                  placeholder={
                    label === "Email"
                      ? "your.email@example.com"
                      : label === "Name"
                      ? "Enter your full name"
                      : "Enter your phone number"
                  }
                  style={inputStyle}
                />
              </div>
            ))}

            <div style={{ marginBottom: "25px" }}>
              <label style={{ fontSize: "14px" }}>Message</label>
              <textarea
                rows="4"
                placeholder="Describe your issue or inquiry..."
                style={{ ...inputStyle, resize: "none" }}
              />
            </div>

            <button
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "10px",
                border: "none",
                background: "#fff",
                color: "#6b7be8",
                fontWeight: "600",
                letterSpacing: "1px",
              }}
            >
              SUBMIT TICKET
            </button>
          </div>

          {/* RIGHT INFO */}
          <div className="col-md-6" style={{ padding: "45px" }}>
            <h3 style={{ fontWeight: "600" }}>Contact Information</h3>
            <p style={{ color: "#666", marginBottom: "30px" }}>
              Get in touch with us through any of these channels.
            </p>

            <InfoBox title="BRANDS AND COLLABORATIONS" value="brands@xyz.com" />
            <InfoBox title="TECH SUPPORT" value="techsupport@xyz.com" />
            <InfoBox title="GENERAL EMAIL" value="support@xyz.com" />
            <InfoBox title="PHONE" value="+91 1234567890" />

            {/* SOCIAL ICONS */}
            <div
              style={{
                display: "flex",
                gap: "15px",
                marginTop: "35px",
              }}
            >
              {[
                "fa-facebook-f",
                "fa-instagram",
                "fa-twitter",
                "fa-youtube",
              ].map((icon, i) => (
                <div
                  key={i}
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "50%",
                    background: "#4f6bff",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px",
                    cursor: "pointer",
                    transition: "0.3s",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.background = "#3b54e0")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.background = "#4f6bff")
                  }
                >
                  <i className={`fa-brands ${icon}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: "10px",
  border: "1px solid rgba(255,255,255,0.4)",
  background: "rgba(255,255,255,0.2)",
  color: "#fff",
  outline: "none",
  marginTop: "6px",
};

const InfoBox = ({ title, value }) => (
  <div
    style={{
      background: "#f6f7ff",
      borderRadius: "12px",
      padding: "18px",
      marginBottom: "18px",
    }}
  >
    <div style={{ fontSize: "12px", color: "#6b7be8", fontWeight: "600" }}>
      {title}
    </div>
    <div style={{ marginTop: "6px", fontWeight: "500" }}>{value}</div>
  </div>
);

export default ContactUs;
