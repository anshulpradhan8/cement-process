import React, { useEffect, useRef, useState } from "react";
import StageIllustration from "./StageIllustration";
import Modal from "./Modal";

/* ─────────────────────────────────────────────────────────────
   Easing used across all enter animations
───────────────────────────────────────────────────────────── */
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/* Helper: return animation string when triggered, else "none" */
function anim(visible, name, duration, delay, easing = EASE) {
  return visible ? `${name} ${duration} ${easing} ${delay} both` : "none";
}

export default function ProcessSection({ stage }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const isEven = stage.id % 2 === 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      },
      { threshold: 0.35 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const panelBg = isEven ? "#EAE7E1" : "#F0EDE8";
  /* slide direction for the content panel elements */
  const slideIn = isEven ? "slideInFromRight" : "slideInFromLeft";

  return (
    <>
      <div
        ref={ref}
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: isEven ? "row-reverse" : "row",
          overflow: "hidden",
          position: "relative",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(32px)",
          transition: "opacity 0.55s cubic-bezier(0.22,1,0.36,1), transform 0.55s cubic-bezier(0.22,1,0.36,1)",
        }}
      >

        {/* ── Full-section red sweep line ──────────────────────── */}
        {/* Fires once as the section enters, sweeps across and exits */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0,
          height: "3px", overflow: "hidden", zIndex: 30,
          pointerEvents: "none",
        }}>
          <div style={{
            height: "100%",
            background: "linear-gradient(90deg, transparent 0%, #EC1C24 20%, #EC1C24 80%, transparent 100%)",
            animation: anim(visible, "sectionSweep", "0.9s", "0s", "ease"),
          }} />
        </div>

        {/* ── Illustration panel ──────────────────────────────── */}
        <div style={{
          flex: 1,
          position: "relative",
          overflow: "hidden",
          background: "#0c0c0c",
        }}>
          {/* SVG scene — clip-path wipe reveal */}
          <div style={{
            position: "absolute", inset: 0,
            clipPath: visible ? undefined : (isEven ? "inset(0 0% 0 100%)" : "inset(0 100% 0 0%)"),
            animation: anim(
              visible,
              isEven ? "revealFromRight" : "revealFromLeft",
              "1.1s",
              "0.05s"
            ),
          }}>
            <StageIllustration stageId={stage.id} color={stage.color} />
          </div>

          {/* Red progress strip (existing) */}
          <div style={{
            position: "absolute", top: 0, left: 0,
            height: "3px",
            width: visible ? "100%" : "0%",
            background: "#EC1C24",
            transition: "width 1.4s ease 0.5s",
            zIndex: 5,
          }} />

          {/* Stage number watermark over illustration */}
          <div style={{
            position: "absolute", bottom: "24px", left: "28px",
            fontSize: "112px", fontWeight: "900",
            fontFamily: "Rubik, sans-serif",
            color: "rgba(255,255,255,0.05)",
            lineHeight: 1, userSelect: "none", pointerEvents: "none",
            opacity: visible ? undefined : 0,
            animation: anim(visible, "fadeIn", "0.8s", "0.9s", "ease"),
          }}>
            {`0${stage.id}`}
          </div>

          {/* Stage color indicator — bottom right */}
          <div style={{
            position: "absolute", bottom: "28px", right: "28px",
            display: "flex", alignItems: "center", gap: "8px",
            opacity: visible ? undefined : 0,
            animation: anim(visible, "fadeIn", "0.6s", "1.0s", "ease"),
          }}>
            <div style={{
              width: "6px", height: "6px", borderRadius: "50%",
              background: stage.color,
              boxShadow: `0 0 8px ${stage.color}88`,
            }} />
            <span style={{
              fontSize: "8px", letterSpacing: "3px",
              color: "rgba(255,255,255,0.35)",
              textTransform: "uppercase", fontFamily: "Rubik, sans-serif",
            }}>
              {stage.subtitle}
            </span>
          </div>
        </div>

        {/* ── Content panel ───────────────────────────────────── */}
        <div style={{
          width: "460px",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 52px",
          background: panelBg,
          position: "relative",
        }}>

          {/* Thin red rule on the inner edge */}
          <div style={{
            position: "absolute",
            top: "15%", bottom: "15%",
            [isEven ? "right" : "left"]: 0,
            width: "3px",
            background: "linear-gradient(180deg, transparent, #EC1C24 30%, #EC1C24 70%, transparent)",
            opacity: visible ? 0.65 : 0,
            transition: "opacity 0.6s ease 0.5s",
          }} />

          {/* 2. Title ───────────────────── */}
          <h2 style={{
            fontFamily: "Rubik, sans-serif",
            fontSize: "clamp(26px, 2.6vw, 36px)",
            fontWeight: "800",
            color: "#111111",
            lineHeight: "1.1",
            letterSpacing: "-0.025em",
            margin: "0 0 14px",
            opacity: visible ? undefined : 0,
            animation: anim(visible, slideIn, "0.65s", "0.32s"),
          }}>
            {stage.title}
          </h2>

          {/* 3. Red accent line ─────────── */}
          <div style={{
            width: "32px", height: "3px",
            background: "#EC1C24", borderRadius: "2px",
            marginBottom: "22px",
            transformOrigin: "left center",
            opacity: visible ? undefined : 0,
            animation: anim(visible, "expandLine", "0.5s", "0.46s"),
          }} />

          {/* 4. Description ─────────────── */}
          <p style={{
            fontSize: "14px", lineHeight: "1.9",
            color: "rgba(0,0,0,0.50)",
            margin: "0 0 32px",
            fontWeight: "300", fontFamily: "Rubik, sans-serif",
            opacity: visible ? undefined : 0,
            animation: anim(visible, "slideInUp", "0.65s", "0.54s"),
          }}>
            {stage.shortDesc}
          </p>

          {/* 5. Stats grid — each card pops in staggered ── */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1px",
            background: "rgba(0,0,0,0.07)",
            borderRadius: "10px",
            overflow: "hidden",
            marginBottom: "36px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
          }}>
            {stage.stats.map((stat, i) => (
              <div key={i} style={{
                background: "#ffffff",
                padding: "18px 10px",
                textAlign: "center",
                opacity: visible ? undefined : 0,
                animation: anim(visible, "popIn", "0.55s", `${0.68 + i * 0.1}s`),
              }}>
                <div style={{
                  fontSize: "17px", fontWeight: "800",
                  color: "#111111", fontFamily: "Rubik, sans-serif",
                  marginBottom: "5px",
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize: "8px", letterSpacing: "1.5px",
                  color: "rgba(0,0,0,0.32)", textTransform: "uppercase",
                  fontFamily: "Rubik, sans-serif",
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* 6. CTA button ──────────────── */}
          <button
            onClick={() => setModalOpen(true)}
            style={{
              alignSelf: "flex-start",
              display: "inline-flex", alignItems: "center", gap: "10px",
              padding: "13px 30px",
              border: "none", borderRadius: "5px",
              background: "#EC1C24", color: "white",
              fontSize: "10.5px", letterSpacing: "3px",
              fontWeight: "700", textTransform: "uppercase",
              cursor: "pointer", fontFamily: "Rubik, sans-serif",
              transition: "background 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease",
              boxShadow: "0 4px 16px rgba(236,28,36,0.28)",
              opacity: visible ? undefined : 0,
              animation: anim(visible, "ctaBounceIn", "0.65s", "0.98s"),
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#c0181f";
              e.currentTarget.style.boxShadow = "0 6px 24px rgba(236,28,36,0.44)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#EC1C24";
              e.currentTarget.style.boxShadow = "0 4px 16px rgba(236,28,36,0.28)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Know More
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="white" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {modalOpen && <Modal stage={stage} onClose={() => setModalOpen(false)} />}
    </>
  );
}
