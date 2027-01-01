import { useState , useEffect} from "react";
import { SKILLS } from "../data/data";

const CATS = ["All", "Frontend", "Backend", "AI/ML", "DevOps", "Database", "Design"];

export default function Skills() {
  const [active, setActive] = useState("All");
  const list = active === "All" ? SKILLS : SKILLS.filter(s => s.cat === active);

  // ensure skills cards are revealed after changing filter
  useEffect(() => {
    const section = document.getElementById("skills");
    if (section) {
      section.querySelectorAll(".rv").forEach(el => el.classList.add("vs"));
    }
  }, [list]);

  return (
    <section id="skills" style={{ padding: "120px 5%", background: "var(--bg2)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Heading */}
        <div className="rv" style={{ textAlign: "center", marginBottom: "52px" }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".75rem", color: "var(--accent)", letterSpacing: ".22em" }}>WHAT I KNOW</span>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 800, marginTop: "8px" }}>Skills and Tools</h2>
        </div>

        {/* Category filter */}
        <div className="rv" style={{ display: "flex", flexWrap: "wrap", gap: "9px", justifyContent: "center", marginBottom: "40px" }}>
          {CATS.map(c => (
            <button
              key={c}
              onClick={() => setActive(prev => (prev === c ? "All" : c))}
              style={{
                padding: "6px 18px", borderRadius: "50px",
                border: `1px solid ${active === c ? "var(--accent)" : "var(--border)"}`,
                background: active === c ? "var(--accent)" : "transparent",
                color:      active === c ? "#08091a"       : "var(--muted)",
                fontFamily: "'Space Mono',monospace", fontSize: ".7rem",
                cursor: "pointer", transition: "all .2s",
                fontWeight: active === c ? 700 : 400,
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Skill cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(245px,1fr))", gap: "16px" }}>
          {list.map(s => (
            <div
              key={s.name}
              className="gl rv"
              style={{ padding: "20px", borderRadius: "15px", transition: "all .3s", cursor: "default" }}
              onMouseEnter={e => {
                e.currentTarget.style.transform   = "translateY(-5px) scale(1.02)";
                e.currentTarget.style.boxShadow   = "var(--glow)";
                e.currentTarget.style.borderColor = "var(--accent)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform   = "none";
                e.currentTarget.style.boxShadow   = "none";
                e.currentTarget.style.borderColor = "var(--border)";
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                <span style={{ fontSize: "1.55rem" }}>{s.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".88rem" }}>{s.name}</div>
                  <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".63rem", color: "var(--accent)" }}>{s.cat}</div>
                </div>
                <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".82rem", color: "var(--accent)", fontWeight: 700 }}>{s.level}%</span>
              </div>
              {/* Progress bar */}
              <div style={{ height: "4px", background: "var(--border)", borderRadius: "2px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${s.level}%`, borderRadius: "2px", background: "linear-gradient(90deg,var(--accent),var(--accent2))", boxShadow: "0 0 8px rgba(0,255,209,.4)", transition: "width 1.1s ease .2s" }} />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}