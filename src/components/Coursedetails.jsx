

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Coursedetails = () => {
  const [activeTab, setActiveTab] = useState("mockTests");
const navigate=useNavigate();
  const [showResult, setShowResult] = useState(false);

const masterclassVideos = [
  {
    id: 1,
    title: "RBI Grade B Phase II – Complete Syllabus Overview",
    duration: "18 min",
    teacher: "By Expert Faculty",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: 2,
    title: "Economic & Social Issues – Important Topics Strategy",
    duration: "22 min",
    teacher: "By RBI Mentor",
    thumbnail: "https://img.youtube.com/vi/9bZkp7q19f0/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=9bZkp7q19f0",
  },
  {
    id: 3,
    title: "Finance & Management – Scoring Topics Explained",
    duration: "25 min",
    teacher: "By Subject Expert",
    thumbnail: "https://img.youtube.com/vi/3tmd-ClpJxA/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=3tmd-ClpJxA",
  },
  {
    id: 4,
    title: "Descriptive Answer Writing – Best Practices",
    duration: "20 min",
    teacher: "By Senior Faculty",
    thumbnail: "https://img.youtube.com/vi/l482T0yNkeo/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=l482T0yNkeo",
  },
];
const performanceData = {
  testsAttempted: 5,
  avgScore: 68,
  bestScore: 82,
  accuracy: 74,
  timeSpent: "6h 20m",
  strengths: ["Finance & Management", "ESI – Static Topics"],
  weaknesses: ["Descriptive Writing", "Current Affairs"],
};


  return (
    <div className="container my-4">
      {/* ===== Breadcrumb ===== */}
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb bg-light px-3 py-2 rounded-3 small">
          <li className="breadcrumb-item">
            <a href="#" className="text-decoration-none">
              Home
            </a>
          </li>
          <li className="breadcrumb-item">Free Mock Tests</li>
          <li className="breadcrumb-item">RBI Mock Tests</li>
          <li className="breadcrumb-item active">
            RBI Grade B Phase 2 Mock Test 2026
          </li>
        </ol>
      </nav>

      {/* ===== Header ===== */}
      <div className="card shadow-sm border-0 mb-3">
        <div className="card-body">
          <div className="row align-items-center">
            <div className="col-md-9">
              <h3 className="fw-semibold mb-1">
                RBI Grade B Phase 2 Mock Test 2026
              </h3>
              <p className="text-muted small mb-2">
                Online Test Series with Detailed Performance Analysis
              </p>

              <div className="d-flex align-items-center gap-2 small mb-2">
                <span className="badge bg-success">4.6 ★</span>
                <span className="text-muted">(2,89,592 Ratings)</span>
                <span className="badge bg-secondary">Verified</span>
              </div>

              <div className="d-flex flex-wrap gap-3 small text-muted">
                <span>Total Tests: 2</span>
                <span>Language: English, Hindi</span>
                <span>Updated: Mar 2026</span>
              </div>
            </div>

            <div className="col-md-3 text-md-end mt-3 mt-md-0">
              <div className="fw-semibold text-primary small">
                12,548 Enrolled This Month
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Featured Mock ===== */}
      <div className="card shadow-sm border-0 mb-3">
        <div className="card-body">
          <h6 className="fw-semibold mb-2 text-primary">
            Featured Mock Test
          </h6>

          <div className="d-flex justify-content-between align-items-start flex-wrap">
            <div>
              <h6 className="fw-semibold mb-1">
                RBI Grade B Phase II FM Mock Test 1
                <span className="badge bg-warning text-dark ms-2">Moderate</span>
              </h6>
              <p className="small text-muted mb-2">
                Objective + Descriptive Test with Solutions
              </p>

              <div className="d-flex gap-3 small text-muted">
                <span>30 Min</span>
                <span>30 Qs</span>
                <span>50 Marks</span>
              </div>
            </div>

            <div className="mt-3 mt-md-0">
              <button className="btn btn-sm btn-primary px-3" onClick={(()=>{navigate("/mocktests")})}>
                Attempt Now
              </button>
              <div className="small text-muted mt-1">Free Access</div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Tabs ===== */}
      <div className="card border-0 shadow-sm mb-3">
        <ul className="nav nav-tabs small px-3 pt-2">
          {[
            { key: "mockTests", label: "Mock Tests" },
            { key: "masterclass", label: "Masterclass" },
  { key: "analysis", label: "Performance Analysis" },
          ].map((tab) => (
            <li className="nav-item" key={tab.key}>
              <button
                className={`nav-link ${
                  activeTab === tab.key ? "active" : ""
                }`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="card-body">
          {activeTab === "mockTests" && (
            <div className="card border shadow-sm">
              <div className="card-body">
                <h6 className="fw-semibold mb-2">
                  RBI Grade B Phase II ESI Mock Test 1
                </h6>
                <p className="small text-muted mb-2">
                  Economic & Social Issues with Descriptive Section
                </p>

                <div className="d-flex justify-content-between align-items-center">
                  <div className="small text-muted">
                    30 Min • 30 Qs • 50 Marks
                  </div>
                  <button className="btn btn-outline-primary btn-sm"
                  onClick={(()=>{navigate("/mocktests")})}>
                    Start Test
                  </button>
                </div>
              </div>
            </div>
          )}

         {activeTab === "masterclass" && (
  <div className="row g-3">
    {masterclassVideos.map((video) => (
      <div className="col-lg-3 col-md-4 col-sm-6" key={video.id}>
        <div className="card h-100 shadow-sm border">
          <div className="position-relative">
            <img
              src={video.thumbnail}
              alt={video.title}
              className="card-img-top"
              style={{ height: "160px", objectFit: "cover" }}
            />
            <span
              className="badge bg-dark position-absolute"
              style={{ bottom: 8, right: 8 }}
            >
              {video.duration}
            </span>
          </div>

          <div className="card-body d-flex flex-column">
            <h6 className="fw-semibold small mb-1">
              {video.title}
            </h6>

            <p className="text-muted small mb-3">
              {video.teacher}
            </p>

            <a
              href={video.link}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-outline-primary mt-auto"
            >
              ▶ Watch Now
            </a>
          </div>
        </div>
      </div>
    ))}
  </div>
)}


         {activeTab === "analysis" && (
  <>
    {/* ===== Summary Cards ===== */}
    <div className="row g-3 mb-4">
      <div className="col-md-3 col-sm-6">
        <div className="card text-center border shadow-sm">
          <div className="card-body">
            <h6 className="small text-muted mb-1">Tests Attempted</h6>
            <h4 className="fw-semibold mb-0">
              {performanceData.testsAttempted}
            </h4>
          </div>
        </div>
      </div>

      <div className="col-md-3 col-sm-6">
        <div className="card text-center border shadow-sm">
          <div className="card-body">
            <h6 className="small text-muted mb-1">Average Score</h6>
            <h4 className="fw-semibold mb-0">
              {performanceData.avgScore}%
            </h4>
          </div>
        </div>
      </div>

      <div className="col-md-3 col-sm-6">
        <div className="card text-center border shadow-sm">
          <div className="card-body">
            <h6 className="small text-muted mb-1">Best Score</h6>
            <h4 className="fw-semibold mb-0">
              {performanceData.bestScore}%
            </h4>
          </div>
        </div>
      </div>

      <div className="col-md-3 col-sm-6">
        <div className="card text-center border shadow-sm">
          <div className="card-body">
            <h6 className="small text-muted mb-1">Accuracy</h6>
            <h4 className="fw-semibold mb-0">
              {performanceData.accuracy}%
            </h4>
          </div>
        </div>
      </div>
    </div>

    {/* ===== Strengths & Weakness ===== */}
    <div className="row g-3">
      <div className="col-md-6">
        <div className="card border shadow-sm h-100">
          <div className="card-body">
            <h6 className="fw-semibold mb-2 text-success">
              Strength Areas
            </h6>
            <ul className="small text-muted mb-0">
              {performanceData.strengths.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="col-md-6">
        <div className="card border shadow-sm h-100">
          <div className="card-body">
            <h6 className="fw-semibold mb-2 text-danger">
              Improvement Areas
            </h6>
            <ul className="small text-muted mb-0">
              {performanceData.weaknesses.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>

    {/* ===== Recommendation ===== */}
    <div className="alert alert-light border small mt-4">
      👉 Based on your performance, we recommend focusing more on
      <strong> Descriptive Writing</strong> and attempting
      <strong> Masterclass videos</strong> for weak areas.
    </div>
  </>
)}

        </div>
      </div>

      {/* ===== Other Tests ===== */}
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <h6 className="fw-semibold mb-3">
            Other Mock Tests You May Like
          </h6>

          <div className="row g-3">
            {[
              "RBI Grade B Phase I",
              "RBI Assistant Prelims",
              "RBI Assistant Mains",
              "RBI Office Attendant",
            ].map((item, index) => (
              <div className="col-md-3 col-sm-6" key={index}>
                <div className="card h-100 border">
                  <div className="card-body">
                    <h6 className="small fw-semibold mb-1">{item}</h6>
                    <p className="small text-muted mb-2">
                      Multiple Tests Available
                    </p>
                    <button className="btn btn-sm btn-outline-secondary w-100">
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== Footer Note ===== */}
      <div className="alert alert-light small mt-3">
        All mock tests include detailed solutions and performance insights.
      </div>
    </div>
  );
};

export default Coursedetails;
