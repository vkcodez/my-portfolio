import { useState } from "react";
// use react-icons for original social logos
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope, FaFacebook } from "react-icons/fa";

const SOCIALS = [
  { icon: <FaGithub />, label: "GitHub", href: "https://github.com/vkcodez" },
  { icon: <FaLinkedin />, label: "LinkedIn", href: "https://linkedin.com/in/vkcodez" },
  { icon: <FaTwitter />, label: "Twitter", href: "https://twitter.com/vkcodz" },
  { icon: <FaInstagram />, label: "Instagram", href: "https://instagram.com/vk_silent_143" },
  { icon: <FaFacebook />, label: "Facebook", href: "https://facebook.com/vkcodez" },
];

const INFO = [
  ["📧", "Email",    "Vetrikumarvel@gmail.com"],
  ["🎈", "Location", "Tenkasi, Tamil Nadu"],
  ["⏰", "Response", "Within 24 hours"],
  ["🌐", "Status",   "Open to opportunities"],
];

export default function Contact() {
  const [form,    setForm]    = useState({ name: "", email: "", message: "" });
  const [focused, setFocused] = useState(null);
  const [sent,    setSent]    = useState(false);
  const [errors,  setErrors]  = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email needed";
    if (form.message.length < 20) e.message = "Min 20 characters";
    return e;
  };

  const submit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSent(true);
  };

  const fieldStyle = f => ({
    width: "100%", background: "transparent",
    border: `1px solid ${focused === f ? "var(--accent)" : errors[f] ? "#ef4444" : "var(--border)"}`,
    borderRadius: "12px", padding: "12px",
    color: "var(--text)", fontFamily: "'Lora',serif", fontSize: ".92rem",
    outline: "none", transition: "border-color .2s, box-shadow .2s",
    boxShadow: focused === f ? "var(--glow)" : "none",
  });

  return (
    <section id="contact" style={{ padding: "120px 5%", background: "var(--bg2)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Heading */}
        <div className="rv" style={{ textAlign: "center", marginBottom: "52px" }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".75rem", color: "var(--accent)", letterSpacing: ".22em" }}>GET IN TOUCH</span>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3.8rem)", fontWeight: 800, marginTop: "8px" }}>Contact Me</h2>
          <p style={{ color: "var(--muted)", maxWidth: "460px", margin: "14px auto 0", lineHeight: 1.78, fontSize: ".97rem" }}>
            Have a project in mind? I would love to hear about it. Let us build something great together.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "42px" }}>

          {/* ── Form ─────────────────────────── */}
          <div className="rv">
            {sent ? (
              <div className="gl" style={{ padding: "48px", borderRadius: "20px", textAlign: "center", animation: "fadeUp .5s ease" }}>
                <div style={{ fontSize: "3.5rem", marginBottom: "14px" }}>🚀</div>
                <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.4rem", marginBottom: "8px" }}>Message Sent!</h3>
                <p style={{ color: "var(--muted)" }}>I will get back to you within 24 hours.</p>
              </div>
            ) : (
              <div className="gl" style={{ padding: "34px", borderRadius: "20px" }}>
                {["name", "email", "message"].map(f => (
                  <div key={f} style={{ marginBottom: "18px" }}>
                    <label style={{ display: "block", fontFamily: "'Space Mono',monospace", fontSize: ".67rem", color: focused === f ? "var(--accent)" : errors[f] ? "#ef4444" : "var(--muted)", marginBottom: "7px", textTransform: "uppercase", letterSpacing: ".1em", transition: "color .2s" }}>
                      {f}{errors[f] && <span style={{ marginLeft: "6px" }}>— {errors[f]}</span>}
                    </label>
                    {f === "message" ? (
                      <textarea
                        rows={5}
                        value={form[f]}
                        onChange={e => setForm({ ...form, [f]: e.target.value })}
                        onFocus={() => setFocused(f)}
                        onBlur={() => setFocused(null)}
                        placeholder="Tell me about your project..."
                        style={{ ...fieldStyle(f), resize: "vertical" }}
                      />
                    ) : (
                      <input
                        type={f === "email" ? "email" : "text"}
                        value={form[f]}
                        onChange={e => setForm({ ...form, [f]: e.target.value })}
                        onFocus={() => setFocused(f)}
                        onBlur={() => setFocused(null)}
                        placeholder={f === "name" ? "Your full name" : "your@email.com"}
                        style={fieldStyle(f)}
                      />
                    )}
                  </div>
                ))}
                <button
                  onClick={submit}
                  style={{ width: "100%", padding: "14px", background: "var(--accent)", color: "#08091a", border: "none", borderRadius: "12px", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: ".95rem", cursor: "pointer", transition: "all .3s", boxShadow: "var(--glow)" }}
                  onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 0 42px rgba(0,255,209,.58)"; }}
                  onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "var(--glow)"; }}
                >
                  Send Message 🚀
                </button>
              </div>
            )}
          </div>

          {/* ── Info panel ───────────────────── */}
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

            {/* Social icons */}
            <div className="gl" style={{ padding: "26px", borderRadius: "17px" }}>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.05rem", fontWeight: 700, marginBottom: "16px" }}>Connect With Me</h3>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {SOCIALS.map(({ icon, label, href }) => (
                  <a
                    key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer"
                    style={{ width: "48px", height: "48px", borderRadius: "11px", background: "var(--bg)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.25rem", textDecoration: "none", transition: "all .3s" }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px) scale(1.12)"; e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.boxShadow = "var(--glow)"; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact info */}
            <div className="gl" style={{ padding: "26px", borderRadius: "17px" }}>
              {INFO.map(([ic, lb, vl]) => (
                <div key={lb} style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "14px" }}>
                  <span style={{ fontSize: "1.2rem" }}>{ic}</span>
                  <div>
                    <div style={{ fontFamily: "'Space Mono',monospace", fontSize: ".63rem", color: "var(--muted)", marginBottom: "2px" }}>{lb}</div>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 600, fontSize: ".87rem" }}>{vl}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="gl" style={{ height: "150px", borderRadius: "17px", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "7px", background: "linear-gradient(135deg,rgba(0,255,209,.05),rgba(255,60,172,.05))" }}>
              <span style={{ fontSize: "2rem" }}>🗺️</span>
              <a href="https://maps.app.goo.gl/NCTrQAphibnzewSX7" target="_blank"
                rel="noopener noreferrer" style={{ fontFamily: "'Space Mono',monospace", fontSize: ".5rem", color: "var(--accent)", textDecoration: "none", fontWeight: 200 }}>Tenkasi - Tamil Nadu</a>
              <span style={{ fontFamily: "'Space Mono',monospace", fontSize: ".6rem", color: "var(--accent)" }}>9°00'02.5"N 77°23'46.2"E</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}