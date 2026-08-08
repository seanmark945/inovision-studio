import { useEffect, useRef } from "react";

export default function HeroParallax({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let enabled = fine.matches && !reduced.matches;

    const update = () => {
      enabled = fine.matches && !reduced.matches;
      if (!enabled) el.style.setProperty("--px", "0");
    };
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);

    let tx = 0, ty = 0, mx = 0, my = 0;
    let raf = null;

    const tick = () => {
      tx += (mx - tx) * 0.07;
      ty += (my - ty) * 0.07;
      el.style.setProperty("--px", String(tx));
      el.style.setProperty("--py", String(ty));
      if (Math.abs(mx - tx) > 0.0005 || Math.abs(my - ty) > 0.0005) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = null;
      }
    };

    const onMove = (e) => {
      if (!enabled) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      mx = (e.clientX / w - 0.5) * 2;
      my = (e.clientY / h - 0.5) * 2;
      if (raf == null) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} style={{ "--px": "0", "--py": "0", width: "100%", height: "100%", position: "absolute", inset: 0 }}>
      {children}
    </div>
  );
}
