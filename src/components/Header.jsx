// import React, { useEffect, useRef, useState } from 'react'
// import { Link, useLocation, useNavigate } from 'react-router-dom'
// import CartModal from './CartModal';

// const Header = () => {
//   const navigate = useNavigate();

// const location = useLocation();
//   const [showCart, setShowCart] = useState(false);

//   const dropdownRef = useRef(null);

//   const [token, setToken] = useState(null);
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//   setToken(localStorage.getItem("token"));
// }, [location.pathname]);

//   // 🔸 Token get from localStorage
// useEffect(() => {
//   const syncToken = () => {
//     setToken(localStorage.getItem("token"));
//   };

//   // initial load
//   syncToken();

//   // jab localStorage change ho
//   window.addEventListener("storage", syncToken);

//   return () => window.removeEventListener("storage", syncToken);
// }, []);


// useEffect(() => {
//   const handleClickOutside = (e) => {
//     if (
//       dropdownRef.current &&
//       !dropdownRef.current.contains(e.target)
//     ) {
//       setOpen(false);
//     }
//   };

//   document.addEventListener("click", handleClickOutside);

//   return () => {
//     document.removeEventListener("click", handleClickOutside);
//   };
// }, []);


//   const logout = () => {
//     localStorage.removeItem("token");
//     setToken(null);
//     navigate("/login");
//   };

//   return (
//     <div className="header spectre fixed" style={{
//       backgroundColor: "#000000",
//       height: "60px"
//     }}>
//       <header className="navbar container" style={{
//         minHeight: "40px",
//         height: "40px"
//       }}>
//         <div id="navbar-section-btn">
//           <a
//             href="javascript:void(0);"
//             amplitude-event="navbar_link_tapped_user_landing_page"
//             amplitude-payload='{"custom_domain": "www.xyz.com","button":"cart"}'
//             className="nav-link badge cartBtn mr-2"
//             data-badge={0}
//           >
//             <i className="material-icons">shopping_cart</i>
//           </a>
//           <a
//             className="btn btn-link btn-action ml-2"
//             id="header-collapse-btn"
//             href="javascript:void(0);"
//           >
//             <i className="icon-menu material-icons">menu</i>
//           </a>
//         </div>
//         <section className="navbar-section" style={{ minHeight: "40px" }}>
//           <Link
//             to="/"
//             amplitude-event="navbar_link_tapped_user_landing_page"
//             amplitude-payload='{"custom_domain":"www.xyz.com","button":"profile_logo"}'
//           >
//             <img
//               alt="logo"
//               src="assets/logos.png"
//               style={{ height: "50px" }}
//             />
//           </Link>
//         </section>
//         <section className="navbar-section hide-md">
//           <form
//             className="input-group p-0 relative"

//             style={{ width: "100%", background: "transparent" }}
//           >
//             <div className="input-group" style={{ width: "100%" }}>
//               <input
//                 type="text"
//                 name="query"
//                 defaultValue=""
//                 className="form-input input-lg searchTxtBox"
//                 placeholder="Search"
//                 style={{ height: "35px" }}
//               />
//               <button type="submit" className="btn btn-link">
//                 <i className="fa-regular fa-magnifying-glass" />
//               </button>
//             </div>
//           </form>
//         </section>
//         <section className="navbar-section menu-links" style={{ background: "black" }}>
//           <Link
//             to="/blog"
//             className="nav-link"
//             data-id="blog"
//             style={{ padding: "8px 12px" }}
//           >
//             Blog
//           </Link>

//           <Link
//             to="/popularCourses"
//             className="nav-link"
//             data-id="c4rur26wi"
//             style={{ padding: "8px 12px" }}
//           >
//             Popular Courses
//           </Link>

//           <Link
//             to="/Stockmarketcourses"
//             className="nav-link"
//             data-id="c4rur26wi"
//             style={{ padding: "8px 12px" }}
//           >
//             Stock Market Courses
//           </Link>

//           <Link
//             to="/Membership"
//             className="nav-link"
//             data-id="c4rur26wi"
//             style={{ padding: "8px 12px" }}
//           >
//             Membership
//           </Link>

//           <Link
//             to="/hindicources"
//             className="nav-link"
//             data-id="c4rur26wi"
//             style={{ padding: "8px 12px" }} // सिर्फ यही बदलाव करें
//           >
//             हिंदी कोर्सेस
//           </Link>

//           <>
//       {/* CART ICON */}
//       <Link
//         to="#"
//         className="nav-link badge cartBtn hide-md"
//         data-badge={1}
//         onClick={(e) => {
//           e.preventDefault(); // page reload stop
//           setShowCart(true);
//         }}
//         style={{ cursor: "pointer" }}
//       >
//         <i className="fa-regular fa-cart-shopping" />
//       </Link>

//       {/* CART MODAL */}
//       <CartModal
//         show={showCart}
//         onClose={() => setShowCart(false)}
//       />
//     </>

//           {/* 🔐 AUTH SECTION */}
//       {token ? (
//   <div ref={dropdownRef} style={{ position: "relative", marginLeft: "12px" }}>
//     {/* PROFILE ICON */}
//     <div
//       onClick={() => setOpen(!open)}
//       style={{
//         display: "flex",
//         alignItems: "center",
//         cursor: "pointer",
//         color: "#fff",
//         gap: "6px",
//       }}
//     >
//       <img
//      src="https://i.pravatar.cc/150?img=12" 
//         alt="profile"
//         style={{
//           width: "32px",
//           height: "32px",
//           borderRadius: "50%",
//         }}
//       />
//       <i className="material-icons">arrow_drop_down</i>
//     </div>

//     {/* 🔽 DROPDOWN */}
//     {open && (
//       <div
//         style={{
//           position: "absolute",
//           top: "52px",
//           right: 0,
//           width: "220px",
//           background: "#ffffff",
//           borderRadius: "10px",
//           boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
//           overflow: "hidden",
//           zIndex: 1000,
//           animation: "fadeSlide 0.2s ease",
//         }}
//       >
//         {/* 👤 USER INFO */}
//         <div
//           style={{
//             padding: "14px",
//             borderBottom: "1px solid #eee",
//             display: "flex",
//             alignItems: "center",
//             gap: "10px",
//           }}
//         >
//           <img
//             src="https://i.pravatar.cc/150?img=12" 
//             alt="user"
//             style={{ width: "38px", height: "38px", borderRadius: "50%" }}
//           />
//           <div>
//             <div style={{ fontWeight: "600", fontSize: "14px", color: "#000" }}>
//               Welcome 👋
//             </div>
//             <div style={{ fontSize: "12px", color: "#000" }}>
//               View your account
//             </div>
//           </div>
//         </div>

//         {/* 🔗 LINKS - INLINE STYLE LAGA DIYA */}
//        {/* <Link
//   to="/purchases"
//   style={{
//     color: "#000",
//     WebkitTextFillColor: "#000",
//     padding: "12px 16px",
//     textDecoration: "none",
//     display: "block",
//     fontSize: "14px",
//     borderBottom: "1px solid #f0f0f0",
//     transition: "background-color 0.2s",
//   }}
//   onMouseEnter={(e) => {
//     e.currentTarget.style.backgroundColor = "#f5f5f5";
//     e.currentTarget.style.color = "#000";
//     e.currentTarget.style.WebkitTextFillColor = "#000";
//   }}
//   onMouseLeave={(e) => {
//     e.currentTarget.style.backgroundColor = "transparent";
//     e.currentTarget.style.color = "#000";
//     e.currentTarget.style.WebkitTextFillColor = "#000";
//   }}
// >
//   🛒 My Purchases
// </Link> */}


//     <Link 
//   to="/profile"
//   style={{
//     color: "#000",
//     WebkitTextFillColor: "#000",
//     padding: "12px 16px",
//     textDecoration: "none",
//     display: "block",
//     fontSize: "14px",
//     borderBottom: "1px solid #f0f0f0",
//     transition: "background-color 0.2s",
//   }}
//    onClick={() => setOpen(false)}
//   onMouseEnter={(e) => {
//     e.currentTarget.style.backgroundColor = "#f5f5f5";
//     e.currentTarget.style.color = "#000";
//     e.currentTarget.style.WebkitTextFillColor = "#000";
//   }}
//   onMouseLeave={(e) => {
//     e.currentTarget.style.backgroundColor = "transparent";
//     e.currentTarget.style.color = "#000";
//     e.currentTarget.style.WebkitTextFillColor = "#000";
//   }}
// >
//   👤 My Profile
// </Link>


//         <div
//           onClick={logout}
//           style={{
//             color: "#000",
//             padding: "12px 16px",
//             textDecoration: "none",
//             display: "block",
//             fontSize: "14px",
//             cursor: "pointer",
//             transition: "background-color 0.2s"
//           }}
//           onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#f5f5f5"}
//           onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
//         >
//           🚪 Log Out
//         </div>
//       </div>
//     )}
//   </div>
// ) : (
//   <Link
//     to="/login"
//     className="btn btn-primary loginBtn"
//     style={{ 
//       padding: "12px 20px",
//       color: "#fff"  // Yeh white hi rahega
//     }}
//   >
//     Login
//   </Link>
// )}

//         </section>
//       </header>
//     </div>
//   )
// }

// export default Header








// ===

import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import CartModal from "./CartModal";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const [open, setOpen] = useState(false);
  const [token, setToken] = useState(null);
  const [showCart, setShowCart] = useState(false);

  const dropdownRef = useRef(null);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setMobileMenu(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* ===== TOKEN SYNC (same as old header) ===== */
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
      }}
    >

      <div
        className="container-fluid d-flex align-items-center"
        style={{
          height: "64px",
paddingLeft: isMobile ? "16px" : "80px",
          paddingRight: "24px",
        }}
      >
        {/* LOGO */}
        <div className="d-flex align-items-center me-4">
          <Link to="/">
            <img src="assets/logos.png" alt="Logo" style={{ height: "56px" }} />
          </Link>
        </div>

        {/* SEARCH */}
     {/* SEARCH (Desktop only) */}
{!isMobile && (
  <div className="me-4" style={{ width: "320px" }}>
    <div
      className="d-flex align-items-center"
      style={{
        background: "#fff",
        borderRadius: "6px",
        height: "38px",
        padding: "0 12px",
      }}
    >
      <input
        placeholder="Search"
        style={{
          border: "none",
          outline: "none",
          width: "100%",
          fontSize: "14px",
        }}
      />
      <i className="fa-solid fa-magnifying-glass text-muted"></i>
    </div>
  </div>
)}
 

        {/* LINKS (UI SAME) */}
        {/* LINKS (UI SAME) */}
        {!isMobile && (
          <div
            className="d-flex align-items-center gap-4"
            style={{ marginLeft: "460px" }}
          >
            <Link to="/blog" style={navStyle}>Blog</Link>
            <Link to="/popularCourses" style={navStyle}>
              Popular Courses
            </Link>
            {/* <Link to="/Stockmarketcourses" style={navStyle}>
              Stock Market Courses
            </Link> */}

            <Link to="/Membership" style={navStyle}>
              Membership
            </Link>

            {/* <Link to="/hindicources" style={navStyle}>
              हिंदी कोर्सेस
            </Link> */}


          </div>
        )}
  {isMobile && mobileMenu && (
  <div
    style={{
      position: "absolute",
      top: "64px",
      left: 0,
      width: "100%",
      background: "#000",
      padding: "16px 20px",
      borderTop: "1px solid #222",
      zIndex: 998,
    }}
  >
    {[
      { to: "/blog", label: "Blog" },
      { to: "/popularCourses", label: "Popular Courses" },
      // { to: "/Stockmarketcourses", label: "Stock Market Courses" },
      { to: "/Membership", label: "Membership" },
      // { to: "/hindicources", label: "हिंदी कोर्सेस" },

      // 👇 auth based items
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
            padding: "12px 0",
            cursor: "pointer",
            fontSize: "15px",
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
            padding: "12px 0",
            textDecoration: "none",
            fontSize: "15px",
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
        <div className="ms-auto d-flex align-items-center gap-3">
         
          {/* CART */}
          <i
            className="fa-solid fa-cart-shopping"
            style={{
              color: "#fff",
              fontSize: "18px",
              cursor: "pointer",
            }}
            onClick={() => setShowCart(true)}
          />

          <CartModal show={showCart} onClose={() => setShowCart(false)} />

          {/* AUTH */}
          {token ? (
            <div ref={dropdownRef} style={{ position: "relative" }}>
              <img
                src="https://i.pravatar.cc/100?img=12"
                alt="profile"
                onClick={() => setOpen(!open)}
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  cursor: "pointer",
                }}
              />

              {open && (
                <div
                  style={{
                    position: "absolute",
                    top: "52px",
                    right: 0,
                    width: "220px",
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
                      padding: "14px",
                      borderBottom: "1px solid #eee",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <img
                      src="https://i.pravatar.cc/150?img=12"
                      alt="user"
                      style={{ width: "38px", height: "38px", borderRadius: "50%" }}
                    />
                    <div>
                      <div style={{ fontWeight: "600", fontSize: "14px", color: "#000" }}>
                        Welcome 👋
                      </div>
                      <div style={{ fontSize: "12px", color: "#000" }}>
                        View your account
                      </div>
                    </div>
                  </div>

                


                  <Link
                    to="/profile"
                    style={{
                      color: "#000",
                      WebkitTextFillColor: "#000",
                      padding: "12px 16px",
                      textDecoration: "none",
                      display: "block",
                      fontSize: "14px",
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
                      padding: "12px 16px",
                      textDecoration: "none",
                      display: "block",
                      fontSize: "14px",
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
                padding: "14px 48px",
                fontSize: "14px",
                fontWeight: "500",
                borderRadius: "2px",
                textDecoration: "none",
                lineHeight: "1",
              }}
            >
              Login
            </Link>

          )}
            {isMobile && (
    <div
      onClick={() => setMobileMenu(!mobileMenu)}
      style={{
        color: "#fff",
        fontSize: "26px",
        cursor: "pointer",
        marginRight: "12px",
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

/* ===== STYLES (UI SAME) ===== */
const navStyle = {
  color: "#fff",
  fontSize: "14px",
  fontWeight: "500",
  textDecoration: "none",
  whiteSpace: "nowrap",
};



export default Header;
