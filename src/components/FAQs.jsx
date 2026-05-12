import React, { useEffect, useState } from "react";
import axios from "axios";

const FAQs = () => {
  const [faqs, setFaqs] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFaqs();
  }, []);

  const fetchFaqs = async () => {
    try {
      const res = await axios.get(
        "http://157.66.191.24:3031/api/website/getFaqs",
       
      );

      if (res.data?.success) {
        setFaqs(res.data.data);
      }
    } catch (error) {
      console.error("FAQ fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "80px" }}>
        Loading FAQs...
      </div>
    );
  }

  return (
    <div
      className="container"
      style={{ paddingTop: "70px", paddingBottom: "150px" }}
    >
      {/* TITLE */}
      <h2
        style={{
          textAlign: "center",
          fontSize: "36px",
          fontWeight: "500",
          marginBottom: "50px",
        }}
      >
        Frequently Asked Questions
      </h2>

      {/* FAQ LIST */}
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {faqs.map((item, index) => (
          <div
            key={item._id}
            style={{
              background: "#fff",
              borderRadius: "10px",
              marginBottom: "20px",
              boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
              borderLeft: "5px solid #4f6bff",
              cursor: "pointer",
            }}
            onClick={() =>
              setOpenIndex(openIndex === index ? null : index)
            }
          >
            {/* QUESTION */}
            <div
              style={{
                padding: "20px 24px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "16px",
                fontWeight: "600",
              }}
            >
              <span>
                {index + 1}. {item.question}
              </span>
              <span style={{ fontSize: "22px", fontWeight: "700" }}>
                {openIndex === index ? "−" : "+"}
              </span>
            </div>

            {/* ANSWER */}
            {openIndex === index && (
              <div
                style={{
                  padding: "0 24px 20px",
                  fontSize: "15px",
                  lineHeight: "1.8",
                  color: "#333",
                }}
              >
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQs;
