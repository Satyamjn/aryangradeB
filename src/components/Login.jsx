


import React, { useState, useRef, useEffect } from "react";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Login = () => {
    const { fetchCartCount } = useCart();

    const [showOtp, setShowOtp] = useState(false);
    const [dummyOtp, setDummyOtp] = useState("");
    const [enteredOtp, setEnteredOtp] = useState(["", "", "", "", "", ""]);
    const [mobileNumber, setMobileNumber] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [timer, setTimer] = useState(300); // 5 minutes in seconds
    const otpRefs = useRef([]);
const navigate = useNavigate();

    // Timer effect for OTP
    useEffect(() => {
        let interval;
        if (showOtp && timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [showOtp, timer]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    
const sendOtp = async () => {
  if (!mobileNumber || mobileNumber.length !== 10) {
    toast.error("Please enter a valid 10-digit mobile number");
    return;
  }

  try {
    setIsLoading(true);

    const res = await fetch(
      "http://157.66.191.24:3031/api/website/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobileNumber: mobileNumber,
        }),
      }
    );

    const data = await res.json();

    if (data.result) {
      toast.success(data.msg);

      setDummyOtp(data.data.otp); // 👈 DEV MODE me OTP dikhane ke liye
      setShowOtp(true);
      setTimer(300);
      setEnteredOtp(["", "", "", "", "", ""]);
    } else {
      toast.error(data.msg || "OTP sending failed");
    }
  } catch (error) {
    toast.error("Server error. Please try again");
  } finally {
    setIsLoading(false);
  }
};


    const handleOtpChange = (value, index) => {
        if (!/^[0-9]?$/.test(value)) return;

        const newOtp = [...enteredOtp];
        newOtp[index] = value;
        setEnteredOtp(newOtp);

        // Auto move to next box
        if (value && index < enteredOtp.length - 1) {
            otpRefs.current[index + 1].focus();
        }

        // Auto move to previous box on backspace
        if (!value && index > 0) {
            otpRefs.current[index - 1].focus();
        }
    };

const verifyOtp = async () => {
  const otpValue = enteredOtp.join("");

  if (otpValue.length !== 6) {
    toast.error("Please enter valid OTP");
    return;
  }

  try {
    setIsLoading(true);

    const res = await fetch(
      "http://157.66.191.24:3031/api/website/Verify_Otp",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobileNumber: mobileNumber,
          otp: otpValue,
        }),
      }
    );

    const data = await res.json();

    if (data.result) {
      toast.success("Login successful 🎉");

      // ✅ JWT TOKEN SAVE
      localStorage.setItem("token", data.token);
      localStorage.setItem("user_image", data.user_image);

      localStorage.setItem("user", JSON.stringify(data.data));
 fetchCartCount(); 
      setTimeout(() => {
        navigate("/");
      }, 1200);
    } else {
      toast.error(data.msg || "Invalid OTP");
    }
  } catch (error) {
    toast.error("OTP verification failed");
  } finally {
    setIsLoading(false);
  }
};
 
 

    // Handle key press for OTP inputs
    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace' && !enteredOtp[index] && index > 0) {
            otpRefs.current[index - 1].focus();
        }
    };

    return (
        <div
            className="d-flex align-items-center justify-content-center py-5"
            style={{
                background: "#f3f4f6",
                minHeight: "100vh",
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
            }}
        >
            <div
                className="bg-white rounded-4 shadow-xxl w-100 mx-3"
                style={{
                    maxWidth: "1000px",
                    height: "620px",   // 👈 yahan control
                    overflow: "hidden"
                }}
            >

                <div className="row g-0">

                    {/* LEFT IMAGE */}
                    <div className="col-lg-6 d-none d-lg-block position-relative">

                        <img
                            src="/assets/girl.png"
                            alt="Aryan Grade B"
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                objectFit: "cover"
                            }}
                        />

                        {/* Decorative Element */}
                        <div className="position-absolute bottom-0 start-0 w-100 p-4"
                            style={{
                                background: "linear-gradient(to top, rgba(234,179,8,0.1), transparent)",
                                zIndex: 2
                            }}>
                            <div className="text-center">
                                <span className="badge bg-warning text-dark px-3 py-2 rounded-pill">
                                    🎓 Premium Learning Platform
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT PANEL */}
                    <div className="col-lg-6 p-4 p-md-5 d-flex align-items-center">
                        <div className="w-100" style={{ maxWidth: "420px", margin: "0 auto" }}>

                            {/* ================= MOBILE UI ================= */}
                            {!showOtp && (
                                <>
                                    <div className="text-center mb-4">
                                        <div className="mb-4">
                                            <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-warning bg-opacity-10 p-3 mb-3"
                                                style={{
                                                    width: "70px",
                                                    height: "70px",
                                                    boxShadow: "0 8px 32px rgba(234,179,8,0.2)"
                                                }}>
                                                <span className="fs-2" style={{
                                                    background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                                                    WebkitBackgroundClip: "text",
                                                    WebkitTextFillColor: "transparent"
                                                }}>📚</span>
                                            </div>
                                            <h2 className="fw-bold mb-2" style={{
                                                fontSize: "2rem",
                                                color: "#1f2937",
                                                letterSpacing: "-0.5px"
                                            }}>
                                                Welcome to <span style={{ color: "rgb(234, 179, 8)" }}>Aryan Grade B</span>
                                            </h2>
                                            <p className="text-muted mb-4" style={{
                                                lineHeight: "1.6",
                                                fontSize: "0.95rem"
                                            }}>
                                                Learn smarter with expert guidance, structured courses, and a powerful learning dashboard built for your success.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-semibold small mb-2 d-flex align-items-center">
                                            <span className="d-inline-flex align-items-center justify-content-center bg-warning rounded-circle me-2"
                                                style={{
                                                    width: "8px",
                                                    height: "8px",
                                                    boxShadow: "0 0 8px rgba(234,179,8,0.5)"
                                                }}></span>
                                            Mobile Number <span className="text-danger ms-1">*</span>
                                        </label>

                                        <div className="d-flex align-items-center border rounded-3 mb-3 position-relative"
                                            style={{
                                                height: "56px",
                                                border: "2px solid #e5e7eb",
                                                transition: "all 0.3s ease",
                                                background: "#f9fafb"
                                            }}>
                                            <span className="px-3 text-dark fw-medium" style={{
                                                fontSize: "1rem",
                                                borderRight: "2px solid #e5e7eb",
                                                height: "100%",
                                                display: "flex",
                                                alignItems: "center",
                                                background: "white"
                                            }}>+91</span>
                                            <input
                                                type="text"
                                                className="form-control border-0 shadow-none bg-transparent"
                                                placeholder="Enter 10-digit mobile number"
                                                value={mobileNumber}
                                                onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                                style={{
                                                    fontSize: "1rem",
                                                    letterSpacing: "0.5px",
                                                    padding: "0 15px"
                                                }}
                                                onFocus={(e) => {
                                                    e.target.parentElement.style.borderColor = "rgb(234, 179, 8)";
                                                    e.target.parentElement.style.boxShadow = "0 0 0 4px rgba(234,179,8,0.1)";
                                                }}
                                                onBlur={(e) => {
                                                    e.target.parentElement.style.borderColor = "#e5e7eb";
                                                    e.target.parentElement.style.boxShadow = "none";
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <button
                                        className="btn w-100 mb-4 position-relative"
                                        style={{
                                            height: "56px",
                                            background: "rgb(234, 179, 8)",
                                            color: "white",
                                            fontWeight: 600,
                                            borderRadius: "14px",
                                            border: "none",
                                            fontSize: "1rem",
                                            letterSpacing: "0.5px",
                                            transition: "all 0.3s ease",
                                            overflow: "hidden",
                                            boxShadow: "0 4px 20px rgba(234,179,8,0.3)"
                                        }}
                                        onClick={sendOtp}
                                        disabled={isLoading}
                                        onMouseEnter={(e) => {
                                            e.target.style.transform = "translateY(-2px)";
                                            e.target.style.boxShadow = "0 6px 25px rgba(234,179,8,0.4)";
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.transform = "translateY(0)";
                                            e.target.style.boxShadow = "0 4px 20px rgba(234,179,8,0.3)";
                                        }}
                                    >
                                        {isLoading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                Sending OTP...
                                            </>
                                        ) : (
                                            <>
                                                Send OTP
                                                <span className="position-absolute top-0 end-0 h-100 bg-white bg-opacity-20"
                                                    style={{ width: "50px", transform: "skewX(-20deg)" }}></span>
                                            </>
                                        )}
                                    </button>

                                    <div className="text-center text-muted small mt-4 pt-3" style={{ borderTop: "1px solid #e5e7eb" }}>
                                        <p className="mb-0">By continuing, you agree to our
                                            <a href="#" className="text-warning fw-semibold text-decoration-none ms-1">Terms & Conditions</a>
                                        </p>
                                    </div>
                                </>
                            )}

                            {/* ================= OTP UI ================= */}
                            {showOtp && (
                                <>
                                    <div className="w-100">
                                        {/* ICON */}
                                        <div className="text-center mb-4">
                                            <div
                                                className="mx-auto mb-3 d-flex align-items-center justify-content-center"
                                                style={{
                                                    width: "80px",
                                                    height: "80px",
                                                    borderRadius: "50%",
                                                    background: "linear-gradient(135deg, rgba(234,179,8,0.1) 0%, rgba(217,119,6,0.1) 100%)",
                                                    fontSize: "32px",
                                                    boxShadow: "0 8px 32px rgba(234,179,8,0.15)",
                                                    border: "2px solid rgba(234,179,8,0.2)"
                                                }}
                                            >
                                                🔐
                                            </div>

                                            <h4 className="fw-bold mb-2" style={{
                                                fontSize: "1.75rem",
                                                color: "#1f2937"
                                            }}>
                                                Verify OTP
                                            </h4>
                                            <p className="text-muted text-center mb-3" style={{ lineHeight: "1.6" }}>
                                                Enter the 6-digit code sent to
                                                <br />
                                                <span className="fw-semibold text-dark d-inline-flex align-items-center mt-1">
                                                    +91 {mobileNumber}
                                                    <button
                                                        className="btn btn-sm ms-2"
                                                        onClick={() => setShowOtp(false)}
                                                        style={{
                                                            background: "rgba(234,179,8,0.1)",
                                                            color: "rgb(234, 179, 8)",
                                                            padding: "2px 8px",
                                                            fontSize: "0.75rem",
                                                            borderRadius: "6px",
                                                            border: "1px solid rgba(234,179,8,0.2)"
                                                        }}
                                                    >
                                                        Change
                                                    </button>
                                                </span>
                                            </p>

                                            {/* DUMMY OTP (DEV ONLY) */}
                                            <div className="alert alert-warning mb-4 border-0" role="alert"
                                                style={{
                                                    background: "rgba(234,179,8,0.1)",
                                                    borderLeft: "4px solid rgb(234, 179, 8)"
                                                }}>
                                                <div className="d-flex align-items-center">
                                                    <span className="badge bg-warning me-2">DEV MODE</span>
                                                    <small>Use OTP: <strong className="fs-6">{dummyOtp}</strong></small>
                                                </div>
                                            </div>

                                            {/* OTP INPUTS */}
                                            <div className="d-flex justify-content-center gap-2 mb-4">
                                                {enteredOtp.map((v, i) => (
                                                    <input
                                                        key={i}
                                                        ref={(el) => (otpRefs.current[i] = el)}
                                                        maxLength="1"
                                                        value={v}
                                                        onChange={(e) => handleOtpChange(e.target.value, i)}
                                                        onKeyDown={(e) => handleKeyDown(e, i)}
                                                        className="form-control text-center fw-bold otp-input"
                                                        style={{
                                                            width: "52px",
                                                            height: "64px",
                                                            fontSize: "24px",
                                                            borderRadius: "12px",
                                                            border: "2px solid #e5e7eb",
                                                            background: "#f9fafb",
                                                            color: "#1f2937",
                                                            transition: "all 0.3s ease"
                                                        }}
                                                        onFocus={(e) => {
                                                            e.target.style.borderColor = "rgb(234, 179, 8)";
                                                            e.target.style.background = "white";
                                                            e.target.style.boxShadow = "0 0 0 4px rgba(234,179,8,0.1)";
                                                            e.target.style.transform = "translateY(-2px)";
                                                        }}
                                                        onBlur={(e) => {
                                                            e.target.style.borderColor = "#e5e7eb";
                                                            e.target.style.background = "#f9fafb";
                                                            e.target.style.boxShadow = "none";
                                                            e.target.style.transform = "translateY(0)";
                                                        }}
                                                    />
                                                ))}
                                            </div>

                                            {/* TIMER & RESEND */}
                                            <div className="d-flex justify-content-between align-items-center mb-4 px-2">
                                                <button
                                                    className="btn btn-link text-decoration-none p-0 fw-medium d-flex align-items-center"
                                                    style={{ color: "#6b7280" }}
                                                    onClick={() => {
                                                        sendOtp();
                                                        setTimer(300);
                                                    }}
                                                    disabled={timer > 240}
                                                >
                                                    <span className="me-1">↻</span> Resend OTP
                                                </button>
                                                <div className="d-flex align-items-center">
                                                    <span className="text-muted small me-2">Expires in:</span>
                                                    <span className={`fw-bold ${timer < 60 ? 'text-danger' : 'text-success'}`}>
                                                        {formatTime(timer)}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* VERIFY BUTTON */}
                                            <button
                                                className="btn w-100 mb-3"
                                                style={{
                                                    height: "56px",
                                                    background: "rgb(234, 179, 8)",
                                                    color: "white",
                                                    fontWeight: 700,
                                                    borderRadius: "14px",
                                                    border: "none",
                                                    fontSize: "1rem",
                                                    boxShadow: "0 4px 20px rgba(234,179,8,0.3)",
                                                    transition: "all 0.3s ease",
                                                    letterSpacing: "0.5px"
                                                }}
                                                onClick={verifyOtp}
                                                onMouseEnter={(e) => {
                                                    e.target.style.transform = "translateY(-2px)";
                                                    e.target.style.boxShadow = "0 6px 25px rgba(234,179,8,0.4)";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.transform = "translateY(0)";
                                                    e.target.style.boxShadow = "0 4px 20px rgba(234,179,8,0.3)";
                                                }}
                                                disabled={enteredOtp.some(v => v === "")}
                                            >
                                                {enteredOtp.some(v => v === "") ? 'Enter 6-digit OTP' : 'Verify & Continue →'}
                                            </button>

                                            {/* BACK BUTTON */}
                                            <div className="text-center pt-3">
                                                <button
                                                    className="btn btn-link fw-medium p-0 text-decoration-none d-flex align-items-center justify-content-center mx-auto"
                                                    onClick={() => setShowOtp(false)}
                                                    style={{
                                                        color: "#6b7280",
                                                        transition: "color 0.3s ease"
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.target.style.color = "rgb(234, 179, 8)";
                                                        e.target.querySelector('svg').style.transform = "translateX(-2px)";
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.target.style.color = "#6b7280";
                                                        e.target.querySelector('svg').style.transform = "translateX(0)";
                                                    }}
                                                >
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="me-1" style={{ transition: "transform 0.3s ease" }}>
                                                        <path d="M10 4L6 8L10 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                    Back to login
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}

                        </div>
                    </div>

                </div>
            </div>


        </div>
    );
};

export default Login;