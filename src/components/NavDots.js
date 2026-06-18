import React, { useState } from "react";
import { stages } from "../data/stages";

export default function NavDots({ activeIndex, onDotClick }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{
      position: "fixed",
      right: "28px",
      top: "50%",
      transform: "translateY(-50%)",
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      zIndex: 1000,
    }}>
      {stages.map((stage, i) => {
        const isActive = i === activeIndex;
        const isHovered = hovered === i;

        return (
          <button
            key={stage.id}
            onClick={() => onDotClick(i)}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            title={stage.title}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "5px 0",
              flexDirection: "row-reverse",
            }}
          >
            {/* Label — slides in on hover or active */}
            <div style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              overflow: "hidden",
              maxWidth: isActive || isHovered ? "140px" : "0px",
              opacity: isActive || isHovered ? 1 : 0,
              transition: "max-width 0.35s cubic-bezier(0.22,1,0.36,1), opacity 0.25s ease",
              whiteSpace: "nowrap",
            }}>
              <span style={{
                fontSize: "7.5px",
                letterSpacing: "3px",
                color: isActive ? "#EC1C24" : "rgba(0,0,0,0.35)",
                textTransform: "uppercase",
                fontFamily: "Rubik, sans-serif",
                fontWeight: "600",
                lineHeight: 1,
                marginBottom: "3px",
              }}>
                {stage.subtitle}
              </span>
              <span style={{
                fontSize: "10px",
                color: isActive ? "#111111" : "rgba(0,0,0,0.45)",
                fontFamily: "Rubik, sans-serif",
                fontWeight: isActive ? "700" : "400",
                lineHeight: 1.2,
              }}>
                {stage.title}
              </span>
            </div>

            {/* Dot */}
            <div style={{
              width: isActive ? "8px" : "5px",
              height: isActive ? "8px" : "5px",
              borderRadius: "50%",
              flexShrink: 0,
              background: isActive ? "#EC1C24" : isHovered ? "rgba(236,28,36,0.45)" : "rgba(0,0,0,0.18)",
              boxShadow: isActive ? "0 0 8px rgba(236,28,36,0.55)" : "none",
              transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
            }} />
          </button>
        );
      })}
    </div>
  );
}
