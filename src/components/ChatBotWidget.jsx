import React, { useState, useEffect, useRef } from "react";

const ChatBotWidget = () => {
  const [open, setOpen] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [pulse, setPulse] = useState(true);
  const chatPopupRef = useRef(null);
  const chatButtonRef = useRef(null);

  // Auto pulse animation for attention
  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(prev => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Outside click handler to close chat
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Don't close if clicking on chat button
      if (chatButtonRef.current && chatButtonRef.current.contains(event.target)) {
        return;
      }
      
      // Close if clicking outside chat popup
      if (
        open && 
        chatPopupRef.current && 
        !chatPopupRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    // Add event listener
    document.addEventListener("mousedown", handleClickOutside);
    
    // Cleanup
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <>
      {/* Chat Popup */}
      {open && (
        <div
          ref={chatPopupRef}
          style={{
            position: "fixed",
            bottom: "90px",
            right: "20px",
            width: "360px",
            height: "500px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderRadius: "20px",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4)",
            zIndex: 9999,
            overflow: "hidden",
            fontFamily: "'Inter', -apple-system, sans-serif",
            animation: "slideUp 0.3s ease-out"
          }}
        >
          {/* Header with gradient */}
          <div
            style={{
              background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
              color: "#fff",
              padding: "18px 24px",
              fontWeight: "700",
              fontSize: "16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{
                width: "32px",
                height: "32px",
                background: "rgba(255,255,255,0.2)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px"
              }}>
                💬
              </div>
              <span>Chat Support</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                fontSize: "12px",
                opacity: 0.9
              }}>
                <div style={{
                  width: "8px",
                  height: "8px",
                  background: "#10b981",
                  borderRadius: "50%",
                  animation: "pulseDot 2s infinite"
                }} />
                Online
              </div>
              <span
                onClick={() => setOpen(false)}
                style={{ 
                  cursor: "pointer", 
                  fontSize: "20px",
                  width: "30px",
                  height: "30px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.1)",
                  transition: "all 0.2s"
                }}
                onMouseEnter={e => e.target.style.background = "rgba(255,255,255,0.2)"}
                onMouseLeave={e => e.target.style.background = "rgba(255,255,255,0.1)"}
              >
                ×
              </span>
            </div>
          </div>

          {/* Chat Body */}
          <div style={{ 
            height: "calc(100% - 70px)",
            background: "#fff",
            padding: "24px",
            display: "flex",
            flexDirection: "column"
          }}>
            {/* Welcome Message */}
            <div style={{
              alignSelf: "flex-start",
              background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
              padding: "16px",
              borderRadius: "18px 18px 18px 4px",
              maxWidth: "85%",
              marginBottom: "20px",
              border: "1px solid #e2e8f0"
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <div style={{
                  width: "36px",
                  height: "36px",
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  flexShrink: 0
                }}>
                  🤖
                </div>
                <div>
                  <div style={{ fontWeight: "600", color: "#334155", marginBottom: "4px" }}>
                    Hi there! I'm Nova
                  </div>
                  <div style={{ color: "#64748b", lineHeight: "1.5" }}>
                    How can I help you today? Ask me anything about our products, pricing, or support.
                  </div>
                </div>
              </div>
            </div>

            {/* User Message Example */}
            <div style={{
              alignSelf: "flex-end",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "#fff",
              padding: "12px 16px",
              borderRadius: "18px 18px 4px 18px",
              maxWidth: "75%",
              marginBottom: "20px"
            }}>
              <div style={{ lineHeight: "1.5" }}>
                Hello! I need help with pricing
              </div>
              <div style={{ fontSize: "11px", opacity: 0.8, marginTop: "4px", textAlign: "right" }}>
                2 min ago
              </div>
            </div>

            {/* Quick Questions */}
            <div style={{ marginTop: "auto" }}>
              <div style={{ fontSize: "12px", color: "#94a3b8", marginBottom: "12px", fontWeight: "600" }}>
                QUICK QUESTIONS:
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {[
                  { text: "Pricing plans?", color: "#3b82f6" },
                  { text: "Free trial?", color: "#10b981" },
                  { text: "Support hours", color: "#f59e0b" },
                  { text: "Schedule demo", color: "#8b5cf6" }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: "#f8fafc",
                      border: `1px solid ${item.color}20`,
                      padding: "8px 16px",
                      borderRadius: "20px",
                      fontSize: "13px",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      color: "#334155",
                      fontWeight: "500"
                    }}
                    onMouseEnter={e => {
                      e.target.style.background = item.color;
                      e.target.style.color = "#fff";
                      e.target.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={e => {
                      e.target.style.background = "#f8fafc";
                      e.target.style.color = "#334155";
                      e.target.style.transform = "translateY(0)";
                    }}
                  >
                    {item.text}
                  </div>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div style={{
              marginTop: "20px",
              display: "flex",
              gap: "10px",
              paddingTop: "16px",
              borderTop: "1px solid #e2e8f0"
            }}>
              <div style={{
                flex: 1,
                position: "relative",
                background: "#f8fafc",
                borderRadius: "25px",
                border: "2px solid #e2e8f0",
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                padding: "0 16px"
              }}
              onFocus={e => {
                e.currentTarget.style.borderColor = "#667eea";
                e.currentTarget.style.boxShadow = "0 0 0 3px rgba(102, 126, 234, 0.1)";
              }}
              onBlur={e => {
                e.currentTarget.style.borderColor = "#e2e8f0";
                e.currentTarget.style.boxShadow = "none";
              }}
              >
                <input
                  type="text"
                  placeholder="Type your message..."
                  style={{
                    width: "100%",
                    padding: "12px 0",
                    border: "none",
                    background: "transparent",
                    fontSize: "14px",
                    outline: "none",
                    color: "#334155"
                  }}
                />
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "#94a3b8"
                }}>
                  <span style={{ cursor: "pointer", fontSize: "18px" }}>😊</span>
                  <span style={{ cursor: "pointer", fontSize: "18px" }}>📎</span>
                </div>
              </div>
              <button
                style={{
                  width: "48px",
                  height: "48px",
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  border: "none",
                  borderRadius: "50%",
                  color: "#fff",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "20px",
                  transition: "all 0.2s",
                  boxShadow: "0 4px 12px rgba(102, 126, 234, 0.3)"
                }}
                onMouseEnter={e => {
                  e.target.style.transform = "scale(1.1) rotate(5deg)";
                  e.target.style.boxShadow = "0 6px 20px rgba(102, 126, 234, 0.4)";
                }}
                onMouseLeave={e => {
                  e.target.style.transform = "scale(1) rotate(0)";
                  e.target.style.boxShadow = "0 4px 12px rgba(102, 126, 234, 0.3)";
                }}
              >
                ➤
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Button Container */}
      <div
        ref={chatButtonRef}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 9999,
          fontFamily: "'Inter', -apple-system, sans-serif"
        }}
      >
        {/* Hint Text */}
        {showHint && !open && (
          <div
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "#fff",
              padding: "12px 16px",
              borderRadius: "16px",
              boxShadow: "0 10px 25px rgba(102, 126, 234, 0.4)",
              marginBottom: "12px",
              fontSize: "14px",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              animation: "fadeIn 0.3s ease-out, floatHint 3s ease-in-out infinite",
              cursor: "pointer",
              position: "relative"
            }}
            onClick={() => setShowHint(false)}
          >
            {/* Arrow pointer */}
            <div style={{
              position: "absolute",
              bottom: "-8px",
              right: "20px",
              width: "0",
              height: "0",
              borderLeft: "8px solid transparent",
              borderRight: "8px solid transparent",
              borderTop: "8px solid #764ba2"
            }} />
            
            <div style={{
              width: "24px",
              height: "24px",
              background: "rgba(255,255,255,0.2)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "14px"
            }}>
              💬
            </div>
            <span>Need help? Chat with us!</span>
            <span style={{ 
              marginLeft: "auto", 
              opacity: 0.8, 
              fontSize: "18px",
              transition: "all 0.2s"
            }}
            onMouseEnter={e => e.target.style.opacity = "1"}
            onMouseLeave={e => e.target.style.opacity = "0.8"}
            >
              ×
            </span>
          </div>
        )}

        {/* Chat Circle */}
        <div
          onClick={() => {
            setOpen(true);
            setShowHint(false);
          }}
          style={{
            width: "70px",
            height: "70px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 15px 35px rgba(102, 126, 234, 0.4)",
            fontSize: "32px",
            position: "relative",
            transition: "all 0.3s",
            transform: pulse ? "scale(1)" : "scale(1.05)"
          }}
          onMouseEnter={e => {
            e.target.style.transform = "scale(1.1)";
            e.target.style.boxShadow = "0 20px 40px rgba(102, 126, 234, 0.6)";
          }}
          onMouseLeave={e => {
            e.target.style.transform = pulse ? "scale(1)" : "scale(1.05)";
            e.target.style.boxShadow = "0 15px 35px rgba(102, 126, 234, 0.4)";
          }}
        >
          {/* Pulse Ring Effect */}
          <div
            style={{
              position: "absolute",
              top: "0",
              left: "0",
              right: "0",
              bottom: "0",
              border: "2px solid rgba(102, 126, 234, 0.3)",
              borderRadius: "50%",
              animation: "pulse 2s infinite"
            }}
          />
          
          {/* Chat Icon */}
          <div style={{
            width: "44px",
            height: "44px",
            background: "rgba(255,255,255,0.2)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(5px)",
            transition: "transform 0.3s"
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z" fill="white"/>
            </svg>
          </div>
          
          {/* Notification Badge */}
          <div style={{
            position: "absolute",
            top: "-5px",
            right: "-5px",
            width: "24px",
            height: "24px",
            background: "#ef4444",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: "12px",
            fontWeight: "bold",
            boxShadow: "0 4px 8px rgba(239, 68, 68, 0.3)",
            animation: "bounce 2s infinite"
          }}>
            3
          </div>
        </div>
      </div>

      {/* Add CSS Animations */}
      <style>
        {`
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes pulse {
            0% {
              transform: scale(1);
              opacity: 1;
            }
            50% {
              transform: scale(1.1);
              opacity: 0.5;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }

          @keyframes floatHint {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-5px);
            }
          }

          @keyframes pulseDot {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.5;
            }
          }

          @keyframes bounce {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-5px);
            }
          }

          /* Add backdrop overlay when chat is open */
          ${open ? `
            body::after {
              content: '';
              position: fixed;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: rgba(0, 0, 0, 0.1);
              z-index: 9998;
              animation: fadeInOverlay 0.3s ease-out;
            }
            
            @keyframes fadeInOverlay {
              from {
                opacity: 0;
              }
              to {
                opacity: 1;
              }
            }
          ` : ''}
        `}
      </style>
    </>
  );
};

export default ChatBotWidget;