import { useState, useEffect } from "react";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const f = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      style={{
        position: "fixed", bottom: "28px", right: "28px",
        width: "46px", height: "46px", borderRadius: "50%",
        background: "var(--accent)", color: "#08091a",
        border: "none", fontSize: "1.1rem",
        cursor: "pointer", fontWeight: 700,
        boxShadow: "var(--glow)",
        animation: "bounce 2s infinite",
        zIndex: 1000,
      }}
    >
      ↑
    </button>
  );
}