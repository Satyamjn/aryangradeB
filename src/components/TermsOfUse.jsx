import React from "react";

const TermsOfUse = () => {
  return (
    <div
      className="container"
      style={{
        paddingTop: "60px",
        paddingBottom: "60px",
        fontFamily: "'Georgia', serif",
      }}
    >
      <h2
        style={{
          fontSize: "32px",
          fontWeight: "500",
          marginBottom: "25px",
        }}
      >
        <span
          style={{
            display: "inline-block",
            width: "5px",
            height: "28px",
            backgroundColor: "#ff7a00",
            marginRight: "12px",
            verticalAlign: "middle",
          }}
        ></span>
        TERMS OF <span style={{ color: "#ff7a00" }}>USE</span>
      </h2>

      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        Welcome to our platform. By accessing or using our website, services,
        content, and courses, you agree to comply with and be bound by the
        following Terms of Use. Please read them carefully.
      </p>

      <h4 style={{ marginTop: "30px" }}>1. Use of Content</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        All content provided on this platform, including videos, text, graphics,
        logos, and course materials, is for educational and informational
        purposes only. You may not copy, reproduce, distribute, or exploit any
        content without prior written permission.
      </p>

      <h4 style={{ marginTop: "25px" }}>2. User Responsibilities</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        You agree to use this platform lawfully and responsibly. Any misuse,
        unauthorized access, or attempt to harm the platform or its users is
        strictly prohibited.
      </p>

      <h4 style={{ marginTop: "25px" }}>3. Financial Disclaimer</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        The information shared through our content and courses does not
        constitute financial, investment, or legal advice. Users are encouraged
        to consult qualified professionals before making any financial
        decisions.
      </p>

      <h4 style={{ marginTop: "25px" }}>4. Payments & Refunds</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        All purchases made on the platform are subject to our pricing and refund
        policies as displayed at the time of purchase. Refunds, if applicable,
        will be processed according to stated terms.
      </p>

      <h4 style={{ marginTop: "25px" }}>5. Limitation of Liability</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        We shall not be held responsible for any direct or indirect loss or
        damage arising from the use of our platform, content, or services.
      </p>

      <h4 style={{ marginTop: "25px" }}>6. Changes to Terms</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        We reserve the right to modify these Terms of Use at any time. Continued
        use of the platform after changes implies acceptance of the updated
        terms.
      </p>

      <h4 style={{ marginTop: "25px" }}>7. Contact</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        If you have any questions regarding these Terms of Use, please contact
        us through the official communication channels provided on the website.
      </p>
    </div>
  );
};

export default TermsOfUse;
