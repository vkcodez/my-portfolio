import { useEffect, useRef } from "react";

export default function ParticleCanvas({ dark , light}) {
  const ref   = useRef();
  const mouse = useRef({ x: -9999, y: -9999 });
  const pts   = useRef([]);
  const raf   = useRef();

  useEffect(() => {
    const c   = ref.current;
    const ctx = c.getContext("2d");

    const resize = () => {
      c.width  = c.offsetWidth;
      c.height = c.offsetHeight;
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(c);

    const N = window.innerWidth < 600 ? 55 : 115;
    pts.current = Array.from({ length: N }, () => ({
      x:  Math.random() * c.width,
      y:  Math.random() * c.height,
      // increase base speed for more lively motion
      vx: (Math.random() - .5) * .90,
      vy: (Math.random() - .5) * .90,
      r:  Math.random() * 1.6 + .5,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      const col = dark ? "0,255,209" : "0,153,170";
      // choose a separate line color (white on dark, black on light)
      const lineCol = dark ? "247, 247, 251" : "0,0,0";

      // Draw & move particles
      pts.current.forEach(p => {
        // speed multiplier keeps motion faster overall
        const speed = dark ? light ? 10.3 : 3.1 : 4.1;
        p.x += p.vx * speed;
        p.y += p.vy * speed;
        if (p.x < 0 || p.x > c.width)  p.vx *= -1;
        if (p.y < 0 || p.y > c.height) p.vy *= -1;

        // Mouse repulse
        const dx = p.x - mouse.current.x;
        const dy = p.y - mouse.current.y;
        const d  = Math.hypot(dx, dy);
        if (d < 100) {
          p.x += (dx / d) * 2;
          p.y += (dy / d) * 2;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        // darker / more opaque particles so they're more visible
        ctx.fillStyle = `rgba(${col},${dark ? 4 : .6 })`;
        ctx.fill();
      });

      // Draw connecting lines
      for (let i = 0; i < pts.current.length; i++) {
        for (let j = i + 1; j < pts.current.length; j++) {
          const a = pts.current[i];
          const b = pts.current[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            // use dedicated line color
            ctx.strokeStyle = `rgba(${lineCol},${(1 - d / 130) * .36})`;
            ctx.lineWidth   = .7;
            ctx.stroke();
          }
        }
      }

      raf.current = requestAnimationFrame(tick);
    };
    tick();

    const onM = e => {
      const r = c.getBoundingClientRect();
      mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onT = e => {
      const r = c.getBoundingClientRect();
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        mouse.current = { x: touch.clientX - r.left, y: touch.clientY - r.top };
      }
    };
    const onTE = () => {
      mouse.current = { x: -9999, y: -9999 };
    };
    c.addEventListener("mousemove", onM);
    c.addEventListener("touchmove", onT, { passive: true });
    c.addEventListener("touchend", onTE);
    c.addEventListener("touchcancel", onTE);

    return () => {
      cancelAnimationFrame(raf.current);
      ro.disconnect();
      c.removeEventListener("mousemove", onM);
      c.removeEventListener("touchmove", onT);
      c.removeEventListener("touchend", onTE);
      c.removeEventListener("touchcancel", onTE);
    };
  }, [dark]);

  return (
    <canvas
      ref={ref}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0 }}
    />
  );
}