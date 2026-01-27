


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const data = {
  Beginner: [
    {
      id: 1,
      title: "Magic of Mutual Fund + Mastering Money",
      subtitle: "(For Android & iOS)",
      price: 4799,
      oldPrice: 5299,
      rating: "5.0 (9 ratings)",
      image:
        "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "Mastering Money Mastering Money",
      subtitle: "(For Android & iOS)",
      price: 2299,
      oldPrice: 2499,
      rating: "4.9 (19 ratings)",
      image:
        "https://images.unsplash.com/photo-1523287562758-66c7fc58967f?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title: "Basics of Stock Market Mastering Money",
      subtitle: "(For Android & iOS)",
      price: 5499,
      oldPrice: 7999,
      rating: "4.9 (47 ratings)",
      image:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      title: "Beginner Combo PackMastering Money",
      subtitle: "3 Courses",
      price: 11599,
      oldPrice: 15799,
      rating: "5.0 (3 ratings)",
      image:
        "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=80",
    },
     {
      id: 5,
      title: "Beginner Combo PackMastering Money",
      subtitle: "3 Courses",
      price: 11599,
      oldPrice: 15799,
      rating: "5.0 (3 ratings)",
      image:
        "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=80",
    },
  ],

  Intermediate: [
    {
      id: 5,
      title: "Technical Analysis Mastery Trader Program",
      subtitle: "(For Android & iOS)",
      price: 6999,
      oldPrice: 8999,
      rating: "4.8 (21 ratings)",
      image:
        "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 6,
      title: "Options Trading Basics Trader Program ",
      subtitle: "(For Android & iOS)",
      price: 5999,
      oldPrice: 7499,
      rating: "4.9 (34 ratings)",
      image:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 7,
      title: "Swing Trading Strategies Trader Program",
      subtitle: "(For Android & iOS)",
      price: 6499,
      oldPrice: 7999,
      rating: "4.7 (18 ratings)",
      image:
        "https://images.unsplash.com/photo-1523287562758-66c7fc58967f?auto=format&fit=crop&w=800&q=80",
    },
  ],

  Advance: [
    {
      id: 8,
      title: "Advanced Options Trading Trader Program",
      subtitle: "(For Android & iOS)",
      price: 9999,
      oldPrice: 12999,
      rating: "5.0 (12 ratings)",
      image:
        "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 9,
      title: "Algorithmic Trading Trader Program" ,
      subtitle: "(For Android & iOS)",
      price: 14999,
      oldPrice: 19999,
      rating: "4.9 (8 ratings)",
      image:
        "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 10,
      title: "Complete Pro Trader Program",
      subtitle: "All Advanced Courses",
      price: 24999,
      oldPrice: 32999,
      rating: "5.0 (5 ratings)",
      image:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
    },
  ],
};


const ViewallCources = () => {
  const [tab, setTab] = useState("Beginner");
    const [showCategory, setShowCategory] = React.useState(false);
    const [selectedCategory, setSelectedCategory] = React.useState("Category");
const navigate=useNavigate();

  return (
    <div className="container my-5">
         <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
           <div className="position-relative">
            <button
              className="btn btn-primary btn-sm mb-3 d-flex align-items-center gap-1"
              onClick={() => setShowCategory(!showCategory)}
            >
              {selectedCategory} ▾
            </button>

            {showCategory && (
              <div
                className="position-absolute bg-white shadow-sm"
                style={{
                  width: "200px",
                  maxHeight: "180px",
                  overflowY: "auto",
                  borderRadius: "10px",
                  zIndex: 1000,
                  border: "1px solid #e5e7eb",
                }}
              >
                {categories.map((cat, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setShowCategory(false);
                    }}
                    style={{
                      padding: "10px 14px",
                      cursor: "pointer",
                      fontSize: "14px",
                      borderBottom: "1px solid #f1f1f1",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.background = "#f3f4f6")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.background = "transparent")
                    }
                  >
                    {cat}
                  </div>
                ))}
              </div>
            )}
          </div>
          <h3 className="fw-bold">Stock Market Courses Android & iOS</h3>
        </div>
        <a href="#" className="text-decoration-none fw-semibold">
          View All
        </a>
      </div>

      <hr />

      {/* Heading */}
    

      {/* Sub heading */}
      <div
        style={{
          borderLeft: "4px solid #f4c430",
          paddingLeft: "10px",
          marginBottom: "30px",
          fontSize: "16px",
        }}
      >
        {tab} Courses Android & iOS
      </div>

      {/* Cards */}
      <div className="row">
        {data[tab]?.map((item) => (
          <div className="col-md-3 mb-4 " onClick={(()=>{navigate("/details")})}>
            <div
              className="card h-100"
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: "0",
                overflow: "hidden",
                cursor:"pointer"
              }}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                }}
              />

              {/* Body */}
              <div className="card-body" style={{ padding: "14px" }}>
                <h6 style={{ fontWeight: "600", marginBottom: "2px" }}>
                  {item.title}
                </h6>

                <small className="text-muted d-block mb-1">
                  {item.subtitle}
                </small>




                {/* Stars */}
                <div style={{ color: "#4f46e5", fontSize: "14px" }}>
                  ★ ★ ★ ★ ★
                </div>

                <small className="text-muted d-block">
                  {item.rating}
                </small>



              </div>

              {/* Footer */}
              <div style={{ padding: "0 14px 14px" }}>
                <div style={{ marginBottom: "10px" }}>
                  <span
                    style={{
                      textDecoration: "line-through",
                      color: "#9ca3af",
                      marginRight: "6px",
                      fontSize: "14px",
                    }}
                  >
                    ₹{item.oldPrice}
                  </span>
                  <strong style={{ fontSize: "16px" }}>
                    ₹{item.price}
                  </strong>
                </div>

                <button
                  style={{
                    width: "100%",
                    background: "#000",
                    color: "#fff",
                    border: "none",
                    padding: "8px 0",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  BUY NOW
                </button>
              </div>
            </div>
          </div>

        ))}
      </div>
    </div>
  );
};

export default ViewallCources;
