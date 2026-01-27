import React, { useState } from "react";

const faqs = [
  {
    q: "What is the validity of the courses?",
    a: "The courses come with lifetime access unless otherwise specified. You can learn at your own pace without any expiry."
  },
  {
    q: "Are the courses refundable?",
    a: "Once purchased, courses are generally non-refundable. Please refer to our refund policy for detailed terms."
  },
  {
    q: "Can I switch my course version (Android/iOS ↔ Windows/Mac)?",
    a: "Yes, you can switch your course version by contacting our support team, subject to platform compatibility."
  },
  {
    q: "Will I get updates if the course content is revised?",
    a: "Yes, all enrolled students receive updated content whenever the course is revised or enhanced."
  },
  {
    q: "Can I access the courses on multiple devices?",
    a: "You can access your courses on multiple devices, but simultaneous logins may be restricted for security reasons."
  },
];

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div
      className="container"
      style={{
        paddingTop: "70px",
        paddingBottom: "70px",
      }}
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
            key={index}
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
                {index + 1}. {item.q}
              </span>
              <span
                style={{
                  fontSize: "22px",
                  fontWeight: "700",
                }}
              >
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
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQs;
