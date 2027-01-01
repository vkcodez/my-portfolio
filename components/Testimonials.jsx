import { useState, useEffect } from "react";
import { TESTIMONIALS } from "../data/data";

export default function Testimonials() {
  const [cur, setCur] = useState(0);

  // Auto-advance every 4.2 seconds
  useEffect(() => {
    const iv = setInterval(() => setCur(c => (c + 1) % TESTIMONIALS.length), 4200);
    return () => clearInterval(iv);
  }, []);

  return (
    <section id="testimonials" style={{ padding: "120px 5%", background: "var(--bg2)", overflow: "hidden" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Heading */}
        <div className="rv" style={{ textAlign: "center", marginBottom: "52px" }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".75rem", color: "var(--accent)", letterSpacing: ".22em" }}>KIND WORDS</span>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 800, marginTop: "8px" }}>Testimonials</h2>
        </div>

        <div className="rv">

          {/* Main quote card */}
          <div className="gl" style={{ padding: "clamp(26px,5%,56px)", borderRadius: "22px", textAlign: "center", maxWidth: "780px", margin: "0 auto 32px", position: "relative", overflow: "hidden" }}>
            {/* Decorative quote mark */}
            <div style={{ position: "absolute", top: "-8px", left: "22px", fontSize: "7rem", color: "var(--accent)", opacity: .07, fontFamily: "serif", lineHeight: 1 }}>"</div>

            <div style={{ fontSize: "1.2rem", marginBottom: "13px", color: "#f59e0b" }}>★★★★★</div>

            <p style={{ fontSize: "clamp(.92rem,1.8vw,1.16rem)", lineHeight: 1.88, color: "var(--text)", fontStyle: "italic", marginBottom: "28px", position: "relative", zIndex: 1 }}>
              {TESTIMONIALS[cur].text}
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: "13px", justifyContent: "center" }}>
              <div style={{ width: "45px", height: "45px", borderRadius: "50%", background: "linear-gradient(135deg,var(--accent),var(--accent2))", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontWeight: 800, color: "#08091a", fontSize: ".8rem" }}>
                {TESTIMONIALS[cur].avatar}
              </div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700 }}>{TESTIMONIALS[cur].name}</div>
                <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".68rem", color: "var(--accent)" }}>{TESTIMONIALS[cur].role}</div>
              </div>
            </div>
          </div>

          {/* Dot indicators */}
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "28px" }}>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCur(i)}
                aria-label={`Testimonial ${i + 1}`}
                style={{ width: i === cur ? "26px" : "9px", height: "9px", borderRadius: "5px", background: i === cur ? "var(--accent)" : "var(--border)", border: "none", cursor: "pointer", transition: "all .3s" }}
              />
            ))}
          </div>

          {/* Clickable mini cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(185px,1fr))", gap: "13px" }}>
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="gl"
                onClick={() => setCur(i)}
                style={{ padding: "14px", borderRadius: "12px", cursor: "pointer", transition: "all .3s", borderColor: i === cur ? "var(--accent)" : "var(--border)", opacity: i === cur ? 1 : .52, transform: i === cur ? "scale(1.02)" : "scale(1)" }}
              >
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".8rem", marginBottom: "3px" }}>{t.name}</div>
                <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".63rem", color: "var(--accent)" }}>{t.role}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}