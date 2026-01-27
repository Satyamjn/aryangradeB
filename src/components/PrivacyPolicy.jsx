import React from "react";

const PrivacyPolicy = () => {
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
        PRIVACY <span style={{ color: "#ff7a00" }}>POLICY</span>
      </h2>

      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        Your privacy is important to us. This Privacy Policy explains how we
        collect, use, store, and protect your personal information when you use
        our website, services, and courses.
      </p>

      <h4 style={{ marginTop: "30px" }}>1. Information We Collect</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        We may collect personal information such as your name, email address,
        phone number, and payment details when you register, enroll in a course,
        or contact us. We may also collect non-personal data such as browser
        type, device information, and usage statistics.
      </p>

      <h4 style={{ marginTop: "25px" }}>2. How We Use Your Information</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        The information collected is used to provide and improve our services,
        process transactions, communicate updates, and enhance your learning
        experience. We do not sell or rent your personal data to third parties.
      </p>

      <h4 style={{ marginTop: "25px" }}>3. Cookies & Tracking</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        Our website may use cookies and similar technologies to improve user
        experience, analyze traffic, and personalize content. You can choose to
        disable cookies through your browser settings.
      </p>

      <h4 style={{ marginTop: "25px" }}>4. Data Security</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        We implement appropriate security measures to protect your personal
        information from unauthorized access, alteration, or disclosure.
        However, no method of transmission over the internet is completely
        secure.
      </p>

      <h4 style={{ marginTop: "25px" }}>5. Third-Party Services</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        We may use trusted third-party services for payment processing,
        analytics, or communication. These third parties are obligated to
        maintain the confidentiality of your information.
      </p>

      <h4 style={{ marginTop: "25px" }}>6. Your Rights</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        You have the right to access, update, or request deletion of your
        personal data, subject to applicable laws. You may contact us for any
        privacy-related requests.
      </p>

      <h4 style={{ marginTop: "25px" }}>7. Changes to This Policy</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        We may update this Privacy Policy from time to time. Any changes will be
        posted on this page, and continued use of the platform indicates your
        acceptance of the updated policy.
      </p>

      <h4 style={{ marginTop: "25px" }}>8. Contact Us</h4>
      <p style={{ fontSize: "16px", lineHeight: "1.9" }}>
        If you have any questions or concerns about this Privacy Policy, please
        contact us through the official support channels provided on our
        website.
      </p>
    </div>
  );
};

export default PrivacyPolicy;
