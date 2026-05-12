import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [contactInfo, setContactInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  /* =========================
     GET CONTACT INFO
  ========================== */
useEffect(() => {
  const getContactInfo = async () => {
    try {
      const res = await axios.get(
        "http://157.66.191.24:3031/api/website/contactUs",
        {
          headers: {
            "Content-Type": "application/json",
          },
         
        }
      );

      if (res?.data?.data) {
        setContactInfo(res.data.data);
      }
    } catch (error) {
      console.error(error);
      
    }
  };

  getContactInfo();
}, []);
  

  /* =========================
     INPUT CHANGE
  ========================== */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* =========================
     SUBMIT SUPPORT TICKET
  ========================== */
const handleSubmit = async () => {
  if (!formData.name || !formData.email || !formData.phone || !formData.message) {
    toast.warning("Please fill all fields");
    return;
  }

  setLoading(true);

  try {
    const res = await axios.post(
      "http://157.66.191.24:3031/api/website/addSupport",
      formData,
      {
        headers: {
          "Content-Type": "application/json",
        },
       
      }
    );

    if (res.data?.success) {
      toast.success("Support ticket submitted successfully");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } else {
      toast.error("Something went wrong");
    }
  } catch (error) {
    console.error(error);
    toast.error("Server error, please try again");
  } finally {
    setLoading(false);
  }
};
    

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

            <div style={{ marginBottom: "18px" }}>
              <label>Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "18px" }}>
              <label>Email</label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "18px" }}>
              <label>Contact Number</label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                style={inputStyle}
              />
            </div>

            <div style={{ marginBottom: "25px" }}>
              <label>Message</label>
              <textarea
                rows="4"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your issue or inquiry..."
                style={{ ...inputStyle, resize: "none" }}
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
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
              {loading ? "SUBMITTING..." : "SUBMIT TICKET"}
            </button>
          </div>

          {/* RIGHT INFO */}
          <div className="col-md-6" style={{ padding: "45px" }}>
            <h3 style={{ fontWeight: "600" }}>Contact Information</h3>
            <p style={{ color: "#666", marginBottom: "30px" }}>
              Get in touch with us through any of these channels.
            </p>

            {contactInfo && (
              <>
                <InfoBox title="BRANDS AND COLLABORATIONS" value={contactInfo.brandEmail} />
                <InfoBox title="TECH SUPPORT" value={contactInfo.supportEmail} />
                <InfoBox title="GENERAL EMAIL" value={contactInfo.email} />
                <InfoBox title="PHONE" value={contactInfo.mobile_no} />
              </>
            )}

            {/* SOCIAL ICONS */}
            <div style={{ display: "flex", gap: "15px", marginTop: "35px" }}>
              {["fa-facebook-f", "fa-instagram", "fa-twitter", "fa-youtube"].map(
                (icon, i) => (
                  <div
                    key={i}
                    style={socialIcon}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.background = "#3b54e0")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.background = "#4f6bff")
                    }
                  >
                    <i className={`fa-brands ${icon}`} />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================
   STYLES (UNCHANGED)
========================= */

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

const socialIcon = {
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
