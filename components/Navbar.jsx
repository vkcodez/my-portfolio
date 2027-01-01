import { useState, useEffect } from "react";

const LINKS = ["About", "Skills", "Projects", "Testimonials", "Certificates", "Contact"];

export default function Navbar({ dark, toggle }) {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);

  // helper to scroll smoothly and close mobile menu
  const handleClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 70; // adjust for nav height
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    setOpen(false);
  };

  return (
    <nav
      aria-label="Main navigation"
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: "13px 5%",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        transition: "all .35s",
        background:    scrolled ? "rgba(8,9,26,.93)"    : "transparent",
        backdropFilter:scrolled ? "blur(20px)"          : "none",
        borderBottom:  scrolled ? "1px solid var(--border)" : "none",
      }}
    >
      {/* Logo */}
      <a href="#hero" style={{ display: "flex", alignItems: "center", gap: "5px", textDecoration: "none" }}>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.3rem",  color: "var(--accent)" }}>{"<"}</span>
        {/* text switches to accent when navbar has dark background so it remains readable */}
        <span
          style={{
            fontFamily: "'Syne',sans-serif",
            fontWeight: 800,
            fontSize: ".95rem",
            color: scrolled ? "var(--accent)" : "var(--text)",
            transition: "color .3s",
          }}
        >
          Vkcodez
        </span>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.3rem",  color: "var(--accent)" }}>{"/>"}</span>
      </a>

      {/* Desktop links */}
      <div className="dsk" style={{ display: "flex", gap: "26px", alignItems: "center" }}>
        {LINKS.map(l => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            onClick={e => handleClick(e, l.toLowerCase())}      // smooth‑scroll on desktop too
            style={{ fontFamily: "'Space Mono',monospace", fontSize: ".72rem", color: "var(--muted)", textDecoration: "none", letterSpacing: ".1em", transition: "color .2s" }}
            onMouseEnter={e => e.target.style.color = "var(--accent)"}
            onMouseLeave={e => e.target.style.color = "var(--muted)"}
          >
            {l.toUpperCase()}
          </a>
        ))}
        <button
          onClick={toggle}
          aria-label="Toggle dark mode"
          style={{ padding: "5px 14px", borderRadius: "50px", border: "2px solid var(--accent)", background: "transparent", color: "var(--accent)", fontFamily: "'Space Mono',monospace", fontSize: ".68rem", cursor: "pointer", transition: "all .6s", fontWeight: 700 }}
        >
          {dark ? "🌙" : "☀"}
        </button>
      </div>

      {/* Mobile hamburger – don’t hide it inline, let your CSS/media query do it */}
      <button
        className="mbtn"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "var(--accent)",
          fontSize: "1.4rem",
        }}
      >
        {open ? "✕" : "☰"}
      </button>

      {/* Mobile menu – always rendered, animate open/close via scaleY */}
      <div
        className="mmenu"
        style={{
          position: "fixed",
          top: "55px",
          left: 0,
          right: 0,
          background: "var(--bg2)",
          padding: "18px 5%",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          borderBottom: "1px solid var(--border)",
          zIndex: 999,
          transform: open ? "scaleY(1)" : "scaleY(0)",
          transformOrigin: "top",
          transition: "transform .49s ease",
          pointerEvents: open ? "auto" : "none", // block clicks when closed
        }}
      >
        {LINKS.map(l => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            onClick={e => handleClick(e, l.toLowerCase())}
            style={{
              fontFamily: "'Syne',sans-serif",
              color: "var(--text)",
              textDecoration: "none",
              fontSize: ".95rem",
              padding: "8px 0",
              borderBottom: "1px solid var(--border)",
            }}
          >
            {l}
          </a>
        ))}
        <button
          onClick={() => { toggle(); setOpen(false); }}
          style={{
            padding: "10px",
            background: "var(--accent)",
            color: "#08091a",
            border: "none",
            borderRadius: "8px",
            fontFamily: "'Syne',sans-serif",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {dark ? "🌙 Dark Mode" : "☀ Light Mode"}
        </button>
      </div>
    </nav>
  );
}