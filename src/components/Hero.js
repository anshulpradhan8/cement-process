import React, { useEffect, useState } from "react";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
function anim(name, duration, delay, easing = EASE) {
  return `${name} ${duration} ${easing} ${delay} both`;
}

const STAGES = [
  { num: "01", label: "Mining" },
  { num: "02", label: "Crushing" },
  { num: "03", label: "Grinding" },
  { num: "04", label: "Clinkerization" },
  { num: "05", label: "Cement Grinding" },
  { num: "06", label: "Packing" },
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const scrollDown = () =>
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });

  return (
    <div style={{
      height: "100vh",
      background: "#F0EDE8",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* ── Background ── */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: "repeating-linear-gradient(135deg,transparent,transparent 48px,rgba(0,0,0,0.008) 48px,rgba(0,0,0,0.008) 49px)",
      }} />
      {/* Faint concentric circles */}
      {[68, 44].map((size, i) => (
        <div key={i} style={{
          position: "absolute", right: "-6vw", top: "50%",
          transform: "translateY(-50%)",
          width: `${size}vh`, height: `${size}vh`,
          borderRadius: "50%",
          border: "1px solid rgba(0,0,0,0.05)",
          pointerEvents: "none", zIndex: 0,
          opacity: mounted ? 1 : 0,
          transition: `opacity 1.4s ease ${0.5 + i * 0.15}s`,
        }} />
      ))}
      {/* WC watermark */}
      <div style={{
        position: "absolute", right: "-14px", bottom: "-52px", zIndex: 0,
        fontSize: "300px", fontWeight: 900, fontFamily: "Rubik,sans-serif",
        color: "rgba(0,0,0,0.03)",
        lineHeight: 1, pointerEvents: "none", userSelect: "none", letterSpacing: "-10px",
        opacity: mounted ? 1 : 0, transition: "opacity 1.4s ease 0.5s",
      }}>WC</div>

      {/* ── Navbar ── */}
      <nav style={{
        padding: "0 52px", height: "64px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexShrink: 0, zIndex: 10, position: "relative",
        opacity: mounted ? undefined : 0,
        animation: mounted ? anim("fadeIn", "0.5s", "0s", "ease") : "none",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="4" fill="#EC1C24" />
            <text x="50%" y="56%" dominantBaseline="middle" textAnchor="middle"
              fontFamily="Rubik,sans-serif" fontWeight="900" fontSize="17" fill="white">W</text>
          </svg>
          <div>
            <div style={{ fontFamily: "Rubik,sans-serif", fontWeight: 800, fontSize: "15px", color: "#111111", letterSpacing: "0.3px", lineHeight: 1.15 }}>
              WONDER <span style={{ color: "#EC1C24" }}>CEMENT</span>
            </div>
            <div style={{ fontSize: "6.5px", letterSpacing: "3px", color: "rgba(0,0,0,0.28)", fontWeight: 500 }}>
              FARQ NAZAR AAYEGA
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {["Product", "Corporate", "Community"].map((item, i) => (
            <span key={i} style={{
              fontSize: "12px", fontWeight: i === 0 ? 600 : 400,
              color: i === 0 ? "#EC1C24" : "rgba(0,0,0,0.32)",
              cursor: "pointer", transition: "color 0.2s",
            }}
              onMouseEnter={e => { if (i !== 0) e.currentTarget.style.color = "rgba(0,0,0,0.65)"; }}
              onMouseLeave={e => { if (i !== 0) e.currentTarget.style.color = "rgba(0,0,0,0.32)"; }}
            >{item}</span>
          ))}
        </div>
      </nav>

      {/* ── Hero body ── */}
      <div style={{
        flex: 1, display: "flex",
        alignItems: "stretch",
        position: "relative", zIndex: 1, overflow: "hidden",
      }}>

        {/* Red left accent */}
        <div style={{
          position: "absolute", left: 0, top: "10%", bottom: "10%",
          width: "3px",
          background: "linear-gradient(180deg,transparent,#EC1C24 22%,#EC1C24 78%,transparent)",
          opacity: mounted ? 0.8 : 0, transition: "opacity 0.9s ease 0.4s",
        }} />

        {/* ── Left: story + headline ── */}
        <div style={{
          flex: 1,
          display: "flex", flexDirection: "column", justifyContent: "center",
          padding: "0 72px",
          maxWidth: "620px",
        }}>

          {/* Story block */}
          <div style={{
            marginBottom: "40px",
            opacity: mounted ? undefined : 0,
            animation: mounted ? anim("slideInUp", "0.6s", "0.05s") : "none",
          }}>
            <div style={{
              fontSize: "8px", letterSpacing: "4px", textTransform: "uppercase",
              color: "rgba(0,0,0,0.28)", fontWeight: 600, marginBottom: "12px",
              display: "flex", alignItems: "center", gap: "10px",
            }}>
              <div style={{ width: "18px", height: "1px", background: "rgba(0,0,0,0.2)" }} />
              Est. 2014 · Rajasthan, India
            </div>
            <p style={{
              fontSize: "14.5px", lineHeight: 1.8,
              color: "rgba(0,0,0,0.48)", margin: 0,
              fontWeight: 300, maxWidth: "440px",
            }}>
              Born from the limestone heartlands of Rajasthan, Wonder Cement's
              integrated plant has been turning nature's gift into the backbone
              of modern India — one precision stage at a time.
            </p>
          </div>

          {/* Divider */}
          <div style={{
            width: "40px", height: "1px",
            background: "rgba(0,0,0,0.12)", marginBottom: "32px",
            opacity: mounted ? undefined : 0,
            animation: mounted ? anim("expandLine", "0.5s", "0.22s") : "none",
          }} />

          {/* Eyebrow */}
          <div style={{
            display: "flex", alignItems: "center", gap: "12px",
            marginBottom: "20px",
            opacity: mounted ? undefined : 0,
            animation: mounted ? anim("slideInLeft", "0.55s", "0.28s") : "none",
          }}>
            <div style={{ width: "24px", height: "1.5px", background: "#EC1C24" }} />
            <span style={{ fontSize: "9.5px", letterSpacing: "5px", color: "#EC1C24", fontWeight: 700, textTransform: "uppercase" }}>
              Manufacturing Process
            </span>
          </div>

          {/* Headline */}
          <h1 style={{
            fontFamily: "Rubik,sans-serif",
            fontSize: "clamp(52px, 7.5vw, 100px)",
            fontWeight: 900, color: "#111111",
            lineHeight: 0.92, letterSpacing: "-0.04em",
            margin: 0,
            opacity: mounted ? undefined : 0,
            animation: mounted ? anim("slideInLeft", "0.7s", "0.36s") : "none",
          }}>Our</h1>

          <h1 style={{
            fontFamily: "Rubik,sans-serif",
            fontSize: "clamp(52px, 7.5vw, 100px)",
            fontWeight: 900, color: "#EC1C24",
            lineHeight: 0.92, letterSpacing: "-0.04em",
            margin: "0 0 32px",
            opacity: mounted ? undefined : 0,
            animation: mounted ? anim("slideInLeft", "0.7s", "0.44s") : "none",
          }}>Process.</h1>

          {/* CTA */}
          <button onClick={scrollDown} style={{
            alignSelf: "flex-start",
            display: "inline-flex", alignItems: "center", gap: "12px",
            padding: "14px 36px",
            border: "none", borderRadius: "3px",
            background: "#EC1C24", color: "white",
            fontSize: "10.5px", letterSpacing: "3px",
            fontWeight: 700, textTransform: "uppercase",
            cursor: "pointer", fontFamily: "Rubik,sans-serif",
            transition: "background 0.2s, box-shadow 0.2s, transform 0.2s",
            boxShadow: "0 6px 28px rgba(236,28,36,0.26)",
            opacity: mounted ? undefined : 0,
            animation: mounted ? anim("ctaBounceIn", "0.65s", "0.7s") : "none",
          }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "#c0181f";
              e.currentTarget.style.boxShadow = "0 8px 36px rgba(236,28,36,0.42)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "#EC1C24";
              e.currentTarget.style.boxShadow = "0 6px 28px rgba(236,28,36,0.26)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Explore Process
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2.5 6.5h8M7.5 3.5l3 3-3 3" stroke="white" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* ── Right: stage list ── */}
        <div style={{
          width: "320px", flexShrink: 0,
          display: "flex", flexDirection: "column", justifyContent: "center",
          paddingRight: "64px",
          opacity: mounted ? undefined : 0,
          animation: mounted ? anim("fadeIn", "0.8s", "0.5s", "ease") : "none",
        }}>
          {/* Header */}
          <div style={{
            fontSize: "8px", letterSpacing: "5px",
            color: "rgba(0,0,0,0.22)", textTransform: "uppercase",
            fontWeight: 600, marginBottom: "28px",
            display: "flex", alignItems: "center", gap: "10px",
          }}>
            <div style={{ width: "14px", height: "1px", background: "rgba(0,0,0,0.18)" }} />
            6 Stages
          </div>

          {/* Stage grid — 2 columns */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            rowGap: "28px", columnGap: "20px",
          }}>
            {STAGES.map((s, i) => (
              <div key={i} style={{
                opacity: mounted ? 1 : 0,
                animation: mounted ? anim("popIn", "0.45s", `${0.55 + i * 0.07}s`) : "none",
              }}>
                <div style={{
                  fontFamily: "Rubik,sans-serif",
                  fontSize: "38px", fontWeight: 900,
                  color: "#EC1C24", opacity: 0.18,
                  lineHeight: 1, letterSpacing: "-1px",
                }}>{s.num}</div>
                <div style={{
                  fontSize: "13px", fontWeight: 700,
                  color: "#111111", marginTop: "4px",
                  letterSpacing: "0.2px", lineHeight: 1.3,
                }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div style={{
        position: "absolute", bottom: "28px", left: "72px",
        display: "flex", alignItems: "center", gap: "12px",
        zIndex: 2,
        opacity: mounted ? 0.32 : 0,
        transition: "opacity 0.8s ease 1.3s",
      }}>
        <div style={{ width: "1px", height: "36px", background: "linear-gradient(180deg,#111,transparent)" }} />
        <span style={{ fontSize: "8px", letterSpacing: "4px", color: "#111111", textTransform: "uppercase", fontWeight: 600 }}>
          Scroll
        </span>
      </div>
    </div>
  );
}
