import ParticleCanvas from "./ParticleCanvas";
import TypeWriter     from "./TypeWriter";

const PHRASES = [
  "Full-Stack Developer 🚀",
  "Frontend Developer 🎨",
  "Problem Solver 🧠",
  "Open Source Contributor 💻",
  "Performance Optimizer ⚡",
];

export default function Hero({ dark }) {
  return (
    <section
      id="hero"
      style={{ position: "relative", height: "100vh", minHeight: "600px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}
    >
      {/* Animated particle background */}
      <ParticleCanvas dark={dark} />

      {/* Overlay gradient (non-interactive) */}
      <div style={{
        position: "absolute", inset: 0,
        background: dark
          ? "radial-gradient(ellipse at center,rgba(8,9,26,.42) 0%,rgba(8,9,26,.88) 100%)"
          : "radial-gradient(ellipse at center,rgba(240,244,255,.45) 0%,rgba(240,244,255,.90) 100%)",
        pointerEvents: "none",
      }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "0 20px", maxWidth: "920px", width: "100%" }}>

        {/* Available badge */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "5px 16px", borderRadius: "50px", border: "1px solid var(--accent)", marginBottom: "24px", animation: "fadeIn 1s ease .2s both" }}>
          <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--accent)", animation: "blink 2s infinite" }} />
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".68rem", color: "var(--accent)", letterSpacing: ".18em" }}>AVAILABLE FOR WORK</span>
        </div>

        {/* Name */}
        <h1 style={{
          fontSize: "clamp(2.8rem,9vw,7.2rem)", fontWeight: 600, lineHeight: 1.04, marginBottom: "18px",
          animation: "fadeUp 1s ease .4s both",

          /* dark‑mode gradient / light‑mode solid colour */
          background: dark
            ? "linear-gradient(135deg,#fff 20%,#00ffd1 58%,#ff3cac 100%)"
            : "none",              // use plain color in light mode for contrast
          WebkitBackgroundClip: dark ? "text" : "initial",
          WebkitTextFillColor: dark ? "transparent" : "var(--text)",
          backgroundClip: dark ? "text" : "initial",
        }}>
          Vetri kumar
        </h1>

        {/* Typewriter tagline */}
        <p style={{ fontFamily: "'Space Mono',monospace", fontSize: "clamp(.85rem,2.2vw,1.28rem)", color: "var(--muted)", marginBottom: "44px", minHeight: "2rem", animation: "fadeUp 1s ease .6s both" }}>
          <TypeWriter phrases={PHRASES} />
        </p>

        {/* CTA buttons */}
        <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap", animation: "fadeUp 1s ease .8s both" }}>
          {[
            { href: "#projects", bg: "var(--accent)", c: "#08091a", label: "View My Work →", glow: true  },
            { href: "#contact",  bg: "transparent",   c: "var(--text)", label: "Let's Talk 💬", border: true },
          ].map(b => (
            <a
              key={b.label}
              href={b.href}
              aria-label={b.label}
              style={{ padding: "13px 34px", borderRadius: "50px", background: b.bg, color: b.c, fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".92rem", textDecoration: "none", transition: "all .3s", border: b.border ? "1px solid var(--border)" : "none", boxShadow: b.glow ? "var(--glow)" : "none" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px) scale(1.04)"; e.currentTarget.style.boxShadow = b.border ? "0 0 20px rgba(255,255,255,.12)" : "0 0 44px rgba(0,255,209,.6)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = b.glow ? "var(--glow)" : "none"; }}
            >
              {b.label}
            </a>
          ))}
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: "-76px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "5px", animation: "bounce 2.4s infinite", opacity: .42 }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".58rem", letterSpacing: ".22em", color: "var(--muted)" }}>SCROLL</span>
          <div style={{ width: "1px", height: "34px", background: "linear-gradient(to bottom,var(--accent),transparent)" }} />
        </div>
      </div>
    </section>
  );
}