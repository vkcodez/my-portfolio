const PORTFOLIO_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Mono:wght@400;700&family=Lora:ital,wght@0,400;1,400&display=swap');

:root {
  --bg: #08091a;
  --bg2: #0c0f22;
  --border: rgba(0,255,209,.13);
  --text: #e8edf5;
  --muted: #6b7a99;
  --accent: #00ffd1;
  --accent2: #ff3cac;
  --accent3: #785cf0;
  --glow: 0 0 24px rgba(0,255,209,.32);
  --glow2: 0 0 24px rgba(255,60,172,.32);
}

html.light {
  --bg: #f0f4ff;
  --bg2: #e5eaf7;
  --border: rgba(120,92,240,.18);
  --text: #111827;
  --muted: #5a6478;
  --accent: #0099aa;
  --accent2: #e0006e;
  --accent3: #5a3fd6;
  --glow: 0 0 22px rgba(0,153,170,.25);
  --glow2: 0 0 22px rgba(224,0,110,.25);
}

*, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
html { scroll-behavior: smooth; }
body {
  font-family: 'Lora', serif;
  background: var(--bg);
  color: var(--text);
  overflow-x: hidden;
  transition: background .4s, color .4s;
}
h1, h2, h3, h4 { font-family: 'Syne', sans-serif; }
::selection { background: var(--accent); color: #000; }
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 3px; }

@keyframes fadeUp {
  from { opacity:0; transform:translateY(32px); }
  to   { opacity:1; transform:translateY(0); }
}
@keyframes fadeIn {
  from { opacity:0; }
  to   { opacity:1; }
}
@keyframes blink {
  0%,100% { opacity:1; }
  50%     { opacity:0; }
}
@keyframes float {
  0%,100% { transform:translateY(0); }
  50%     { transform:translateY(-14px); }
}
@keyframes bounce {
  0%,100% { transform:translateY(0); }
  50%     { transform:translateY(-9px); }
}

.rv {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity .75s ease, transform .75s ease;
}
.rv.vs {
  opacity: 1;
  transform: translateY(0);
}
.gl {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(14px);
  border: 1px solid var(--border);
}
html.light .gl {
  background: rgba(255,255,255,.72);
}

@media (max-width: 768px) {
  .dsk  { display: none !important; }
  .mbtn { display: flex !important; }
}
@media (min-width: 769px) {
  .mbtn  { display: none !important; }
  .mmenu { display: none !important; }
}
`;

export default PORTFOLIO_CSS;