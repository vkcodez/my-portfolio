import { useState, useEffect } from "react";

// Styles
import PORTFOLIO_CSS from "../styles/portfolioCSS";

// Components
import LoadingScreen from "../components/LoadingScreen";
import Navbar        from "../components/Navbar";
import Hero          from "../components/Hero";
import About         from "../components/About";
import Skills        from "../components/Skills";
import Projects      from "../components/Projects";
import Testimonials  from "../components/Testimonials";
import Blog          from "../components/Blog";
import Contact       from "../components/Contact";
import BackToTop     from "../components/BackToTop";
import { FaAlignCenter } from "react-icons/fa";

export default function Portfolio() {
  const [dark,    setDark]    = useState(true);
  const [loading, setLoading] = useState(true);

  // Inject global CSS string into <head>
  useEffect(() => {
    const s = document.createElement("style");
    s.textContent = PORTFOLIO_CSS;
    document.head.appendChild(s);
    return () => s.remove();
  }, []);

  // Toggle dark / light class on <html>
  useEffect(() => {
    dark
      ? document.documentElement.classList.remove("light")
      : document.documentElement.classList.add("light");
  }, [dark]);

  // Scroll-reveal: add .vs class when elements enter viewport
  useEffect(() => {
    if (loading) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add("vs")),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".rv").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [loading]);

  // Show loading screen first
  if (loading) {
    return <LoadingScreen onDone={() => setLoading(false)} />;
  }

  return (
    <div style={{ background: "var(--bg)", color: "var(--text)", minHeight: "100vh", transition: "background .4s, color .4s" }}>
      <Navbar       dark={dark} toggle={() => setDark(!dark)} />
      <Hero         dark={dark} />
      <About        dark={dark} />
      <Skills />
      <Projects />
      <Testimonials />
      <Blog />
      <Contact />

      <footer style={{ padding: "34px 5%", textAlign: "center", borderTop: "1px solid var(--border)" }}>
        <p style={{ fontFamily: ",'Space Mono',monospace", fontSize: ".68rem", color: "var(--muted)" }}>
          Designed and built by{" "}
          <a href="https://instagram.com/vk_silent_143" target="_blank"
                rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 700 }}>
            Vkcodez 
            </a>
            {" © "}{new Date().getFullYear()} {" - "}
          Made with <span style={{ color: "#ef4444" }}>Love</span>
        </p>
      </footer>

      <BackToTop />
    </div>
  );
}