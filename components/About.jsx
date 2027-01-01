import { TIMELINE } from "../data/data";

const STATS = [
  ["Experience", "Fresher"],
  ["Projects",   "5+ Built"],
  ["Work",    "Freelancer"], 
  ["Location",   "Tenkasi, TN"],
];

export default function About({ dark }) {
  return (
    <section id="about" style={{ padding: "120px 5%" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Section heading */}
        <div className="rv" style={{ textAlign: "center", marginBottom: "72px" }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".75rem", color: "var(--accent)", letterSpacing: ".22em" }}>WHO I AM</span>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 800, marginTop: "8px" }}>About Me</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "56px", alignItems: "start" }}>

          {/* Left — avatar + stats */}
          <div className="rv" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "22px" }}>
            <div style={{
              width: "185px", height: "185px", borderRadius: "28px",
              // keep same bright gradient in light mode so it never looks black
              background: dark
                ? "linear-gradient(135deg,var(--accent),var(--accent2))"
                : "linear-gradient(135deg,#00ffd1,#ff3cac)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "4.5rem", animation: "float 4s ease-in-out infinite", boxShadow: "var(--glow)"
            }}>
              {/* Next.js serves files from the public folder at the root URL */}
              <img
                src="/hacker.png"
                alt="avatar"
                style={{
                  width: "100%", height: "100%", objectFit: "cover", borderRadius: "24px",
                  background: dark ? "transparent" : "#151414"        // white backdrop in light mode
                }}
              />
            </div>
            <div className="gl" style={{ padding: "22px", borderRadius: "18px", width: "100%", maxWidth: "290px" }}>
              {STATS.map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".72rem", color: "var(--muted)" }}>{k}</span>
                  <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".88rem", color: "var(--accent)" }}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — bio + timeline */}
          <div>
            <div className="rv">
              <p style={{ fontSize: "1.02rem", lineHeight: "1.88", color: "var(--muted)", marginBottom: "18px" }}>
                I'm a <strong style={{ color: "var(--text)" }}>Full-Stack developer</strong> and Creative Technologist: Passionate about building robust & scalable applications
              </p>
              <p style={{ fontSize: "1.02rem", lineHeight: "1.88", color: "var(--muted)", marginBottom: "38px" }}>
                A foundation in modern full-stack development, I care deeply about the craft of clean code and the performance of scalable systems. I am eager to apply my technical curiosity to real-world challenges and ship products that make a difference.{" "}
                <strong style={{ color: "var(--accent)" }}>craft, performance, and lasting impact</strong>.
              </p>
            </div>

            <div className="rv">
              <h3 style={{ fontSize: "1.18rem", fontWeight: 700, marginBottom: "22px" }}>Career Journey</h3>
              <div style={{ position: "relative" }}>
                {/* Vertical line */}
                <div style={{ position: "absolute", left: "18px", top: 0, bottom: 0, width: "1px", background: "var(--border)" }} />
                {TIMELINE.map((t, i) => (
                  <div key={i} style={{ display: "flex", gap: "20px", marginBottom: "24px", position: "relative" }}>
                    <div style={{ width: "37px", height: "37px", borderRadius: "50%", background: "var(--bg2)", border: "2px solid var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Mono',monospace", fontSize: ".6rem", color: "var(--accent)", zIndex: 1, flexShrink: 0 }}>
                      {t.year.slice(2)}
                    </div>
                    <div style={{ paddingTop: "6px" }}>
                      <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".92rem" }}>{t.title}</div>
                      <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".68rem", color: "var(--accent)", marginBottom: "3px" }}>{t.co}</div>
                      <div style={{ fontSize: ".87rem", color: "var(--muted)" }}>{t.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}