import React, { useEffect, useState } from "react";

export default function ProgressBar() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setWidth(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "3px",
      background: "rgba(0,0,0,0.08)",
      zIndex: 9999,
    }}>
      <div style={{
        height: "100%",
        width: `${width}%`,
        background: "#EC1C24",
        transition: "width 0.1s linear",
        boxShadow: "0 0 8px rgba(236,28,36,0.7)",
      }} />
    </div>
  );
}