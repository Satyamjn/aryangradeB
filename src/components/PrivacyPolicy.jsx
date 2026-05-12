import axios from "axios";
import React, { useEffect, useState } from "react";
import DOMPurify from "dompurify";

const PrivacyPolicy = () => {
  const [data, setData] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchPrivacyPolicy = async () => {
    try {
      const res = await axios.get(
        "http://157.66.191.24:3031/api/website/Privacy_Policy"
      );

      setData(res?.data?.data?.title || "");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrivacyPolicy();
  }, []);

  return (
    <div
      className="container"
      style={{
        paddingTop: "60px",
        paddingBottom: "60px",
        fontFamily: "'Georgia', serif",
      }}
    >
   

      {/* Loading */}
      {loading && <p>Loading privacy policy...</p>}

      {/* No Data */}
      {!loading && !data && <p>No data found</p>}

      {/* HTML Render */}
      {!loading && data && (
        <div
          style={{ fontSize: "16px", lineHeight: "1.9" }}
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(data),
          }}
        />
      )}
    </div>
  );
};

export default PrivacyPolicy;
