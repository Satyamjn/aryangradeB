import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Mocktest = () => {
  const [timeLeft, setTimeLeft] = useState(60 * 60); // 60 minutes in seconds
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [testSubmitted, setTestSubmitted] = useState(false);
  const totalQuestions = 20;
const [showResult, setShowResult] = useState(false);

  const navigate = useNavigate();

  // Timer effect
  useEffect(() => {
    if (timeLeft <= 0 || testSubmitted) {
      if (timeLeft <= 0 && !testSubmitted) {
        setTestSubmitted(true);
      }
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, testSubmitted]);


  // Format time display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle answer selection
  const handleAnswerSelect = (questionId, answer) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionId]: answer
    });
  };

  // Question navigation
  const goToQuestion = (questionNumber) => {
    if (questionNumber >= 1 && questionNumber <= totalQuestions) {
      setCurrentQuestion(questionNumber);
    }
  };

  // Submit test
  const handleSubmitTest = () => {
    setTestSubmitted(true);
    setShowResult(true);
  };


  // Calculate score
  const calculateScore = () => {
    let score = 0;
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        score += 5; // 5 marks per question
      }
    });
    return score;
  };

  // Generate question numbers for navigation
  const questionNumbers = Array.from({ length: totalQuestions }, (_, i) => i + 1);

  // Sample questions data
  const questions = [
    { id: 1, text: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Rome"], correctAnswer: "Paris" },
    { id: 2, text: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correctAnswer: "Mars" },
    { id: 3, text: "What is the chemical symbol for Gold?", options: ["Go", "Gd", "Au", "Ag"], correctAnswer: "Au" },
    { id: 4, text: "Who painted the Mona Lisa?", options: ["Vincent Van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"], correctAnswer: "Leonardo da Vinci" },
    { id: 5, text: "Which gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], correctAnswer: "Carbon Dioxide" },
    { id: 6, text: "What is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correctAnswer: "Pacific" },
    { id: 7, text: "Who invented the light bulb?", options: ["Nikola Tesla", "Thomas Edison", "Alexander Bell", "Newton"], correctAnswer: "Thomas Edison" },
    { id: 8, text: "What is the hardest natural substance?", options: ["Iron", "Gold", "Diamond", "Silver"], correctAnswer: "Diamond" },
    { id: 9, text: "Which continent is the Sahara Desert located in?", options: ["Asia", "Africa", "Australia", "Europe"], correctAnswer: "Africa" },
    { id: 10, text: "How many planets are there in the solar system?", options: ["7", "8", "9", "10"], correctAnswer: "8" },
    { id: 11, text: "What is the boiling point of water?", options: ["90°C", "95°C", "100°C", "110°C"], correctAnswer: "100°C" },
    { id: 12, text: "Who is known as the Father of Computers?", options: ["Alan Turing", "Charles Babbage", "Bill Gates", "Steve Jobs"], correctAnswer: "Charles Babbage" },
    { id: 13, text: "Which country invented paper?", options: ["India", "China", "Egypt", "Greece"], correctAnswer: "China" },
    { id: 14, text: "What is the largest mammal?", options: ["Elephant", "Blue Whale", "Giraffe", "Shark"], correctAnswer: "Blue Whale" },
    { id: 15, text: "Which organ pumps blood in the human body?", options: ["Brain", "Lungs", "Heart", "Kidney"], correctAnswer: "Heart" },
    { id: 16, text: "Which language is used for web apps?", options: ["Python", "Java", "JavaScript", "C++"], correctAnswer: "JavaScript" },
    { id: 17, text: "What is the square root of 64?", options: ["6", "7", "8", "9"], correctAnswer: "8" },
    { id: 18, text: "Which metal is liquid at room temperature?", options: ["Iron", "Mercury", "Aluminium", "Copper"], correctAnswer: "Mercury" },
    { id: 19, text: "What is the national animal of India?", options: ["Lion", "Elephant", "Tiger", "Leopard"], correctAnswer: "Tiger" },
    { id: 20, text: "Which vitamin is produced when skin is exposed to sunlight?", options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], correctAnswer: "Vitamin D" },
  ];

  // Calculate answered questions count
  const answeredCount = Object.keys(selectedAnswers).length;

  // Progress percentage
  const progressPercentage = (answeredCount / totalQuestions) * 100;
  const score = calculateScore();
  const maxScore = totalQuestions * 5;
  const accuracy = Math.round((score / maxScore) * 100);


  return (
    <div className="mock-test-container">
      {/* Custom CSS */}
      <style jsx>{`
        .mock-test-container {
          background: linear-gradient(135deg, #f0f4f8 0%, #d9e2ec 100%);
          min-height: 100vh;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          padding: 0.5rem;
        }
        
        /* Glass Card Effect */
        .glass-card {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 16px;
          box-shadow: 0 8px 32px rgba(31, 38, 135, 0.08);
        }
        
        /* Question Card */
        .question-card {
          border-left: 5px solid #6366f1;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .question-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(99, 102, 241, 0.1);
        }
        
        /* Option Cards */
        .option-card {
          background: #f8fafc;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          transition: all 0.2s ease;
          cursor: pointer;
          padding: 0.75rem;
        }
        
        .option-card:hover {
          background: #f1f5f9;
          border-color: #cbd5e1;
          transform: translateX(4px);
        }
        
        .option-card.selected {
          background: linear-gradient(135deg, #e0e7ff 0%, #ede9fe 100%);
          border-color: #818cf8;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.15);
        }
        
        /* Custom Radio */
        .custom-radio {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid #94a3b8;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        
        .custom-radio.checked {
          border-color: #6366f1;
          background: #6366f1;
        }
        
        .custom-radio.checked span {
          width: 8px;
          height: 8px;
          background: white;
          border-radius: 50%;
        }
        
        /* Question Number Buttons */
        .question-number-btn {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          font-weight: 600;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          border: none;
          flex-shrink: 0;
        }
        
        .question-number-btn.current {
          transform: scale(1.08);
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
        }
        
        /* Timer Styles */
        .timer-circle {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
        }
        
        .timer-progress-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          transform: rotate(-90deg);
        }
        
        .timer-progress-circle {
          transition: stroke-dashoffset 1s linear;
        }
        
        .timer-text {
          position: relative;
          z-index: 2;
          text-align: center;
        }
        
        /* Pulse Animation */
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        
        .pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        
        /* Float Animation */
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        
        .floating {
          animation: float 6s ease-in-out infinite;
        }
        
        /* Shimmer Effect */
        .shimmer {
          background: linear-gradient(90deg, 
            rgba(255,255,255,0) 0%, 
            rgba(255,255,255,0.4) 50%, 
            rgba(255,255,255,0) 100%);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        /* Button Styles */
        .btn-elegant {
          border-radius: 10px;
          font-weight: 500;
          padding: 0.5rem 1.25rem;
          transition: all 0.3s ease;
          border: none;
        }
        
        .btn-elegant:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0,0,0,0.1);
        }
        
        /* Text Sizes */
        .text-sm {
          font-size: 0.875rem;
        }
        
        .text-xs {
          font-size: 0.75rem;
        }
        
        .text-lg {
          font-size: 1.125rem;
        }
        
        .text-xl {
          font-size: 1.25rem;
        }
        
        .text-2xl {
          font-size: 1.5rem;
        }
        
        /* Custom Shadows */
        .shadow-soft {
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        
        .shadow-medium {
          box-shadow: 0 8px 24px rgba(0,0,0,0.08);
        }
        
        .shadow-hard {
          box-shadow: 0 12px 32px rgba(0,0,0,0.12);
        }
      `}</style>

      <div className="container-fluid py-3">
        <div className="container">
          {/* ===== Header ===== */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center p-3 mb-4 rounded-3 shadow-hard position-relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white'
            }}
          >
            {/* Background Pattern */}
            <div className="position-absolute top-0 start-0 w-100 h-100 opacity-10">
              <div className="floating" style={{ position: 'absolute', top: '20px', right: '30px', fontSize: '3rem' }}>
                <i className="bi bi-journal-text"></i>
              </div>
              <div className="floating" style={{ position: 'absolute', bottom: '20px', left: '30px', fontSize: '2.5rem', animationDelay: '1s' }}>
                <i className="bi bi-pencil-square"></i>
              </div>
            </div>

            <h1 className="text-xl fw-bold mb-2 position-relative">MOCK TEST PLATFORM</h1>
            <p className="text-sm opacity-90 mb-2 position-relative">Simulated Exam Environment • Real-time Evaluation • Detailed Analytics</p>

            <div className="d-flex justify-content-center flex-wrap gap-2 mt-3 position-relative">
              <span className="badge bg-white text-primary px-3 py-1 rounded-pill text-xs">
                <i className="bi bi-check-circle me-1"></i> Instant Results
              </span>
              <span className="badge bg-white text-primary px-3 py-1 rounded-pill text-xs">
                <i className="bi bi-graph-up me-1"></i> Performance Tracking
              </span>
              <span className="badge bg-white text-primary px-3 py-1 rounded-pill text-xs">
                <i className="bi bi-clock-history me-1"></i> Time Management
              </span>
            </div>
          </motion.div>

          {/* ===== Main Layout ===== */}
          <div className="row g-4">
            {/* ===== Left Column - Stats & Timer ===== */}
            <div className="col-lg-4">
              {/* ===== Stats Row ===== */}
              <div className="row g-2 mb-3">
                {[
                  {
                    label: "Total Questions",
                    value: totalQuestions,
                    icon: "bi-journal-text",
                    color: "primary",
                    gradient: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)"
                  },
                  {
                    label: "Answered",
                    value: answeredCount,
                    icon: "bi-check-circle",
                    color: "success",
                    gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)"
                  },
                  {
                    label: "Progress",
                    value: `${Math.round(progressPercentage)}%`,
                    icon: "bi-bar-chart",
                    color: "info",
                    gradient: "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)"
                  }
                ].map((item, index) => (
                  <div className="col-lg-6 col-md-6 col-sm-6" key={index}>
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08 }}
                      className="glass-card p-3 rounded-3 mb-2"
                    >
                      <div className="d-flex align-items-center">
                        <div
                          className="rounded-3 d-flex align-items-center justify-content-center me-2"
                          style={{
                            width: "36px",
                            height: "42px",
                            background: item.gradient,
                            color: "white"
                          }}
                        >
                          <i className={`bi ${item.icon} fs-6`}></i>
                        </div>

                        <div>
                          <small className="text-muted d-block" style={{ fontSize: "11px" }}>
                            {item.label}
                          </small>
                          <h6 className="fw-bold mb-0">{item.value}</h6>
                        </div>
                      </div>

                      {item.label === "Progress" && (
                        <div className="mt-2">
                          <div className="progress" style={{ height: "3px" }}>
                            <motion.div
                              className={`progress-bar bg-${item.color}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${progressPercentage}%` }}
                              transition={{ duration: 0.8 }}
                            />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </div>
                ))}
              </div>

              {/* ===== Timer Card ===== */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="shadow position-relative overflow-hidden"
                style={{
                  borderRadius: "18px",
                  background: "rgba(255,255,255,0.75)",
                  backdropFilter: "blur(10px)"
                }}
              >
                {/* Soft Background Glow */}
                <div
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    background:
                      timeLeft > 1500
                        ? "linear-gradient(135deg,#22c55e,#06b6d4)"
                        : timeLeft > 600
                          ? "linear-gradient(135deg,#facc15,#f97316)"
                          : "linear-gradient(135deg,#ef4444,#b91c1c)",
                    opacity: 0.08
                  }}
                />

                <div className="p-2 position-relative">
                  {/* Header */}
                  <div className="text-center mb-1">
                    <div className="d-flex justify-content-center align-items-center gap-1">
                      <i className="bi bi-alarm" style={{ color: "#6366f1" }} />
                      <h6 className="fw-bold mb-0" style={{ fontSize: "0.8rem" }}>
                        EXAM TIMER
                      </h6>
                    </div>
                    <small className="text-muted" style={{ fontSize: "0.65rem" }}>
                      Manage your time wisely
                    </small>
                  </div>

                  {/* ===== Circular Timer ===== */}
                  <div className="d-flex justify-content-center my-2 position-relative">
                    <svg width="110" height="110" viewBox="0 0 100 100">
                      {/* Gradient Definitions */}
                      <defs>
                        <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          {timeLeft > 1500 ? (
                            <>
                              <stop offset="0%" stopColor="#22c55e" />
                              <stop offset="100%" stopColor="#06b6d4" />
                            </>
                          ) : timeLeft > 600 ? (
                            <>
                              <stop offset="0%" stopColor="#facc15" />
                              <stop offset="100%" stopColor="#f97316" />
                            </>
                          ) : (
                            <>
                              <stop offset="0%" stopColor="#ef4444" />
                              <stop offset="100%" stopColor="#b91c1c" />
                            </>
                          )}
                        </linearGradient>
                      </defs>

                      {/* Background Ring */}
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth="5"
                      />

                      {/* Progress Ring */}
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="url(#timerGradient)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray="264"
                        initial={{ strokeDashoffset: 264 }}
                        animate={{
                          strokeDashoffset: 264 - (264 * timeLeft) / 3600
                        }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        transform="rotate(-90 50 50)"
                      />
                    </svg>

                    {/* Timer Text */}
                    <div
                      className="position-absolute top-50 start-50 translate-middle text-center"
                    >
                      <motion.div
                        key={timeLeft}
                        initial={{ scale: 1.15 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className={`fw-bold ${timeLeft > 1500
                          ? "text-success"
                          : timeLeft > 600
                            ? "text-warning"
                            : "text-danger"
                          }`}
                        style={{
                          fontSize: "1 rem",
                          fontFamily: "monospace"
                        }}
                      >
                        {formatTime(timeLeft)}
                      </motion.div>
                      <small className="text-muted" style={{ fontSize: "0.5rem" }}>
                        {timeLeft > 1500
                          ? "Good Pace"
                          : timeLeft > 600
                            ? "Hurry Up"
                            : "Almost Over"}
                      </small>
                    </div>
                  </div>
                </div>
              </motion.div>



              {/* ===== Question Palette ===== */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="shadow position-relative overflow-hidden mt-2"
                style={{
                  borderRadius: "18px",
                  background: "rgba(255,255,255,0.8)",
                  backdropFilter: "blur(10px)"
                }}
              >
                {/* Soft Background */}
                <div
                  className="position-absolute top-0 start-0 w-100 h-100"
                  style={{
                    background: "linear-gradient(135deg,#6366f1,#22c55e)",
                    opacity: 0.05
                  }}
                />

                {/* Header */}
                <div className="px-3 py-2 border-bottom position-relative">
                  <div className="d-flex align-items-center justify-content-between">
                    <h6
                      className="fw-bold mb-0 d-flex align-items-center"
                      style={{ fontSize: "0.8rem" }}
                    >
                      <i className="bi bi-grid-3x3-gap-fill text-primary me-2"></i>
                      Question Navigator
                    </h6>

                    <span
                      className="badge rounded-pill"
                      style={{
                        background: "linear-gradient(135deg,#6366f1,#4f46e5)",
                        fontSize: "0.65rem"
                      }}
                    >
                      {answeredCount}/{totalQuestions}
                    </span>
                  </div>
                </div>

                {/* Question Numbers */}
                <div className="p-2 position-relative">
                  <div className="row row-cols-5 g-2 mb-2">
                    {questionNumbers.map((num) => {
                      const isAnswered = selectedAnswers[num];
                      const isCurrent = currentQuestion === num;

                      let style = {
                        background: "#f1f5f9",
                        color: "#1f2937"
                      };

                      if (isAnswered) {
                        style = {
                          background: "linear-gradient(135deg,#22c55e,#16a34a)",
                          color: "#fff"
                        };
                      } else if (isCurrent) {
                        style = {
                          background: "linear-gradient(135deg,#facc15,#f97316)",
                          color: "#1f2937",
                          boxShadow: "0 0 0 2px rgba(250,204,21,0.5)"
                        };
                      }

                      return (
                        <div className="col" key={num}>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => goToQuestion(num)}
                            className="btn w-100 fw-bold"
                            style={{
                              ...style,
                              borderRadius: "10px",
                              fontSize: "0.75rem",
                              padding: "6px 0",
                              border: "none"
                            }}
                          >
                            {num}
                          </motion.button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Legend */}
                  <div
                    className="d-flex justify-content-between px-1"
                    style={{ fontSize: "0.65rem" }}
                  >
                    <div className="d-flex align-items-center">
                      <span
                        className="me-1"
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          background: "linear-gradient(135deg,#22c55e,#16a34a)"
                        }}
                      ></span>
                      <span className="text-muted">Answered</span>
                    </div>

                    <div className="d-flex align-items-center">
                      <span
                        className="me-1"
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          background: "linear-gradient(135deg,#facc15,#f97316)"
                        }}
                      ></span>
                      <span className="text-muted">Current</span>
                    </div>

                    <div className="d-flex align-items-center">
                      <span
                        className="me-1"
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          background: "#e5e7eb",
                          border: "1px solid #cbd5f5"
                        }}
                      ></span>
                      <span className="text-muted">Unvisited</span>
                    </div>
                  </div>
                </div>
              </motion.div>



            </div>

            {/* ===== Right Column - Main Content ===== */}
            <div className="col-lg-8">
              {/* Question Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="glass-card question-card shadow-medium p-0 overflow-hidden"
              >
                {/* Question Header */}
                <div className="p-3" style={{
                  background: 'linear-gradient(90deg, #f8fafc 0%, #f1f5f9 100%)',
                  borderBottom: '1px solid #e2e8f0'
                }}>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">
                      <span
                        className="badge rounded-pill px-3 py-1 me-3"
                        style={{
                          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                          color: 'white'
                        }}
                      >
                        Q{currentQuestion}
                      </span>
                      <div>
                        <h6 className="fw-bold mb-0 text-sm">General Knowledge</h6>
                        <small className="text-muted text-xs">Multiple Choice • Single Correct</small>
                      </div>
                    </div>
                    <div className="d-flex align-items-center">
                      <span className="badge bg-warning bg-opacity-10 text-warning px-2 py-1 me-2 rounded-pill text-xs">
                        <i className="bi bi-star-fill me-1"></i> 5 Marks
                      </span>
                    </div>
                  </div>
                </div>

                {/* Question Body */}
                <div className="p-3">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentQuestion}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h5 className="fw-bold mb-3 text-lg" style={{ lineHeight: 1.4 }}>
                        {questions[currentQuestion - 1]?.text}
                      </h5>

                      <small className="text-muted fw-semibold d-block mb-2 text-xs">SELECT THE CORRECT OPTION:</small>

                      <div className="options-container">
                        {questions[currentQuestion - 1]?.options.map((opt, i) => {
                          const isSelected = selectedAnswers[currentQuestion] === opt;
                          const optionLetters = ["A", "B", "C", "D"];

                          return (
                            <motion.div
                              key={opt}
                              whileHover={{ scale: 1.01 }}
                              whileTap={{ scale: 0.98 }}
                              className={`option-card mb-2 ${isSelected ? "selected" : ""}`}
                              onClick={() => handleAnswerSelect(currentQuestion, opt)}
                            >
                              <div className="d-flex align-items-center">
                                <div className={`custom-radio ${isSelected ? "checked" : ""} me-3`}>
                                  <span></span>
                                </div>

                                <div
                                  className="rounded-2 px-2 py-1 me-3 d-flex align-items-center justify-content-center"
                                  style={{
                                    width: '28px',
                                    height: '28px',
                                    background: isSelected ? '#6366f1' : '#f1f5f9',
                                    color: isSelected ? 'white' : '#64748b'
                                  }}
                                >
                                  <span className="fw-bold text-xs">{optionLetters[i]}</span>
                                </div>

                                <span className="fw-medium text-sm flex-grow-1">{opt}</span>

                                {isSelected && (
                                  <motion.i
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="bi bi-check-circle-fill text-success ms-2"
                                    style={{ fontSize: '1.1rem' }}
                                  />
                                )}
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>

                      {/* Navigation Buttons */}
                      <div className="d-flex justify-content-between mt-4 pt-3 border-top">
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          className="btn-elegant btn-outline-primary text-sm"
                          disabled={currentQuestion === 1}
                          onClick={() => goToQuestion(currentQuestion - 1)}
                        >
                          <i className="bi bi-chevron-left me-1"></i> Previous
                        </motion.button>

                        <div className="d-flex gap-2">
                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="btn-elegant btn-outline-secondary text-sm"
                            onClick={() => handleAnswerSelect(currentQuestion, null)}
                          >
                            <i className="bi bi-x-circle me-1"></i> Clear
                          </motion.button>

                          {currentQuestion === totalQuestions ? (
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="btn-elegant btn-success text-sm"
                              onClick={handleSubmitTest}
                            >
                              <i className="bi bi-send-check me-1"></i> Submit Test
                            </motion.button>
                          ) : (
                            <motion.button
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.97 }}
                              className="btn-elegant btn-primary text-sm"
                              onClick={() => goToQuestion(currentQuestion + 1)}
                            >
                              Next <i className="bi bi-chevron-right ms-1"></i>
                            </motion.button>
                          )}

                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>


            </div>
          </div>
        </div>
      </div>
      {/* ===== Result Popup ===== */}
      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
            style={{
              background: "rgba(0,0,0,0.6)",
              zIndex: 1050
            }}
          >
            <motion.div
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="glass-card p-4 text-center"
              style={{ width: "360px", borderRadius: "20px" }}
            >
              {/* Icon */}
              <div
                className="mx-auto mb-3 d-flex align-items-center justify-content-center"
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#22c55e,#16a34a)",
                  color: "white",
                  fontSize: "2rem"
                }}
              >
                <i className="bi bi-award-fill"></i>
              </div>

              <h5 className="fw-bold mb-1">Test Completed 🎉</h5>
              <p className="text-muted text-sm mb-3">
                Here is your performance summary
              </p>

              {/* Stats */}
              <div className="row g-2 mb-3">
                <div className="col-4">
                  <div className="p-2 rounded bg-light">
                    <small className="text-muted d-block">Score</small>
                    <strong>{score}/{maxScore}</strong>
                  </div>
                </div>
                <div className="col-4">
                  <div className="p-2 rounded bg-light">
                    <small className="text-muted d-block">Attempted</small>
                    <strong>{answeredCount}</strong>
                  </div>
                </div>
                <div className="col-4">
                  <div className="p-2 rounded bg-light">
                    <small className="text-muted d-block">Accuracy</small>
                    <strong>{accuracy}%</strong>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="d-flex gap-2">
                <button
                  className="btn btn-outline-secondary w-50"
                  onClick={() => setShowResult(false)}
                >
                  Review
                </button>

                <button
                  className="btn btn-success w-50"
                  onClick={() => window.location.href = "/coursedetails"}
                >
                  Go to Course
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Bootstrap Icons */}
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.css"
      />
    </div>
  );
};

export default Mocktest;