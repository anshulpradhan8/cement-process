import React from "react";
import "./App.css";
import { stages } from "./data/stages";
import Hero from "./components/Hero";
import ProcessSection from "./components/ProcessSection";
import ProgressBar from "./components/ProgressBar";

export default function App() {
  return (
    <>
      <ProgressBar />

      <Hero />

      {stages.map((stage, i) => (
        <div key={stage.id} id={`stage-${i}`}>
          <ProcessSection stage={stage} />
        </div>
      ))}

      {/* Footer */}
      <div style={{
        background: "#111111",
        padding: "80px 48px 64px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Red top border */}
        <div style={{
          position: "absolute", top: 0, left: "50%",
          transform: "translateX(-50%)",
          width: "64px", height: "3px",
          background: "#EC1C24", borderRadius: "0 0 3px 3px",
        }} />

        {/* Watermark */}
        <div style={{
          position: "absolute", bottom: "-30px", right: "-20px",
          fontSize: "200px", fontWeight: "900",
          fontFamily: "Rubik, sans-serif",
          color: "rgba(255,255,255,0.025)",
          lineHeight: 1, userSelect: "none", pointerEvents: "none",
          letterSpacing: "-6px",
        }}>
          WC
        </div>

        <p style={{
          fontSize: "9.5px", letterSpacing: "5px",
          color: "rgba(255,255,255,0.22)",
          textTransform: "uppercase", marginBottom: "20px",
          fontFamily: "Rubik, sans-serif", fontWeight: "600",
        }}>
          End of Process — 6 Stages
        </p>
        <h3 style={{
          fontSize: "clamp(24px, 3.5vw, 44px)",
          fontWeight: "900",
          fontFamily: "Rubik, sans-serif",
          color: "#ffffff",
          marginBottom: "20px",
          letterSpacing: "-0.03em",
          lineHeight: "1.05",
        }}>
          From Limestone to<br />
          <span style={{ color: "#EC1C24" }}>Every Foundation</span>
        </h3>
        <p style={{
          fontSize: "14px", color: "rgba(255,255,255,0.32)",
          maxWidth: "440px", margin: "0 auto 40px",
          lineHeight: "1.85", fontFamily: "Rubik, sans-serif", fontWeight: "300",
        }}>
          Every sidewalk, every school, every city — built on precision,
          built on quality, built on Wonder Cement.
        </p>

        {/* Footer logo */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
          opacity: 0.4,
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect width="24" height="24" rx="3" fill="#EC1C24" />
            <text x="50%" y="56%" dominantBaseline="middle" textAnchor="middle"
              fontFamily="Rubik, sans-serif" fontWeight="900" fontSize="13" fill="white">W</text>
          </svg>
          <span style={{
            fontSize: "10px", letterSpacing: "3px",
            color: "rgba(255,255,255,0.5)", textTransform: "uppercase",
            fontFamily: "Rubik, sans-serif", fontWeight: "600",
          }}>
            Wonder Cement
          </span>
        </div>
      </div>
    </>
  );
}
