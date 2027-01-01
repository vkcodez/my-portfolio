import { CERTIFICATE } from "../data/data";

export default function Blog() {
  return (
    <>
      {/* use the same id that the navbar links to */}
      <section id="certificates" style={{ padding: "120px 5%" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Heading */}
        <div className="rv" style={{ textAlign: "center", marginBottom: "52px" }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".75rem", color: "var(--accent)", letterSpacing: ".22em" }}>Earn and Proof</span>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 800, marginTop: "8px" }}>Certifications</h2>
        </div>

        {/* Blog card grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(290px,1fr))", gap: "20px" }}>
          {CERTIFICATE.map((b, i) => (
            <article
              key={i}
              className="gl rv"
              style={{ padding: "25px", borderRadius: "17px", cursor: "pointer", transition: "all .3s ease" }}
              onMouseEnter={e => {
                e.currentTarget.style.transform   = "translateY(-7px)";
                e.currentTarget.style.boxShadow   = "var(--glow)";
                e.currentTarget.style.borderColor = "var(--accent)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform   = "none";
                e.currentTarget.style.boxShadow   = "none";
                e.currentTarget.style.borderColor = "var(--border)";
              }}
            >
              <div style={{ fontSize: "2.1rem", marginBottom: "13px" }}>{b.emoji}</div>

              <div style={{ display: "flex", alignItems: "center", gap: "9px", marginBottom: "10px" }}>
                <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".6rem", padding: "3px 8px", borderRadius: "50px", background: "rgba(0,255,209,.08)", color: "var(--accent)", border: "1px solid rgba(0,255,209,.18)" }}>
                  {b.tag}
                </span>
                <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".6rem", color: "var(--muted)" }}>{b.time} read</span>
              </div>

              <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1rem", fontWeight: 700, lineHeight: 1.45, marginBottom: "8px" }}>{b.title}</h3>
              <p style={{ fontSize: ".85rem", color: "var(--muted)", lineHeight: 1.65, marginBottom: "17px" }}>{b.excerpt}</p>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".64rem", color: "var(--muted)" }}>{b.date}</span>
                <a href={b.read} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".8rem" }}>
                  Link
                </a>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
    </>
  );
}