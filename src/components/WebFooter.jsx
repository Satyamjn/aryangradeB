import React from "react";
import { Link } from "react-router-dom";

const WebFooter = () => {
  return (
    <div className="spectre" style={{ clear: "both" }}>
      <div
        style={{
          backgroundColor: "#040339",
          color: "#FAF0F0",
          padding: "70px 0 30px 0",
        }}
      >
        <footer className="container">
          <div className="columns col-gapless col-oneline">

            {/* LINKS */}
            <div className="column col-8 col-md-12 text-left text-md-center mb-2">
              {[
                { name: "Terms of Use", link: "/termsofuse" },
                { name: "Privacy Policy", link: "/privacypolicy" },
                { name: "About Us", link: "/aboutus" },
                { name: "FAQs", link: "/faqs" },
                { name: "Contact Us", link: "/contactus" },
                { name: "Refund Policy", link: "/refundpolicy" },
              ].map((item, i) => (
                <Link
                  key={i}
                  to={item.link}
                  style={{
                    marginRight: 18,
                    color: "#FAF0F0",
                    fontSize: 14,
                    textDecoration: "none",
                    opacity: 0.85,
                  }}
                  onMouseOver={(e) => (e.target.style.opacity = 1)}
                  onMouseOut={(e) => (e.target.style.opacity = 0.85)}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* SOCIAL ICONS (external → <a>) */}
     

<div className="column col-4 col-md-12 text-right text-md-center">
  {[
    { icon: "fa-facebook", link: "https://facebook.com" },
    { icon: "fa-linkedin", link: "#" },
    { icon: "fa-instagram", link: "#" },
  ].map((item, i) => (
    <Link
      key={i}
      to="#"
      onClick={(e) => {
        e.preventDefault();
        window.open(item.link, "_blank", "noopener,noreferrer");
      }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 36,
        height: 36,
        borderRadius: "50%",
        marginLeft: 10,
        background: "rgba(255,255,255,0.1)",
        color: "#fff",
        transition: "0.3s",
        textDecoration: "none",
      }}
      onMouseOver={(e) =>
        (e.currentTarget.style.background = "#ffffff")
      }
      onMouseOut={(e) =>
        (e.currentTarget.style.background =
          "rgba(255,255,255,0.1)")
      }
    >
      <i className={`fa-brands ${item.icon}`} />
    </Link>
  ))}
</div>

          </div>

          {/* DIVIDER */}
          <div
            style={{
              height: 1,
              background: "rgba(255,255,255,0.2)",
              margin: "25px 0",
            }}
          />

          {/* COPYRIGHT */}
          <div className="text-center">
            <small style={{ opacity: 0.7 }}>
              © {new Date().getFullYear()} All Rights Reserved
            </small>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default WebFooter;
