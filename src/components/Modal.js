import React, { useEffect } from "react";

export default function Modal({ stage, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0,
        background: "rgba(17,17,17,0.72)",
        backdropFilter: "blur(6px)",
        zIndex: 9000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#F0EDE8",
          border: "1px solid rgba(0,0,0,0.08)",
          borderTop: "4px solid #EC1C24",
          borderRadius: "10px",
          padding: "0",
          maxWidth: "600px",
          width: "100%",
          position: "relative",
          boxShadow: "0 40px 100px rgba(0,0,0,0.22), 0 8px 32px rgba(0,0,0,0.12)",
          animation: "slideUp 0.3s ease",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div style={{
          background: "#111111",
          padding: "24px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <div>
            <p style={{
              fontSize: "9px", letterSpacing: "4px",
              color: "#EC1C24", margin: "0 0 6px",
              fontWeight: "700", textTransform: "uppercase",
              fontFamily: "Rubik, sans-serif",
            }}>
              {stage.subtitle}
            </p>
            <h2 style={{
              fontSize: "20px", fontWeight: "800",
              color: "white", margin: 0,
              fontFamily: "Rubik, sans-serif",
              letterSpacing: "-0.02em",
            }}>
              {stage.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "6px",
              width: "36px", height: "36px",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "rgba(255,255,255,0.5)",
              fontSize: "16px", lineHeight: 1,
              transition: "all 0.2s",
              fontFamily: "Rubik, sans-serif",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#EC1C24";
              e.currentTarget.style.borderColor = "#EC1C24";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.07)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
              e.currentTarget.style.color = "rgba(255,255,255,0.5)";
            }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: "32px" }}>
          <p style={{
            fontSize: "14.5px", lineHeight: "1.9",
            color: "rgba(0,0,0,0.52)",
            margin: "0 0 28px",
            fontWeight: "300",
            fontFamily: "Rubik, sans-serif",
          }}>
            {stage.detailDesc}
          </p>

          {/* Stats */}
          <div style={{
            display: "grid",
            gridTemplateColumns: `repeat(${stage.stats.length}, 1fr)`,
            gap: "1px",
            background: "rgba(0,0,0,0.08)",
            borderRadius: "8px",
            overflow: "hidden",
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}>
            {stage.stats.map((stat, i) => (
              <div key={i} style={{
                background: "#ffffff",
                padding: "20px 14px",
                textAlign: "center",
              }}>
                <div style={{
                  fontSize: "22px",
                  fontWeight: "900",
                  color: "#EC1C24",
                  marginBottom: "6px",
                  fontFamily: "Rubik, sans-serif",
                  letterSpacing: "-0.02em",
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize: "8px",
                  letterSpacing: "2px",
                  color: "rgba(0,0,0,0.35)",
                  textTransform: "uppercase",
                  fontFamily: "Rubik, sans-serif",
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{
          background: "#E8E5DF",
          padding: "14px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(0,0,0,0.07)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect width="20" height="20" rx="3" fill="#EC1C24" />
              <text x="50%" y="56%" dominantBaseline="middle" textAnchor="middle"
                fontFamily="Rubik, sans-serif" fontWeight="900" fontSize="11" fill="white">W</text>
            </svg>
            <span style={{
              fontSize: "9px", letterSpacing: "2px",
              color: "rgba(0,0,0,0.35)",
              textTransform: "uppercase",
              fontFamily: "Rubik, sans-serif", fontWeight: "600",
            }}>
              Wonder Cement
            </span>
          </div>
          <button
            onClick={onClose}
            style={{
              padding: "8px 20px",
              border: "1px solid rgba(0,0,0,0.12)",
              borderRadius: "4px",
              background: "transparent",
              color: "rgba(0,0,0,0.42)",
              fontSize: "9.5px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              cursor: "pointer",
              fontFamily: "Rubik, sans-serif",
              fontWeight: "600",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#EC1C24";
              e.currentTarget.style.color = "#EC1C24";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(0,0,0,0.12)";
              e.currentTarget.style.color = "rgba(0,0,0,0.42)";
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
