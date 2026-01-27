import React from "react";
import { useNavigate } from "react-router-dom";

const CartModal = ({ show, onClose }) => {
    const navigate=useNavigate()
  if (!show) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        zIndex: 1050,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          width: "700px",
          maxWidth: "95%",
          borderRadius: "6px",
          padding: "20px",
        }}
      >
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 style={{ fontWeight: "600" }}>
            🛒 Cart (1 Items)
          </h5>
          <span
            style={{ cursor: "pointer", fontSize: "22px" }}
            onClick={onClose}
          >
            ×
          </span>
        </div>

        <hr />

        {/* Item */}
        <div className="d-flex align-items-start">
          <img
            src="https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=300&q=80"
            alt=""
            width="90"
            style={{ borderRadius: "6px" }}
          />

          <div className="ms-3 flex-grow-1">
            <div style={{ fontWeight: "600" }}>
              Magic of Mutual Fund (For Android & iOS)
            </div>
            <div style={{ fontSize: "13px", color: "#6b7280" }}>
              MF 2.0 | Till 365 days
            </div>
          </div>

          <div className="text-end">
            <div style={{ fontWeight: "600" }}>₹13,999</div>
            <div style={{ fontSize: "12px", color: "#6b7280" }}>
              incl. 18% GST
            </div>
           <button
  className="btn btn-sm btn-outline-danger mt-2 d-flex align-items-center justify-content-center"
  style={{
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    padding: 0,
    lineHeight: 1,
    fontSize: "18px",
  }}
>
  ×

            </button>
          </div>
        </div>

        <hr />

        {/* Footer */}
        <div className="d-flex justify-content-between align-items-center">
          <div style={{ fontSize: "14px", color: "#6b7280" }}>
            Promo Codes can be applied after checkout
            <div style={{ color: "#4f46e5", cursor: "pointer" }}>
              Add More
            </div>
          </div>

          <div className="text-end">
            <div style={{ fontWeight: "600" }}>
              Total Amount{" "}
              <span style={{ color: "#4f46e5" }}>₹13,999.00</span>
            </div>

            <button
              className="btn mt-2"
              style={{
                background: "#4f46e5",
                color: "#fff",
                borderRadius: "0",
                padding: "6px 22px",
              }}
                onClick={() => {
    onClose();             
    navigate("/checkout"); 
  }}
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartModal;
