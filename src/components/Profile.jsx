import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaInfoCircle,
  FaCalendar,
  FaVenusMars,
  FaFlag,
  FaTint,
  FaSignature,
  FaChevronDown,
  FaChevronUp,
  FaBell,
  FaBars,
  FaBook,
  FaChartLine,
  FaCreditCard,
  FaFileAlt,
  FaHome,
  FaGraduationCap,
  FaShoppingCart,
  FaStore,
  FaTachometerAlt
} from "react-icons/fa";
import {
  FiEdit2,
  FiUpload,
  FiFile
} from "react-icons/fi";

export default function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("DESHBOARD");
  const [openSections, setOpenSections] = useState({
    basic: true,
    personal: false,
    address: false,
    education: false
  });

  const tabs = [
   { id: "DESHBOARD", label: "Dashboard", icon: <FaTachometerAlt /> },


    { id: "INFO", label: "Personal Info", icon: <FaUser /> },
    { id: "COURSES", label: "My Courses", icon: <FaBook /> },
    { id: "PAYMENT", label: "Subscription", icon: <FaCreditCard /> },
    { id: "PURCHASE", label: "Purchase History", icon: <FaShoppingCart /> },
    { id: "Accesscode", label: "Refferal Code", icon: <FaChartLine /> },

    // {
    //   id: "Store",
    //   label: "Store",
    //   icon: <FaStore />,
    //   onClick: () => navigate("/popularCourses"),
    // }
    
    ,];

  const toggleSection = (section) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Data for different tabs
  const courses = [
    {
      id: 1,
      title: "RBI Grade B Phase 2 Mock Test 2026",
      subtitle: "(For Android & iOS)",
      instructor: "CA Rama",
      rating: 5.0,
      reviews: 9,
      price: 4799,
      oldPrice: 5299,
      image:
        "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "Mastering Money Management",
      subtitle: "(For Android & iOS)",
      instructor: "Tony Stark",
      rating: 4.9,
      reviews: 19,
      price: 2299,
      oldPrice: 2499,
      image:
        "https://images.unsplash.com/photo-1523287562758-66c7fc58967f?auto=format&fit=crop&w=800&q=80",
    },

  ];



  const payments = [
    { id: "TX001", amount: "₹15,000", date: "15 Jan 2024", status: "Paid", method: "UPI" },
    { id: "TX002", amount: "₹15,000", date: "15 Feb 2024", status: "Paid", method: "Card" },
    { id: "TX003", amount: "₹15,000", date: "15 Mar 2024", status: "Pending", method: "Bank Transfer" },
    { id: "TX004", amount: "₹20,000", date: "15 Apr 2024", status: "Paid", method: "UPI" },
    { id: "TX005", amount: "₹15,000", date: "15 May 2024", status: "Due", method: "-" },
  ];



  const purchases = [
    { id: "PUR001", item: "Mathematics Course", date: "10 Jan 2024", amount: "₹5,000", status: "Completed", type: "Course" },
    { id: "PUR002", item: "Physics Lab Kit", date: "25 Jan 2024", amount: "₹2,500", status: "Shipped", type: "Material" },
    { id: "PUR003", item: "Study Material Bundle", date: "5 Feb 2024", amount: "₹3,000", status: "Delivered", type: "Books" },
    { id: "PUR004", item: "Chemistry Workshop", date: "15 Mar 2024", amount: "₹4,500", status: "Completed", type: "Workshop" },
    { id: "PUR005", item: "Computer Science Subscription", date: "1 Apr 2024", amount: "₹1,200", status: "Active", type: "Subscription" },
    { id: "PUR006", item: "English Speaking Course", date: "20 Apr 2024", amount: "₹6,000", status: "Pending", type: "Course" },
  ];




  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f8fafc",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div className="container-fluid py-4">
        <div className="row">
          {/* Left Sidebar - Tabs */}
          <div className="col-lg-3 col-md-4 mb-4">
            <div
              className="card border-0 shadow-sm"
              style={{
                borderRadius: 18,
                position: "sticky",
                top: 80,
                overflow: "hidden",
              }}
            >
              <div
                className="text-center p-4"
                style={{
                  background: "linear-gradient(135deg,#667eea,#764ba2)",
                  color: "#fff",
                }}
              >
                <div className="position-relative d-inline-block">
                  <img
                    src="https://i.pravatar.cc/150?img=12"
                    alt="profile"
                    style={{
                      width: 90,
                      height: 90,
                      borderRadius: "50%",
                      border: "4px solid #fff",
                      marginBottom: 10,
                    }}
                  />
                  <button style={{
                    position: "absolute",
                    bottom: "10px",
                    right: "0",
                    backgroundColor: "#667eea",
                    border: "2px solid white",
                    borderRadius: "50%",
                    width: "28px",
                    height: "28px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    cursor: "pointer"
                  }}>
                    <FiEdit2 size={12} />
                  </button>
                </div>
                <h5 className="fw-bold mb-1">Satyam Jain</h5>
                <p style={{ fontSize: 13, opacity: 0.9 }}>
                  satya@gmail.com
                </p>
                <span
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    padding: "5px 14px",
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  Student ID: STU001
                </span>
              </div>

              <div className="p-3">
                {tabs.map((tab) => (
                  <div
                    key={tab.id}
                    onClick={() => {
                      if (tab.onClick) {
                        tab.onClick();        // ✅ Store → navigate
                      } else {
                        setActiveTab(tab.id); // ✅ baaki tabs normal
                      }
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 14px",
                      marginBottom: 6,
                      borderRadius: 10,
                      cursor: "pointer",
                      fontWeight: 600,
                      background:
                        activeTab === tab.id ? "#667eea" : "transparent",
                      color:
                        activeTab === tab.id ? "#fff" : "#334155",
                      transition: "0.25s",
                    }}
                  >
                    <span style={{ fontSize: 18 }}>{tab.icon}</span>
                    {tab.label}
                  </div>
                ))}

              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="col-lg-9 col-md-8 mt-4">
            {/* Tab Content Header */}
            <div className="card shadow-sm border-0 mb-4" style={{ borderRadius: "15px" }}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h3 style={{
                      color: "#2d3748",
                      fontWeight: "800",
                      marginBottom: "5px"
                    }}>
                      {tabs.find(t => t.id === activeTab)?.label}
                    </h3>
                    <p style={{ color: "#718096", margin: 0 }}>
                      View and manage your {activeTab.toLowerCase()} information
                    </p>
                  </div>
                  
                </div>
              </div>
            </div>

            {/* Tab Content - Direct Conditional Rendering */}
            <div className="tab-content">

              {/* DASHBOARD TAB */}
              
             {activeTab === "DESHBOARD" && (
  <>
    {/* 🔹 SUMMARY CARDS */}
    <div className="row g-3 mb-4">
      {[
        {
          title: "My Courses",
          value: courses.length,
          icon: <FaBook />,
          color: "#6366f1",
        },
        {
          title: "Active Subscription",
          value: "Premium",
          icon: <FaCreditCard />,
          color: "#16a34a",
        },
        {
          title: "Total Spent",
          value: "₹22,200",
          icon: <FaShoppingCart />,
          color: "#f59e0b",
        },
        {
          title: "Pending Payments",
          value: payments.filter(p => p.status !== "Paid").length,
          icon: <FaBell />,
          color: "#ef4444",
        },
      ].map((item, i) => (
        <div className="col-md-6 col-lg-3" key={i}>
          <div
            className="card border-0 h-100"
            style={{
              borderRadius: "14px",
              padding: "20px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
            }}
          >
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <p style={{ fontSize: "13px", color: "#6b7280", margin: 0 }}>
                  {item.title}
                </p>
                <h4 style={{ fontWeight: "800", margin: "6px 0" }}>
                  {item.value}
                </h4>
              </div>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "12px",
                  backgroundColor: `${item.color}20`,
                  color: item.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                }}
              >
                {item.icon}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* 🔹 ACTIVE COURSES */}
    <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: "16px" }}>
      <div className="card-body">
        <h5 style={{ fontWeight: "700", marginBottom: "16px" }}>
          Active Courses
        </h5>

        <div className="row g-3">
          {courses.slice(0, 3).map((course) => (
            <div className="col-md-6 col-lg-4" key={course.id}>
              <div
                className="card border-0 h-100"
                style={{
                  borderRadius: "14px",
                  overflow: "hidden",
                  cursor: "pointer",
                  boxShadow: "0 6px 16px rgba(0,0,0,0.07)",
                }}
                onClick={() => navigate("/coursedetails")}
              >
                <img
                  src={course.image}
                  alt={course.title}
                  style={{ height: "140px", width: "100%", objectFit: "cover" }}
                />
                <div className="p-3">
                  <h6 style={{ fontWeight: "700", fontSize: "14px" }}>
                    {course.title}
                  </h6>
                  <p style={{ fontSize: "12px", color: "#6b7280" }}>
                    {course.instructor}
                  </p>
                  <span style={{ fontSize: "12px", color: "#2563eb" }}>
                    Continue →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* 🔹 RECENT PAYMENTS */}
    <div className="card border-0 shadow-sm" style={{ borderRadius: "16px" }}>
      <div className="card-body">
        <h5 style={{ fontWeight: "700", marginBottom: "16px" }}>
          Recent Payments
        </h5>

        {payments.slice(0, 3).map((payment, i) => (
          <div
            key={i}
            className="d-flex justify-content-between align-items-center mb-3"
            style={{
              padding: "12px 16px",
              borderRadius: "12px",
              background: "#f8fafc",
            }}
          >
            <div>
              <p style={{ margin: 0, fontWeight: "600" }}>
                {payment.id}
              </p>
              <span style={{ fontSize: "12px", color: "#6b7280" }}>
                {payment.date} • {payment.method}
              </span>
            </div>

            <div className="text-end">
              <p style={{ margin: 0, fontWeight: "700" }}>
                {payment.amount}
              </p>
              <span
                style={{
                  fontSize: "12px",
                  color:
                    payment.status === "Paid"
                      ? "#16a34a"
                      : payment.status === "Pending"
                      ? "#f59e0b"
                      : "#ef4444",
                  fontWeight: "600",
                }}
              >
                {payment.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </>
)}

              {/* INFO TAB */}
              {activeTab === "INFO" && (
                <>
                  <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: "15px" }}>
                    <div
                      className="card-header border-0"
                      style={{
                        backgroundColor: "white",
                        cursor: "pointer",
                        padding: "1rem 1.5rem",
                        borderRadius: "15px 15px 0 0"
                      }}
                      onClick={() => toggleSection("basic")}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                          <div style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "10px",
                            backgroundColor: "#667eea20",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginRight: "12px",
                            color: "#667eea",
                            fontSize: "1.1rem"
                          }}>
                            <FaUser />
                          </div>
                          <h5 style={{
                            margin: 0,
                            color: "#2d3748",
                            fontWeight: "700"
                          }}>
                            Basic Information
                          </h5>
                        </div>
                        <div className="d-flex align-items-center gap-3">
                          {openSections.basic && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                console.log("Edit Basic Info");
                              }}
                              style={{
                                backgroundColor: "transparent",
                                border: "1px solid #667eea",
                                borderRadius: "8px",
                                padding: "6px 12px",
                                color: "#667eea",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                cursor: "pointer",
                                fontSize: "0.9rem",
                                fontWeight: "600"
                              }}
                            >
                              <FiEdit2 size={12} />
                              Edit
                            </button>
                          )}
                          {openSections.basic ? (
                            <FaChevronUp style={{ color: "#667eea" }} />
                          ) : (
                            <FaChevronDown style={{ color: "#718096" }} />
                          )}
                        </div>
                      </div>
                    </div>
                    {openSections.basic && (
                      <div className="card-body" style={{ padding: "1.5rem" }}>
                        <div className="row">
                          {/* Basic Info Fields */}
                          {[
                            { icon: <FaUser />, label: "Full Name", value: "Satyam" },
                            { icon: <FaPhone />, label: "Mobile Number", value: "+91 1234567890" },
                            { icon: <FaEnvelope />, label: "Email", value: "xyz@gmail.com" },
                            { icon: <FaInfoCircle />, label: "About", value: "Software Developer" },
                            { icon: <FaUser />, label: "Roll Number", value: "2023001" },
                            { icon: <FaCalendar />, label: "Date of Joining", value: "1 Jan 2000" }
                          ].map((field, index) => (
                            <div className="col-md-6 mb-3" key={index}>
                              <div style={{
                                backgroundColor: "white",
                                borderRadius: "10px",
                                padding: "1rem",
                                border: "1px solid #e2e8f0",
                                height: "100%"
                              }}>
                                <div className="d-flex align-items-start">
                                  <div style={{
                                    width: "36px",
                                    height: "36px",
                                    borderRadius: "8px",
                                    backgroundColor: "#f7fafc",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    marginRight: "12px",
                                    color: "#667eea",
                                    flexShrink: 0
                                  }}>
                                    {field.icon}
                                  </div>
                                  <div style={{ flex: 1 }}>
                                    <div style={{
                                      fontSize: "0.8rem",
                                      color: "#718096",
                                      marginBottom: "4px",
                                      fontWeight: "600"
                                    }}>
                                      {field.label}
                                    </div>
                                    <div style={{
                                      fontSize: "1rem",
                                      color: "#2d3748",
                                      fontWeight: "700",
                                      wordBreak: "break-word"
                                    }}>
                                      {field.value}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Personal Details Section */}
                  <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: "15px" }}>
                    <div
                      className="card-header border-0"
                      style={{
                        backgroundColor: "white",
                        cursor: "pointer",
                        padding: "1rem 1.5rem",
                        borderRadius: "15px 15px 0 0"
                      }}
                      onClick={() => toggleSection("personal")}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                          <div style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "10px",
                            backgroundColor: "#667eea20",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginRight: "12px",
                            color: "#667eea",
                            fontSize: "1.1rem"
                          }}>
                            <FaUser />
                          </div>
                          <h5 style={{
                            margin: 0,
                            color: "#2d3748",
                            fontWeight: "700"
                          }}>
                            Personal Details
                          </h5>
                        </div>
                        <div className="d-flex align-items-center gap-3">
                          {openSections.personal && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                console.log("Edit Personal Details");
                              }}
                              style={{
                                backgroundColor: "transparent",
                                border: "1px solid #667eea",
                                borderRadius: "8px",
                                padding: "6px 12px",
                                color: "#667eea",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                cursor: "pointer",
                                fontSize: "0.9rem",
                                fontWeight: "600"
                              }}
                            >
                              <FiEdit2 size={12} />
                              Edit
                            </button>
                          )}
                          {openSections.personal ? (
                            <FaChevronUp style={{ color: "#667eea" }} />
                          ) : (
                            <FaChevronDown style={{ color: "#718096" }} />
                          )}
                        </div>
                      </div>
                    </div>
                    {openSections.personal && (
                      <div className="card-body" style={{ padding: "1.5rem" }}>
                        <div className="row">
                          {[
                            { icon: <FaCalendar />, label: "Date of Birth", value: "15 March 2000" },
                            { icon: <FaVenusMars />, label: "Gender", value: "Male" },
                            { icon: <FaFlag />, label: "Nationality", value: "Indian" },
                            { icon: <FaTint />, label: "Blood Group", value: "O+" },
                            { icon: <FiFile />, label: "Aadhar Number", value: "XXXX-XXXX-XXXX" },
                            {
                              icon: <FiUpload />,
                              label: "Documents",
                              value: (
                                <div className="d-flex gap-2">
                                  <span style={{
                                    backgroundColor: "#e6fffa",
                                    color: "#234e52",
                                    padding: "6px 12px",
                                    borderRadius: "20px",
                                    fontSize: "0.85rem",
                                    fontWeight: "600",
                                    border: "1px dashed #38b2ac",
                                    cursor: "pointer"
                                  }}>
                                    <FiUpload style={{ marginRight: "6px" }} />
                                    Upload
                                  </span>
                                  <span style={{
                                    backgroundColor: "#feebc8",
                                    color: "#744210",
                                    padding: "6px 12px",
                                    borderRadius: "20px",
                                    fontSize: "0.85rem",
                                    fontWeight: "600",
                                    border: "1px solid #ed8936",
                                    cursor: "pointer"
                                  }}>
                                    <FaSignature style={{ marginRight: "6px" }} />
                                    Sign
                                  </span>
                                </div>
                              )
                            }
                          ].map((field, index) => (
                            <div className="col-md-6 mb-3" key={index}>
                              <div style={{
                                backgroundColor: "white",
                                borderRadius: "10px",
                                padding: "1rem",
                                border: "1px solid #e2e8f0",
                                height: "100%"
                              }}>
                                <div className="d-flex align-items-start">
                                  <div style={{
                                    width: "36px",
                                    height: "36px",
                                    borderRadius: "8px",
                                    backgroundColor: "#f7fafc",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    marginRight: "12px",
                                    color: "#667eea",
                                    flexShrink: 0
                                  }}>
                                    {field.icon}
                                  </div>
                                  <div style={{ flex: 1 }}>
                                    <div style={{
                                      fontSize: "0.8rem",
                                      color: "#718096",
                                      marginBottom: "4px",
                                      fontWeight: "600"
                                    }}>
                                      {field.label}
                                    </div>
                                    <div style={{
                                      fontSize: "1rem",
                                      color: "#2d3748",
                                      fontWeight: "700",
                                      wordBreak: "break-word"
                                    }}>
                                      {field.value}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Address Details */}
                  <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: "15px" }}>
                    <div
                      className="card-header border-0"
                      style={{
                        backgroundColor: "white",
                        cursor: "pointer",
                        padding: "1rem 1.5rem",
                        borderRadius: "15px 15px 0 0"
                      }}
                      onClick={() => toggleSection("address")}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                          <div style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "10px",
                            backgroundColor: "#667eea20",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginRight: "12px",
                            color: "#667eea",
                            fontSize: "1.1rem"
                          }}>
                            <FaHome />
                          </div>
                          <h5 style={{
                            margin: 0,
                            color: "#2d3748",
                            fontWeight: "700"
                          }}>
                            Address Details
                          </h5>
                        </div>
                        <div className="d-flex align-items-center gap-3">
                          {openSections.address && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                console.log("Edit Address");
                              }}
                              style={{
                                backgroundColor: "transparent",
                                border: "1px solid #667eea",
                                borderRadius: "8px",
                                padding: "6px 12px",
                                color: "#667eea",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                cursor: "pointer",
                                fontSize: "0.9rem",
                                fontWeight: "600"
                              }}
                            >
                              <FiEdit2 size={12} />
                              Edit
                            </button>
                          )}
                          {openSections.address ? (
                            <FaChevronUp style={{ color: "#667eea" }} />
                          ) : (
                            <FaChevronDown style={{ color: "#718096" }} />
                          )}
                        </div>
                      </div>
                    </div>
                    {openSections.address && (
                      <div className="card-body" style={{ padding: "1.5rem" }}>
                        <div className="alert alert-info" style={{ borderRadius: "10px" }}>
                          <div className="d-flex align-items-center">
                            <FaInfoCircle className="me-2" />
                            <span>Address information will appear here after being added.</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Educational Details */}
                  <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: "15px" }}>
                    <div
                      className="card-header border-0"
                      style={{
                        backgroundColor: "white",
                        cursor: "pointer",
                        padding: "1rem 1.5rem",
                        borderRadius: "15px 15px 0 0"
                      }}
                      onClick={() => toggleSection("education")}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                          <div style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "10px",
                            backgroundColor: "#667eea20",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginRight: "12px",
                            color: "#667eea",
                            fontSize: "1.1rem"
                          }}>
                            <FaGraduationCap />
                          </div>
                          <h5 style={{
                            margin: 0,
                            color: "#2d3748",
                            fontWeight: "700"
                          }}>
                            Educational Details
                          </h5>
                        </div>
                        <div className="d-flex align-items-center gap-3">
                          {openSections.education && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                console.log("Edit Education");
                              }}
                              style={{
                                backgroundColor: "transparent",
                                border: "1px solid #667eea",
                                borderRadius: "8px",
                                padding: "6px 12px",
                                color: "#667eea",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                cursor: "pointer",
                                fontSize: "0.9rem",
                                fontWeight: "600"
                              }}
                            >
                              <FiEdit2 size={12} />
                              Edit
                            </button>
                          )}
                          {openSections.education ? (
                            <FaChevronUp style={{ color: "#667eea" }} />
                          ) : (
                            <FaChevronDown style={{ color: "#718096" }} />
                          )}
                        </div>
                      </div>
                    </div>
                    {openSections.education && (
                      <div className="card-body" style={{ padding: "1.5rem" }}>
                        <div className="alert alert-warning" style={{ borderRadius: "10px" }}>
                          <div className="d-flex align-items-center">
                            <FaInfoCircle className="me-2" />
                            <span>Educational qualifications will be displayed here.</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* COURSES TAB */}
            {activeTab === "COURSES" && (
  <div className="row g-3">
    {courses.map((course) => (
      <div
        className="col-md-6 col-lg-4"
        key={course.id}
        onClick={() => navigate("/coursedetails")}
      >
        <div
          className="card border-0 h-100"
          style={{
            borderRadius: "14px",
            overflow: "hidden",
            cursor: "pointer",
            background: "#fff",
            boxShadow: "0 8px 20px rgba(0,0,0,0.07)",
            transition: "all 0.25s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-6px)";
            e.currentTarget.style.boxShadow =
              "0 14px 30px rgba(0,0,0,0.12)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 8px 20px rgba(0,0,0,0.07)";
          }}
        >
          {/* IMAGE */}
          <div style={{ height: "140px", overflow: "hidden" }}>
            <img
              src={course.image}
              alt={course.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          {/* CONTENT */}
          <div className="card-body p-3">
            {/* Badge */}
            {course.badge && (
              <span
                style={{
                  background: "#EEF2FF",
                  color: "#4338CA",
                  padding: "2px 10px",
                  fontSize: "11px",
                  borderRadius: "20px",
                  fontWeight: "600",
                }}
              >
                {course.badge}
              </span>
            )}

            <h6
              style={{
                marginTop: "8px",
                fontWeight: "700",
                fontSize: "15px",
                color: "#111827",
                lineHeight: "1.3",
              }}
            >
              {course.title}
            </h6>

            <p
              style={{
                fontSize: "12.5px",
                color: "#6b7280",
                marginBottom: "6px",
              }}
            >
              {course.subtitle}
            </p>

            <p
              style={{
                fontSize: "12.5px",
                color: "#374151",
                marginBottom: "6px",
              }}
            >
              👨‍🏫 {course.instructor}
            </p>

            {/* Rating */}
            <div
              style={{
                fontSize: "12.5px",
                color: "#f59e0b",
                marginBottom: "8px",
              }}
            >
              ⭐ {course.rating}
              <span style={{ color: "#6b7280" }}>
                {" "}
                ({course.reviews})
              </span>
            </div>

            {/* Price Row */}
            <div className="d-flex align-items-center justify-content-between">
              <div>
                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: "800",
                    color: "#111827",
                    marginRight: "6px",
                  }}
                >
                  ₹{course.price}
                </span>
                <span
                  style={{
                    fontSize: "13px",
                    textDecoration: "line-through",
                    color: "#9ca3af",
                  }}
                >
                  ₹{course.oldPrice}
                </span>
              </div>

              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "#2563eb",
                }}
              >
                View →
              </span>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
)}



              {/* PERFORMANCE TAB */}
          {activeTab === "Accesscode" && (
  <div
    className="card border-0"
    style={{
      borderRadius: "16px",
      padding: "28px",
      background:
        "linear-gradient(135deg, #ffffff, #f8fafc)",
      boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    }}
  >
    {/* Heading */}
    <p
      style={{
        fontSize: "15px",
        color: "#1f2937",
        marginBottom: "18px",
        lineHeight: "1.6",
      }}
    >
      <strong>Referral Codes</strong> unlock exclusive access to
      premium courses. Enter your code below to continue.
    </p>

    {/* Input Box */}
    <div
      style={{
        background: "#f1f5f9",
        padding: "18px",
        borderRadius: "12px",
        display: "flex",
        gap: "12px",
        alignItems: "center",
      }}
    >
      <input
        type="text"
        placeholder="Enter referral code"
        className="form-control"
        style={{
          height: "48px",
          borderRadius: "10px",
          border: "1px solid #e5e7eb",
          fontSize: "14px",
          boxShadow: "none",
        }}
        onFocus={(e) =>
          (e.target.style.borderColor = "#6366f1")
        }
        onBlur={(e) =>
          (e.target.style.borderColor = "#e5e7eb")
        }
      />

      <button
        style={{
          height: "48px",
          padding: "0 26px",
          borderRadius: "10px",
          background:
            "linear-gradient(135deg, #6366f1, #4f46e5)",
          color: "#fff",
          border: "none",
          fontWeight: "600",
          fontSize: "14px",
          cursor: "pointer",
          boxShadow: "0 6px 18px rgba(99,102,241,0.35)",
          transition: "all 0.25s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-1px)";
          e.currentTarget.style.boxShadow =
            "0 10px 22px rgba(99,102,241,0.45)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow =
            "0 6px 18px rgba(99,102,241,0.35)";
        }}
      >
        Apply Code
      </button>
    </div>

    {/* Helper Text */}
    <p
      style={{
        fontSize: "12.5px",
        color: "#6b7280",
        marginTop: "12px",
      }}
    >
      💡 Referral codes are case-sensitive and valid for a
      limited time.
    </p>
  </div>
)}


              {/* PAYMENT TAB */}
              {activeTab === "PAYMENT" && (
                <div className="card border-0 shadow-sm" style={{ borderRadius: "15px" }}>
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h5 style={{ color: "#2d3748", fontWeight: "700", margin: 0 }}>
                        Payment History
                      </h5>
                      <div style={{
                        backgroundColor: "#667eea",
                        color: "white",
                        padding: "8px 16px",
                        borderRadius: "8px",
                        fontWeight: "600",
                        fontSize: "0.9rem",
                        cursor: "pointer"
                      }}>
                        Total Paid: ₹65,000
                      </div>
                    </div>

                    <div className="table-responsive">
                      <table className="table" style={{ margin: 0 }}>
                        <thead>
                          <tr>
                            <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Transaction ID</th>
                            <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Amount</th>
                            <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Date</th>
                            <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Method</th>
                            <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {payments.map((payment, index) => (
                            <tr key={index}>
                              <td style={{ color: "#2d3748", fontWeight: "500", border: "none" }}>
                                {payment.id}
                              </td>
                              <td style={{ color: "#2d3748", fontWeight: "700", border: "none" }}>
                                {payment.amount}
                              </td>
                              <td style={{ color: "#718096", border: "none" }}>{payment.date}</td>
                              <td style={{ color: "#718096", border: "none" }}>{payment.method}</td>
                              <td style={{ border: "none" }}>
                                <span style={{
                                  backgroundColor:
                                    payment.status === "Paid" ? "#c6f6d5" :
                                      payment.status === "Pending" ? "#feebc8" : "#fed7d7",
                                  color:
                                    payment.status === "Paid" ? "#22543d" :
                                      payment.status === "Pending" ? "#744210" : "#742a2a",
                                  padding: "6px 12px",
                                  borderRadius: "20px",
                                  fontSize: "0.85rem",
                                  fontWeight: "600"
                                }}>
                                  {payment.status}
                                </span>
                              </td>

                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* PURCHASE TAB */}
              {activeTab === "PURCHASE" && (
                <div className="card border-0 shadow-sm" style={{ borderRadius: "15px" }}>
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h5 style={{ color: "#2d3748", fontWeight: "700", margin: 0 }}>
                        Purchase History
                      </h5>
                      <div style={{
                        backgroundColor: "#48bb78",
                        color: "white",
                        padding: "8px 16px",
                        borderRadius: "8px",
                        fontWeight: "600",
                        fontSize: "0.9rem",
                        cursor: "pointer"
                      }}>
                        Total Spent: ₹22,200
                      </div>
                    </div>

                    <div className="table-responsive">
                      <table className="table" style={{ margin: 0 }}>
                        <thead>
                          <tr>
                            <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Order ID</th>
                            <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Item</th>
                            <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Type</th>
                            <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Date</th>
                            <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Amount</th>
                            <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Status</th>
                            <th style={{ color: "#718096", fontWeight: "600", border: "none" }}>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {purchases.map((purchase, index) => (
                            <tr key={index}>
                              <td style={{ color: "#2d3748", fontWeight: "500", border: "none" }}>
                                {purchase.id}
                              </td>
                              <td style={{ color: "#2d3748", fontWeight: "600", border: "none" }}>
                                {purchase.item}
                              </td>
                              <td style={{ border: "none" }}>
                                <span style={{
                                  backgroundColor:
                                    purchase.type === "Course" ? "#c6f6d5" :
                                      purchase.type === "Material" ? "#feebc8" :
                                        purchase.type === "Subscription" ? "#e6fffa" : "#f0f4ff",
                                  color:
                                    purchase.type === "Course" ? "#22543d" :
                                      purchase.type === "Material" ? "#744210" :
                                        purchase.type === "Subscription" ? "#234e52" : "#3c366b",
                                  padding: "6px 12px",
                                  borderRadius: "20px",
                                  fontSize: "0.85rem",
                                  fontWeight: "600"
                                }}>
                                  {purchase.type}
                                </span>
                              </td>
                              <td style={{ color: "#718096", border: "none" }}>{purchase.date}</td>
                              <td style={{ color: "#2d3748", fontWeight: "700", border: "none" }}>
                                {purchase.amount}
                              </td>
                              <td style={{ border: "none" }}>
                                <span style={{
                                  backgroundColor:
                                    purchase.status === "Completed" || purchase.status === "Delivered" ? "#c6f6d5" :
                                      purchase.status === "Shipped" || purchase.status === "Active" ? "#feebc8" : "#fed7d7",
                                  color:
                                    purchase.status === "Completed" || purchase.status === "Delivered" ? "#22543d" :
                                      purchase.status === "Shipped" || purchase.status === "Active" ? "#744210" : "#742a2a",
                                  padding: "6px 12px",
                                  borderRadius: "20px",
                                  fontSize: "0.85rem",
                                  fontWeight: "600"
                                }}>
                                  {purchase.status}
                                </span>
                              </td>
                              <td style={{ border: "none" }}>
                                <button style={{
                                  backgroundColor: "#667eea",
                                  color: "white",
                                  border: "none",
                                  padding: "6px 12px",
                                  borderRadius: "6px",
                                  fontSize: "0.85rem",
                                  fontWeight: "600",
                                  cursor: "pointer"
                                }}>
                                  View Details
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}


            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
