import React from "react";

const RefundPolicy = () => {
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
        REFUND <span style={{ color: "#ff7a00" }}>POLICY</span>
      </h2>

      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        Thank you for choosing our courses and services. We strive to provide
        high-quality educational content and a valuable learning experience.
        Please read our Refund Policy carefully before making any purchase.
      </p>

      <h4 style={{ marginTop: "30px" }}>1. Digital Products & Courses</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        All our courses and digital products are delivered online and provide
        instant access upon purchase. Due to the nature of digital content, all
        sales are generally considered final and non-refundable.
      </p>

      <h4 style={{ marginTop: "25px" }}>2. Refund Eligibility</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        Refunds may be considered only under exceptional circumstances, such as
        duplicate payments or technical issues preventing access to the course.
        Any refund request must be submitted within a reasonable timeframe from
        the date of purchase.
      </p>

      <h4 style={{ marginTop: "25px" }}>3. Refund Process</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        To request a refund, please contact our support team with your purchase
        details and a clear explanation of the issue. Our team will review the
        request and notify you of the decision.
      </p>

      <h4 style={{ marginTop: "25px" }}>4. Processing Time</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        If a refund is approved, it will be processed through the original
        payment method. Please allow 7–10 business days for the refunded amount
        to reflect in your account, depending on your bank or payment provider.
      </p>

      <h4 style={{ marginTop: "25px" }}>5. Non-Refundable Cases</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        Refunds will not be provided for reasons including, but not limited to,
        change of mind, lack of usage, partial course completion, or failure to
        meet personal expectations.
      </p>

      <h4 style={{ marginTop: "25px" }}>6. Policy Changes</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        We reserve the right to modify or update this Refund Policy at any time.
        Any changes will be effective immediately upon posting on this page.
      </p>

      <h4 style={{ marginTop: "25px" }}>7. Contact Us</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        If you have any questions regarding this Refund Policy, please reach out
        to us through the official contact channels available on our website.
      </p>
    </div>
  );
};

export default RefundPolicy;
