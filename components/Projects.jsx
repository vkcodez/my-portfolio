import { useState ,useEffect} from "react";
import { PROJECTS } from "../data/data";

const CATS = ["All", "Web", "Mobile", "AI"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [flipped, setFlipped] = useState(null);

  const list = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.cat === filter);

  // whenever the visible project list changes we want to ensure
  // cards are revealed (vs class) so they don't stay hidden by the
  // scroll-reveal animation if they weren't previously intersecting.
  useEffect(() => {
    const section = document.getElementById("projects");
    if (section) {
      section.querySelectorAll(".rv").forEach(el => el.classList.add("vs"));
    }
  }, [list]);

  return (
    <section id="projects" style={{ padding: "120px 5%" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Heading */}
        <div className="rv" style={{ textAlign: "center", marginBottom: "52px" }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".75rem", color: "var(--accent)", letterSpacing: ".22em" }}>WHAT I BUILT</span>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 800, marginTop: "8px" }}>Projects</h2>
        </div>

        {/* Filter buttons */}
        <div className="rv" style={{ display: "flex", gap: "9px", justifyContent: "center", marginBottom: "40px", flexWrap: "wrap" }}>
          {CATS.map(c => (
            <button
              key={c}
              onClick={() => {
                // toggle filter: clicking the already-selected category resets to All
                setFilter(prev => (prev === c ? "All" : c));
                setFlipped(null);
              }}
              style={{
                padding: "6px 22px", borderRadius: "50px",
                border: `1px solid ${filter === c ? "var(--accent2)" : "var(--border)"}`,
                background: filter === c ? "var(--accent2)" : "transparent",
                color: filter === c ? "#fff" : "var(--muted)",
                fontFamily: "'Space Mono',monospace", fontSize: ".7rem",
                cursor: "pointer", transition: "all .2s",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Flip cards grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "20px" }}>
          {list.map((p, i) => (
            <div
              key={p.title}
              className="rv"
              style={{ perspective: "1000px", height: "275px", cursor: "pointer" }}
              onClick={() => setFlipped(flipped === i ? null : i)}
            >
              <div style={{ width: "100%", height: "100%", transition: "transform .65s cubic-bezier(.4,0,.2,1)", transformStyle: "preserve-3d", transform: flipped === i ? "rotateY(180deg)" : "rotateY(0deg)", position: "relative" }}>

                {/* Card front */}
                <div className="gl" style={{ position: "absolute", inset: 0, borderRadius: "18px", padding: "26px", backfaceVisibility: "hidden", display: "flex", flexDirection: "column", borderTop: `3px solid ${p.color}` }}>
                  <div style={{ fontSize: "2.4rem", marginBottom: "11px" }}>{p.emoji}</div>
                  <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.2rem", fontWeight: 800, marginBottom: "8px" }}>{p.title}</h3>
                  <p style={{ color: "var(--muted)", fontSize: ".86rem", lineHeight: 1.65, flex: 1 }}>{p.desc}</p>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "13px" }}>
                    {p.tags.map(t => (
                      <span key={t} style={{ fontFamily: "'Space Mono',monospace", fontSize: ".58rem", padding: "3px 8px", borderRadius: "50px", background: `${p.color}22`, color: p.color, border: `1px solid ${p.color}44` }}>{t}</span>
                    ))}
                  </div>
                  <div style={{ position: "absolute", bottom: "10px", right: "13px", fontFamily: "'Space Mono',monospace", fontSize: ".58rem", color: "var(--muted)" }}>click to flip</div>
                </div>

                {/* Card back */}
                <div className="gl" style={{ position: "absolute", inset: 0, borderRadius: "18px", padding: "26px", backfaceVisibility: "hidden", transform: "rotateY(180deg)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "18px", background: `${p.color}10`, borderTop: `3px solid ${p.color}` }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.18rem", fontWeight: 800, color: p.color, marginBottom: "5px" }}>{p.title}</div>
                    <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".67rem", color: "var(--muted)" }}>Category: {p.cat}</div>
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ padding: "9px 20px", borderRadius: "50px", background: p.color, color: "#fff", border: "none", textDecoration: "none", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".8rem", transition: "opacity .2s" }}
                        onMouseEnter={e => e.currentTarget.style.opacity = ".75"}
                        onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                      >
                        Live Demo
                      </a>
                    )}
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ padding: "9px 20px", borderRadius: "50px", background: "transparent", color: p.color, border: `1px solid ${p.color}`, textDecoration: "none", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".8rem", transition: "opacity .2s" }}
                        onMouseEnter={e => e.currentTarget.style.opacity = ".75"}
                        onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}