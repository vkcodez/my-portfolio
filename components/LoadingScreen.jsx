import { useState, useEffect } from "react";

export default function LoadingScreen({ onDone }) {
  const [prog, setProg] = useState(0);
  const labels = [
    "Initializing...",
    "Loading particles...",
    "Rendering UI...",
    "Almost ready...",
  ];

  useEffect(() => {
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 14 + 5;
      if (p >= 100) {
        p = 100;
        clearInterval(iv);
        setTimeout(onDone, 350);
      }
      setProg(Math.min(p, 100));
    }, 120);
    return () => clearInterval(iv);
  }, []);

  return (
    <div style={{
      position: "fixed", inset: 0, background: "#151517",
      display: "flex", alignItems: "center", justifyContent: "center",
      flexDirection: "column", gap: "22px", zIndex: 9999,
    }}>
      {/* Logo */}
      <div style={{
        fontFamily: "'Syne',sans-serif", fontWeight: 800,
        fontSize: "clamp(2rem,7vw,4.5rem)",
        background: "linear-gradient(135deg,#00ffd1,#ff3cac)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
      }}>
        Vkcodez
      </div>

      {/* Progress bar */}
      <div style={{
        width: "200px", height: "3px",
        background: "rgba(255,255,255,.08)", borderRadius: "2px", overflow: "hidden",
      }}>
        <div style={{
          height: "100%", width: `${prog}%`,
          background: "linear-gradient(90deg,#00ffd1,#ff3cac)",
          transition: "width .13s ease",
          boxShadow: "0 0 12px rgba(0,255,209,.8)",
        }} />
      </div>

      {/* Label */}
      <div style={{
        fontFamily: "'Space Mono',monospace", fontSize: ".7rem",
        color: "rgba(255,255,255,.3)", letterSpacing: ".14em",
      }}>
        {labels[Math.min(Math.floor(prog / 25), 3)]}
      </div>
    </div>
  );
}