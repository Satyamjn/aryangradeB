import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";

const CartModal = ({ show, onClose }) => {
  const navigate = useNavigate();
  const { fetchCartCount } = useCart();

  const [cartData, setCartData] = useState(null);
  const [loading, setLoading] = useState(false);

  /* ================= FETCH CART ================= */
  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      setLoading(true);

      const res = await axios.post(
        "http://157.66.191.24:3031/api/website/getCart",
        {},
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data?.success) {
        setCartData(res.data.cart);
      }
    } catch (err) {
      toast.error("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  /* ================= REMOVE FROM CART ================= */
  const removeFromCart = async (courseId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await axios.post(
        "http://157.66.191.24:3031/api/website/removeFromCart",
        { courseId },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data?.success) {
        toast.success("Item removed from cart");
        setCartData(res.data.cart);
        fetchCartCount(); // 🔥 header sync
      } else {
        toast.error("Failed to remove item");
      }
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  /* ================= CLEAR CART ================= */
  const clearCart = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await axios.post(
        "http://157.66.191.24:3031/api/website/clearCart",
        {},
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data?.success) {
        toast.success("Cart cleared 🧹");
        setCartData(null);
        fetchCartCount(); // 🔥 header = 0
      } else {
        toast.error("Failed to clear cart");
      }
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  /* ================= EFFECT ================= */
  useEffect(() => {
    if (show) fetchCart();
  }, [show]);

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
        {/* ================= HEADER ================= */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 style={{ fontWeight: "600" }}>
            🛒 Cart ({cartData?.items?.length || 0} Items)
          </h5>
          <span
            style={{ cursor: "pointer", fontSize: "22px" }}
            onClick={onClose}
          >
            ×
          </span>
        </div>

        <hr />

        {/* ================= CART ITEMS ================= */}
        {loading ? (
          <div className="text-center py-4">Loading cart...</div>
        ) : cartData?.items?.length > 0 ? (
          cartData.items.map((item, index) => (
            <div
              key={index}
              className="d-flex align-items-start mb-3"
              style={{ gap: "12px" }}
            >
              <img
                src={item.thumbnail}
                alt=""
                width="90"
                height="70"
                style={{
                  borderRadius: "6px",
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />

              <div className="flex-grow-1">
                <div style={{ fontWeight: "600" }}>{item.title}</div>
                <div style={{ fontSize: "13px", color: "#6b7280" }}>
                  {item.duration}
                </div>
              </div>

              <div
                className="d-flex flex-column align-items-end"
                style={{ minWidth: "90px" }}
              >
                <div style={{ fontWeight: "600" }}>
                  ₹{item.price}
                </div>

                <div style={{ fontSize: "12px", color: "#6b7280" }}>
                  Qty: {item.quantity}
                </div>

                <button
                  className="btn btn-sm btn-outline-danger mt-2 d-flex align-items-center justify-content-center"
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    padding: 0,
                    fontSize: "18px",
                    lineHeight: "1",
                  }}
                  onClick={() => removeFromCart(item.courseId)}
                >
                  ×
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-4">Your cart is empty 🛒</div>
        )}

        <hr />

        {/* ================= FOOTER (ALIGNED, UI SAME) ================= */}
        <div className="d-flex justify-content-between align-items-center">
          <div />

          <div className="text-end">
            <div style={{ fontWeight: "600" }}>
              Total Amount{" "}
              <span style={{ color: "#4f46e5" }}>
                ₹
                {cartData?.subtotal
                  ? cartData.subtotal.toFixed(2)
                  : "0.00"}
              </span>
            </div>

            <div className="d-flex justify-content-end gap-2 mt-2">
              <button
                className="btn btn-outline-danger"
                style={{
                  borderRadius: "0",
                  padding: "6px 18px",
                }}
                onClick={clearCart}
              >
                Clear Cart
              </button>

              <button
                className="btn"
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
    </div>
  );
};

export default CartModal;
