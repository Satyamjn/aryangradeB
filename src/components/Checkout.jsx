import React, { useState } from "react";
import { 
  FaArrowLeft, 
  FaArrowRight, 
  FaCheckCircle, 
  FaCreditCard,
  FaRupeeSign,
  FaMapMarkerAlt,
  FaPhone,
  FaUser,
  FaInfoCircle,
  FaLock,
  FaPaypal,
  FaGoogle,
  FaApple,
  FaChevronRight
} from "react-icons/fa";

const Checkout = () => {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("");
 const inputHeight = "46px";
  const iconStyle = {
    backgroundColor: "#f9fafb",
    borderColor: "#d1d5db",
    height: inputHeight,
    minWidth: inputHeight,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const inputStyle = {
    height: inputHeight,
    borderColor: "#d1d5db",
    fontSize: "0.95rem",
  };
  const steps = [
    { id: 1, label: "Order Details", icon: <FaCheckCircle /> },
    { id: 2, label: "Billing Details", icon: <FaUser /> },
    { id: 3, label: "Make Payment", icon: <FaCreditCard /> }
  ];

  const paymentMethods = [
    { id: "card", name: "Credit/Debit Card", icon: <FaCreditCard />, color: "#4f46e5" },
    { id: "upi", name: "UPI", icon: <FaGoogle />, color: "#0d9488" },
    { id: "paypal", name: "PayPal", icon: <FaPaypal />, color: "#3b7bbf" },
    { id: "apple", name: "Apple Pay", icon: <FaApple />, color: "#000000" }
  ];

  return (
    <div className="container-fluid py-4" style={{ 
      background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
      minHeight: "100vh"
    }}>
      <div className="container">
        {/* Header */}
        <div className="text-center mb-4">
          <h2 className="fw-bold" style={{ 
            background: "linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontSize: "1rem",
            marginBottom: "0.5rem"
          }}>
            Secure Checkout
          </h2>
        
        </div>

        {/* ================= STEPPER ================= */}
        <div className="row justify-content-center mb-4">
          <div className="col-lg-10">
            <div className="card shadow-sm border-0" style={{ borderRadius: "18px" }}>
              <div className="card-body p-3">
                <div className="d-flex justify-content-between align-items-center position-relative">
                  {steps.map((stepItem, index) => (
                    <div key={stepItem.id} className="text-center position-relative w-100">
                      <div 
                        className={`d-flex align-items-center justify-content-center mx-auto ${step >= stepItem.id ? "active-step" : ""}`}
                        style={{
                          width: "46px",
                          height: "46px",
                          borderRadius: "50%",
                          backgroundColor: step >= stepItem.id ? "#4f46e5" : "#f1f5f9",
                          color: step >= stepItem.id ? "white" : "#9ca3af",
                          fontSize: "1.1rem",
                          fontWeight: "bold",
                          boxShadow: step >= stepItem.id ? "0 8px 16px rgba(79, 70, 229, 0.25)" : "none",
                          transition: "all 0.3s ease",
                          zIndex: 2,
                          position: "relative"
                        }}
                      >
                        {step > stepItem.id ? <FaCheckCircle /> : stepItem.icon}
                      </div>
                      
                      {index < steps.length - 1 && (
                        <div 
                          className="position-absolute top-50"
                          style={{
                            left: "calc(50% + 23px)",
                            right: "-50%",
                            height: "2px",
                            backgroundColor: step > stepItem.id ? "#4f46e5" : "#e5e7eb",
                            transform: "translateY(-50%)",
                            zIndex: 1
                          }}
                        />
                      )}

                      <div 
                        className="mt-2"
                        style={{
                          fontSize: "13px",
                          fontWeight: "600",
                          color: step >= stepItem.id ? "#4f46e5" : "#9ca3af"
                        }}
                      >
                        {stepItem.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= STEP 1 ================= */}
        {step === 1 && (
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card shadow-lg border-0" style={{ borderRadius: "18px" }}>
                <div className="card-body p-4">
                  <div className="d-flex align-items-center mb-3">
                    <FaCheckCircle className="me-2" style={{ color: "#4f46e5", fontSize: "1.2rem" }} />
                    <h5 className="fw-bold mb-0" style={{ color: "#1f2937", fontSize: "1.25rem" }}>
                      Order Summary
                    </h5>
                  </div>

                  <div className="table-responsive">
                    <table className="table mb-0">
                      <thead>
                        <tr>
                          <th style={{ color: "#6b7280", fontSize: "13px", fontWeight: "600", paddingBottom: "0.75rem" }}>
                            ITEM DETAILS
                          </th>
                          <th className="text-end" style={{ color: "#6b7280", fontSize: "13px", fontWeight: "600", paddingBottom: "0.75rem" }}>
                            PRICE
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td style={{ padding: "1rem 0", verticalAlign: "middle" }}>
                            <div className="d-flex align-items-center">
                              <div className="position-relative">
                                <img
                                  src="https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=300&q=80"
                                  alt="Course"
                                  style={{
                                    width: "90px",
                                    height: "72px",
                                    borderRadius: "10px",
                                    objectFit: "cover",
                                    boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
                                  }}
                                />
                                <div style={{
                                  position: "absolute",
                                  top: "-6px",
                                  right: "-6px",
                                  backgroundColor: "#4f46e5",
                                  color: "white",
                                  fontSize: "11px",
                                  padding: "2px 6px",
                                  borderRadius: "10px",
                                  fontWeight: "600"
                                }}>
                                  Popular
                                </div>
                              </div>
                              <div className="ms-3">
                                <h6 className="fw-bold mb-1" style={{ color: "#1f2937", fontSize: "1rem" }}>
                                  Magic of Mutual Fund
                                </h6>
                                <p className="text-muted mb-1" style={{ fontSize: "13px" }}>
                                  For Android & iOS | MF 2.0
                                </p>
                                <div style={{
                                  display: "inline-block",
                                  backgroundColor: "#dcfce7",
                                  color: "#166534",
                                  fontSize: "11px",
                                  padding: "2px 8px",
                                  borderRadius: "10px",
                                  fontWeight: "600"
                                }}>
                                  <FaCheckCircle className="me-1" style={{ fontSize: "10px" }} /> Access: 365 days
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="text-end align-middle" style={{ padding: "1rem 0" }}>
                            <div className="fw-bold" style={{ color: "#1f2937", fontSize: "1.25rem" }}>
                              <FaRupeeSign className="me-1" style={{ fontSize: "0.9rem" }} />
                              4,799.00
                            </div>
                            <div className="text-muted" style={{ fontSize: "12px" }}>
                              incl. 18% GST
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <hr className="my-3" style={{ opacity: 0.3 }} />

                  <div className="row">
                    <div className="col-md-6">
                      <div className="d-flex align-items-center p-3" style={{
                        backgroundColor: "#fef3c7",
                        borderRadius: "10px",
                        border: "1px solid #fbbf24"
                      }}>
                        <FaInfoCircle className="me-3" style={{ color: "#d97706", fontSize: "1.2rem" }} />
                        <div>
                          <div className="fw-bold" style={{ color: "#92400e", fontSize: "13px" }}>
                            Promo Code Available
                          </div>
                          <div style={{ color: "#78350f", fontSize: "12px" }}>
                            Apply promo code on payment page
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 text-md-end mt-3 mt-md-0">
                      <div className="p-3" style={{
                        backgroundColor: "#f8fafc",
                        borderRadius: "10px",
                        border: "1px solid #e2e8f0"
                      }}>
                        <div className="d-flex justify-content-between mb-1">
                          <span style={{ color: "#6b7280", fontSize: "13px" }}>Subtotal:</span>
                          <span className="fw-bold" style={{ fontSize: "14px" }}>₹4,799.00</span>
                        </div>
                        <div className="d-flex justify-content-between mb-1">
                          <span style={{ color: "#6b7280", fontSize: "13px" }}>GST (18%):</span>
                          <span style={{ fontSize: "13px" }}>₹863.82</span>
                        </div>
                        <hr className="my-2" style={{ opacity: 0.3 }} />
                        <div className="d-flex justify-content-between">
                          <span className="fw-bold" style={{ fontSize: "1rem" }}>Total:</span>
                          <span className="fw-bold" style={{ color: "#4f46e5", fontSize: "1.25rem" }}>
                            ₹5,662.82
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between mt-4">
                    <div></div>
                    <button
                      className="btn px-4 py-2"
                      style={{
                        background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                        color: "white",
                        borderRadius: "10px",
                        fontWeight: "600",
                        fontSize: "0.95rem",
                        boxShadow: "0 4px 12px rgba(79, 70, 229, 0.25)",
                        transition: "all 0.3s ease",
                        border: "none"
                      }}
                      onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
                      onMouseLeave={e => e.target.style.transform = "translateY(0)"}
                      onClick={() => setStep(2)}
                    >
                      Continue to Billing <FaArrowRight className="ms-2" style={{ fontSize: "0.9rem" }} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 2 ================= */}
        {step === 2 && (
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card shadow-lg border-0" style={{ borderRadius: "18px" }}>
                <div className="card-body p-4">
                  <div className="d-flex align-items-center mb-3">
                    <FaUser className="me-2" style={{ color: "#4f46e5", fontSize: "1.2rem" }} />
                    <h5 className="fw-bold mb-0" style={{ color: "#1f2937", fontSize: "1.25rem" }}>
                      Billing Information
                    </h5>
                  </div>

                  <div className="alert alert-info d-flex align-items-center mb-4" style={{ 
                    borderRadius: "10px",
                    border: "none",
                    backgroundColor: "#e0f2fe",
                    padding: "0.75rem 1rem",
                    fontSize: "13px"
                  }}>
                    <FaInfoCircle className="me-2" style={{ color: "#0369a1", fontSize: "1rem" }} />
                    <span style={{ color: "#075985" }}>
                      All <span className="fw-bold" style={{ color: "#ef4444" }}>*</span> marked fields are required
                    </span>
                  </div>

                 <div className="row">
      {/* Full Name */}
      <div className="col-md-6 mb-3">
        <label className="form-label fw-bold mb-1" style={{ fontSize: "14px", color: "#374151" }}>
          Full Name <span style={{ color: "#ef4444" }}>*</span>
        </label>
        <div className="input-group">
          <span className="input-group-text" style={iconStyle}>
            <FaUser style={{ color: "#9ca3af", fontSize: "0.9rem" }} />
          </span>
          <input
            type="text"
            className="form-control"
            defaultValue="Satyam Jain"
            style={{ ...inputStyle, borderRadius: "0 8px 8px 0" }}
          />
        </div>
      </div>

      {/* Mobile */}
      <div className="col-md-6 mb-3">
        <label className="form-label fw-bold mb-1" style={{ fontSize: "14px", color: "#374151" }}>
          Mobile Number <span style={{ color: "#ef4444" }}>*</span>
        </label>
        <div className="input-group">
          <span className="input-group-text" style={iconStyle}>
            <FaPhone style={{ color: "#9ca3af", fontSize: "0.9rem" }} />
          </span>
          <input
            type="tel"
            className="form-control"
            disabled
            defaultValue="+919393939393"
            style={{
              ...inputStyle,
              backgroundColor: "#f9fafb",
              borderRadius: "0 8px 8px 0",
            }}
          />
        </div>
      </div>

      {/* Address */}
      <div className="col-md-12 mb-3">
        <label className="form-label fw-bold mb-1" style={{ fontSize: "14px", color: "#374151" }}>
          Delivery Address
        </label>
        <div className="input-group">
          <span className="input-group-text" style={iconStyle}>
            <FaMapMarkerAlt style={{ color: "#9ca3af", fontSize: "0.9rem" }} />
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="Enter your complete address"
            style={{ ...inputStyle, borderRadius: "0 8px 8px 0" }}
          />
        </div>
        <div className="form-text mt-1" style={{ fontSize: "12px" }}>
          We'll use this address for course material delivery if applicable
        </div>
      </div>

      {/* City */}
      <div className="col-md-6 mb-3">
        <label className="form-label fw-bold mb-1" style={{ fontSize: "14px", color: "#374151" }}>
          City <span style={{ color: "#ef4444" }}>*</span>
        </label>
        <select className="form-select" style={{ ...inputStyle, borderRadius: "8px" }}>
          <option>Select your city</option>
          <option>Delhi</option>
          <option>Mumbai</option>
          <option>Bangalore</option>
          <option>Chennai</option>
          <option>Hyderabad</option>
        </select>
      </div>

      {/* State */}
      <div className="col-md-6 mb-3">
        <label className="form-label fw-bold mb-1" style={{ fontSize: "14px", color: "#374151" }}>
          State <span style={{ color: "#ef4444" }}>*</span>
        </label>
        <select className="form-select" style={{ ...inputStyle, borderRadius: "8px" }}>
          <option>Select your state</option>
          <option>Delhi</option>
          <option>Maharashtra</option>
          <option>Karnataka</option>
          <option>Tamil Nadu</option>
          <option>Telangana</option>
        </select>
      </div>

      {/* Pincode */}
      <div className="col-md-6 mb-3">
        <label className="form-label fw-bold mb-1" style={{ fontSize: "14px", color: "#374151" }}>
          Pincode <span style={{ color: "#ef4444" }}>*</span>
        </label>
        <input
          type="text"
          className="form-control"
          placeholder="Enter 6-digit pincode"
          style={{ ...inputStyle, borderRadius: "8px" }}
        />
      </div>

      {/* Email */}
      <div className="col-md-6 mb-3">
        <label className="form-label fw-bold mb-1" style={{ fontSize: "14px", color: "#374151" }}>
          Email Address <span style={{ color: "#ef4444" }}>*</span>
        </label>
        <input
          type="email"
          className="form-control"
          placeholder="your.email@example.com"
          style={{ ...inputStyle, borderRadius: "8px" }}
        />
      </div>
    </div>
  

                  <div className="d-flex justify-content-between mt-4">
                    <button
                      className="btn px-3 py-2"
                      style={{
                        background: "transparent",
                        color: "#4f46e5",
                        border: "2px solid #4f46e5",
                        borderRadius: "10px",
                        fontWeight: "600",
                        fontSize: "0.95rem"
                      }}
                      onClick={() => setStep(1)}
                    >
                      <FaArrowLeft className="me-2" style={{ fontSize: "0.9rem" }} />
                      Back to Order
                    </button>
                    
                    <button
                      className="btn px-4 py-2"
                      style={{
                        background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                        color: "white",
                        borderRadius: "10px",
                        fontWeight: "600",
                        fontSize: "0.95rem",
                        boxShadow: "0 4px 12px rgba(79, 70, 229, 0.25)",
                        border: "none"
                      }}
                      onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
                      onMouseLeave={e => e.target.style.transform = "translateY(0)"}
                      onClick={() => setStep(3)}
                    >
                      Continue to Payment <FaArrowRight className="ms-2" style={{ fontSize: "0.9rem" }} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 3 ================= */}
        {step === 3 && (
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card shadow-lg border-0" style={{ borderRadius: "18px" }}>
                <div className="card-body p-4">
                  <div className="d-flex align-items-center mb-3">
                    <FaLock className="me-2" style={{ color: "#4f46e5", fontSize: "1.2rem" }} />
                    <h5 className="fw-bold mb-0" style={{ color: "#1f2937", fontSize: "1.25rem" }}>
                      Secure Payment Gateway
                    </h5>
                  </div>

                  <div className="alert alert-success d-flex align-items-center mb-4" style={{ 
                    borderRadius: "10px",
                    border: "none",
                    backgroundColor: "#dcfce7",
                    padding: "0.75rem 1rem",
                    fontSize: "13px"
                  }}>
                    <FaCheckCircle className="me-2" style={{ color: "#166534", fontSize: "1rem" }} />
                    <div>
                      <div className="fw-bold" style={{ color: "#166534", fontSize: "14px" }}>
                        Your order is almost complete!
                      </div>
                      <div style={{ color: "#166534" }}>
                        Choose a payment method to complete your purchase
                      </div>
                    </div>
                  </div>

                  <div className="row mb-4">
                    <div className="col-md-8">
                      <h6 className="fw-bold mb-3" style={{ color: "#374151", fontSize: "1rem" }}>
                        Select Payment Method
                      </h6>
                      
                      {paymentMethods.map(method => (
                        <div
                          key={method.id}
                          className={`card mb-3 cursor-pointer ${paymentMethod === method.id ? "border-primary" : ""}`}
                          style={{
                            borderRadius: "10px",
                            border: paymentMethod === method.id ? "2px solid #4f46e5" : "1px solid #e5e7eb",
                            transition: "all 0.3s ease",
                            backgroundColor: paymentMethod === method.id ? "#f5f3ff" : "white"
                          }}
                          onClick={() => setPaymentMethod(method.id)}
                        >
                          <div className="card-body py-3">
                            <div className="d-flex align-items-center">
                              <div 
                                className="d-flex align-items-center justify-content-center me-3"
                                style={{
                                  width: "44px",
                                  height: "44px",
                                  borderRadius: "8px",
                                  backgroundColor: method.color,
                                  color: "white",
                                  fontSize: "1.1rem"
                                }}
                              >
                                {method.icon}
                              </div>
                              <div className="flex-grow-1">
                                <div className="fw-bold" style={{ color: "#1f2937", fontSize: "0.95rem" }}>
                                  {method.name}
                                </div>
                                <div className="text-muted" style={{ fontSize: "12px" }}>
                                  {method.id === "card" && "Pay with Visa, MasterCard, or RuPay"}
                                  {method.id === "upi" && "Instant payment using UPI apps"}
                                  {method.id === "paypal" && "Pay with your PayPal account"}
                                  {method.id === "apple" && "Pay with Apple Pay"}
                                </div>
                              </div>
                              {paymentMethod === method.id && (
                                <FaCheckCircle style={{ color: "#4f46e5", fontSize: "1.1rem" }} />
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="col-md-4">
                      <div className="card border-0" style={{
                        background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
                        borderRadius: "10px",
                        border: "1px solid #e2e8f0"
                      }}>
                        <div className="card-body p-3">
                          <h6 className="fw-bold mb-3" style={{ color: "#374151", fontSize: "1rem" }}>
                            Order Summary
                          </h6>
                          <div className="d-flex justify-content-between mb-1">
                            <span style={{ color: "#6b7280", fontSize: "13px" }}>Course Fee:</span>
                            <span className="fw-bold" style={{ fontSize: "14px" }}>₹4,799.00</span>
                          </div>
                          <div className="d-flex justify-content-between mb-1">
                            <span style={{ color: "#6b7280", fontSize: "13px" }}>GST (18%):</span>
                            <span style={{ fontSize: "13px" }}>₹863.82</span>
                          </div>
                          <div className="d-flex justify-content-between mb-2">
                            <span style={{ color: "#6b7280", fontSize: "13px" }}>Platform Fee:</span>
                            <span style={{ fontSize: "13px" }}>₹0.00</span>
                          </div>
                          <hr className="my-2" style={{ opacity: 0.3 }} />
                          <div className="d-flex justify-content-between mb-3">
                            <span className="fw-bold" style={{ fontSize: "0.95rem" }}>Total Amount:</span>
                            <span className="fw-bold" style={{ color: "#4f46e5", fontSize: "1.25rem" }}>
                              ₹5,662.82
                            </span>
                          </div>
                          
                        <div className="input-group mb-3">
  <input
    type="text"
    className="form-control"
    placeholder="Enter promo code"
    style={{
      borderColor: "#d1d5db",
      borderRadius: "6px 0 0 6px",
      fontSize: "0.9rem",
      height: "38px",        // 👈 same height
    }}
  />
  <button
    className="btn d-flex align-items-center"
    style={{
      backgroundColor: "#4f46e5",
      color: "white",
      borderRadius: "0 6px 6px 0",
      fontWeight: "600",
      fontSize: "0.9rem",
      height: "38px",        // 👈 same height
      padding: "0 16px",     // 👈 horizontal padding only
    }}
  >
    Apply
  </button>
</div>

                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Credit Card Form Example */}
                  {paymentMethod === "card" && (
                    <div className="card mb-4 border-0" style={{
                      background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                      borderRadius: "14px",
                      color: "white"
                    }}>
                      <div className="card-body p-3">
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <div>
                            <h6 className="fw-bold mb-1" style={{ fontSize: "0.9rem" }}>CREDIT CARD</h6>
                            <div style={{ opacity: 0.8, fontSize: "12px" }}>
                              Enter your card details
                            </div>
                          </div>
                          <FaCreditCard style={{ fontSize: "1.8rem" }} />
                        </div>
                        
                        <div className="mb-3">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Card Number"
                            style={{
                              backgroundColor: "rgba(255,255,255,0.1)",
                              border: "none",
                              color: "white",
                              height: "46px",
                              borderRadius: "6px",
                              paddingLeft: "1rem",
                              fontSize: "0.95rem"
                            }}
                          />
                        </div>
                        
                        <div className="row">
                          <div className="col-md-6 mb-3">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="MM/YY"
                              style={{
                                backgroundColor: "rgba(255,255,255,0.1)",
                                border: "none",
                                color: "white",
                                height: "46px",
                                borderRadius: "6px",
                                paddingLeft: "1rem",
                                fontSize: "0.95rem"
                              }}
                            />
                          </div>
                          <div className="col-md-6 mb-3">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="CVV"
                              style={{
                                backgroundColor: "rgba(255,255,255,0.1)",
                                border: "none",
                                color: "white",
                                height: "46px",
                                borderRadius: "6px",
                                paddingLeft: "1rem",
                                fontSize: "0.95rem"
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="d-flex justify-content-between mt-3">
                    <button
                      className="btn px-3 py-2"
                      style={{
                        background: "transparent",
                        color: "#4f46e5",
                        border: "2px solid #4f46e5",
                        borderRadius: "10px",
                        fontWeight: "600",
                        fontSize: "0.95rem"
                      }}
                      onClick={() => setStep(2)}
                    >
                      <FaArrowLeft className="me-2" style={{ fontSize: "0.9rem" }} />
                      Back to Billing
                    </button>
                    
                    <button
                      className="btn px-4 py-2"
                      style={{
                        background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                        color: "white",
                        borderRadius: "10px",
                        fontWeight: "600",
                        fontSize: "0.95rem",
                        boxShadow: "0 4px 12px rgba(16, 185, 129, 0.25)",
                        padding: "0.75rem 2rem",
                        border: "none"
                      }}
                      onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
                      onMouseLeave={e => e.target.style.transform = "translateY(0)"}
                      disabled={!paymentMethod}
                    >
                      <FaLock className="me-2" style={{ fontSize: "0.9rem" }} />
                      Pay ₹5,662.82
                      <FaChevronRight className="ms-2" style={{ fontSize: "0.9rem" }} />
                    </button>
                  </div>

                  <div className="text-center mt-3">
                    <div className="d-flex justify-content-center align-items-center text-muted" style={{ fontSize: "12px" }}>
                      <FaLock className="me-2" style={{ fontSize: "0.8rem" }} />
                      Your payment is secured with 256-bit SSL encryption
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Security Footer */}
      
      </div>

      <style jsx>{`
        .cursor-pointer { cursor: pointer; }
        .active-step { transform: scale(1.05); }
        
        @media (max-width: 768px) {
          .stepper-line { display: none; }
          .btn { padding: 0.5rem 1rem !important; }
          .card-body { padding: 1.25rem !important; }
          h5 { font-size: 1.1rem !important; }
        }
        
        .form-control:focus, .form-select:focus {
          border-color: #4f46e5;
          box-shadow: 0 0 0 0.2rem rgba(79, 70, 229, 0.15);
        }
        
        .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(79, 70, 229, 0.3);
        }
        
        .card:hover {
          box-shadow: 0 6px 20px rgba(0,0,0,0.08);
        }
        
        input::placeholder {
          font-size: 0.9rem;
        }
        
        .form-select {
          font-size: 0.95rem;
        }
      `}</style>
    </div>
  );
};

export default Checkout;