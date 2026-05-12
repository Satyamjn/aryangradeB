

import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import CartModal from "./CartModal";
import { UserContext } from "../context/UserContext";
import { useCart } from "../context/CartContext";

const Header = () => {
  const { adminImage } = useContext(UserContext);
const { cartCount } = useCart();
const { fetchCartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [open, setOpen] = useState(false);
  const [token, setToken] = useState(null);
  const [showCart, setShowCart] = useState(false);

  const dropdownRef = useRef(null);

  // Responsive breakpoint check
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 992); // Increased breakpoint for better responsiveness
    };

    const handleResize = () => {
      checkMobile();
      if (window.innerWidth > 992) {
        setMobileMenu(false);
      }
    };

    checkMobile(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* ===== TOKEN SYNC ===== */
  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, [location.pathname]);

  useEffect(() => {
    const syncToken = () => {
      setToken(localStorage.getItem("token"));
    };

    syncToken();
    window.addEventListener("storage", syncToken);
    return () => window.removeEventListener("storage", syncToken);
  }, []);

  /* ===== OUTSIDE CLICK ===== */
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  /* ===== LOGOUT ===== */
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
 fetchCartCount(); 
    navigate("/login");
  };

  return (
    <div
      style={{
        background: "#000",
        borderBottom: "1px solid #222",
        position: "sticky",
        top: 0,
        zIndex: 999,
        width: "100%",
      }}
    >
      <div
        className="container-fluid d-flex align-items-center"
        style={{
          height: "auto",
          minHeight: "64px",
          padding: "clamp(8px, 1.5vw, 10px) clamp(12px, 3vw, 40px)",

          flexWrap: "wrap",
        }}
      >
        {/* LOGO */}
        <div
          className="d-flex align-items-center"
          style={{
            flex: "0 0 auto",
            marginRight: "clamp(10px, 2vw, 16px)"
          }}
        >
          <Link to="/">
            <img
              src="assets/logos.png"
              alt="Logo"
              style={{
                height: "clamp(40px, 5vw, 56px)",
                width: "auto",
                maxWidth: "100%"
              }}
            />
          </Link>
        </div>

        {/* SEARCH (Desktop only) */}
        {!isMobile && (
          <div
            className="me-4"
            style={{
              flex: "1 1 auto",
              maxWidth: "min(100%, 400px)",
              minWidth: "200px"
            }}
          >
            <div
              className="d-flex align-items-center"
              style={{
                background: "#fff",
                borderRadius: "6px",
                height: "clamp(36px, 4vw, 42px)",
                padding: "0 clamp(8px, 1vw, 12px)",
              }}
            >
              <input
                placeholder="Search"
                style={{
                  border: "none",
                  outline: "none",
                  width: "100%",
                  fontSize: "clamp(13px, 1.5vw, 14px)",
                  background: "transparent",
                }}
              />
              <i className="fa-solid fa-magnifying-glass text-muted"></i>
            </div>
          </div>
        )}

        {/* LINKS (Desktop) */}
        {!isMobile && (
          <div
            className="d-flex align-items-center"
            style={{
              flex: "1 1 auto",
              justifyContent: "flex-end",
              gap: "clamp(16px, 2vw, 24px)",
              marginLeft: "auto",
              marginRight: "clamp(16px, 2vw, 24px)"
            }}
          >
            <Link to="/blog" style={navStyle}>Blog</Link>
            <Link to="/popularCourses" style={navStyle}>
              Popular Courses
            </Link>
            <Link to="/Membership" style={navStyle}>
              Membership
            </Link>
          </div>
        )}

        {/* Mobile Menu Overlay */}
        {isMobile && mobileMenu && (
          <div
            style={{
              position: "fixed",
              top: "64px",
              left: 0,
              width: "100%",
              height: "calc(100vh - 64px)",
              background: "#000",
              padding: "clamp(16px, 4vw, 24px)",
              overflowY: "auto",
              zIndex: 998,
            }}
          >
            {[
              { to: "/blog", label: "Blog" },
              { to: "/popularCourses", label: "Popular Courses" },
              { to: "/Membership", label: "Membership" },
              ...(token
                ? [
                  { to: "/profile", label: "Profile" },
                  { to: "/", label: "Logout", isLogout: true },
                ]
                : []),
            ].map((item) =>
              item.isLogout ? (
                <div
                  key="logout"
                  onClick={() => {
                    logout();
                    setMobileMenu(false);
                  }}
                  style={{
                    color: "#fff",
                    padding: "clamp(12px, 3vw, 16px) 0",
                    cursor: "pointer",
                    fontSize: "clamp(14px, 4vw, 16px)",
                    borderBottom: "1px solid #222",
                  }}
                >
                  Logout
                </div>
              ) : (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenu(false)}
                  style={{
                    display: "block",
                    color: "#fff",
                    padding: "clamp(12px, 3vw, 16px) 0",
                    textDecoration: "none",
                    fontSize: "clamp(14px, 4vw, 16px)",
                    borderBottom: "1px solid #222",
                  }}
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
        )}

        {/* RIGHT SECTION */}
        <div
          className="d-flex align-items-center"
          style={{
            gap: "clamp(12px, 2vw, 16px)",
            flex: "0 0 auto"
          }}
        >
          {/* CART */}
          <div
  style={{
    position: "relative",
    cursor: "pointer",
  }}
  onClick={() => setShowCart(true)}
>
  <i
    className="fa-solid fa-cart-shopping"
    style={{
      color: "#fff",
      fontSize: "clamp(16px, 2vw, 18px)",
    }}
  />

  {cartCount > 0 && (
    <span
      style={{
        position: "absolute",
        top: "-6px",
        right: "-8px",
        background: "#ef4444",
        color: "#fff",
        fontSize: "11px",
        fontWeight: "700",
        width: "18px",
        height: "18px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {cartCount}
    </span>
  )}
</div>


          <CartModal show={showCart} onClose={() => setShowCart(false)} />

          {/* AUTH */}
          {token ? (
            <div ref={dropdownRef} style={{ position: "relative" }}>
              <img
                src={
                  adminImage ||
                  "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt="profile"
                onClick={() => setOpen(!open)}
                style={{
                  width: "clamp(28px, 4vw, 36px)",
                  height: "clamp(28px, 4vw, 36px)",
                  borderRadius: "50%",
                  cursor: "pointer",
                  objectFit: "cover"
                }}
              />


              {open && (
                <div
                  style={{
                    position: "absolute",
                    top: "52px",
                    right: 0,
                    width: "min(90vw, 280px)",
                    background: "#ffffff",
                    borderRadius: "10px",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
                    overflow: "hidden",
                    zIndex: 1000,
                    animation: "fadeSlide 0.2s ease",
                  }}
                >
                  {/* 👤 USER INFO */}
                  <div
                    style={{
                      padding: "clamp(12px, 2vw, 16px)",
                      borderBottom: "1px solid #eee",
                      display: "flex",
                      alignItems: "center",
                      gap: "clamp(8px, 1.5vw, 12px)",
                    }}
                  >
                    <img
                      src={
                        adminImage ||
                        "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                      }
                      alt="user"
                      style={{
                        width: "clamp(32px, 5vw, 40px)",
                        height: "clamp(32px, 5vw, 40px)",
                        borderRadius: "50%",
                        objectFit: "cover"
                      }}
                    />

                    <div>
                      <div style={{
                        fontWeight: "600",
                        fontSize: "clamp(13px, 1.5vw, 15px)",
                        color: "#000"
                      }}>
                        Welcome 👋
                      </div>
                      <div style={{
                        fontSize: "clamp(11px, 1.2vw, 13px)",
                        color: "#000"
                      }}>
                        View your account
                      </div>
                    </div>
                  </div>

                  <Link
                    to="/profile"
                    style={{
                      color: "#000",
                      WebkitTextFillColor: "#000",
                      padding: "clamp(10px, 2vw, 14px) clamp(12px, 2vw, 16px)",
                      textDecoration: "none",
                      display: "block",
                      fontSize: "clamp(13px, 1.5vw, 15px)",
                      borderBottom: "1px solid #f0f0f0",
                      transition: "background-color 0.2s",
                    }}
                    onClick={() => setOpen(false)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#f5f5f5";
                      e.currentTarget.style.color = "#000";
                      e.currentTarget.style.WebkitTextFillColor = "#000";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "#000";
                      e.currentTarget.style.WebkitTextFillColor = "#000";
                    }}
                  >
                    👤 My Profile
                  </Link>

                  <div
                    onClick={logout}
                    style={{
                      color: "#000",
                      padding: "clamp(10px, 2vw, 14px) clamp(12px, 2vw, 16px)",
                      textDecoration: "none",
                      display: "block",
                      fontSize: "clamp(13px, 1.5vw, 15px)",
                      cursor: "pointer",
                      transition: "background-color 0.2s"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#f5f5f5"}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                  >
                    🚪 Log Out
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              style={{
                display: "inline-block",
                background: "#5b5de6",
                color: "#fff",
                padding: "clamp(10px, 2vw, 14px) clamp(24px, 6vw, 48px)",
                fontSize: "clamp(13px, 1.5vw, 15px)",
                fontWeight: "500",
                borderRadius: "2px",
                textDecoration: "none",
                lineHeight: "1",
                whiteSpace: "nowrap",
                minWidth: "fit-content"
              }}
            >
              Login
            </Link>
          )}

          {/* MOBILE HAMBURGER MENU */}
          {isMobile && (
            <div
              onClick={() => setMobileMenu(!mobileMenu)}
              style={{
                color: "#fff",
                fontSize: "clamp(22px, 4vw, 28px)",
                cursor: "pointer",
                marginLeft: "clamp(138px, 2vw, 12px)",
              }}
            >
              ☰
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ===== RESPONSIVE STYLES ===== */
const navStyle = {
  color: "#fff",
  fontSize: "clamp(13px, 1.5vw, 15px)",
  fontWeight: "500",
  textDecoration: "none",
  whiteSpace: "nowrap",
  transition: "opacity 0.2s",
};

export default Header;