import { useEffect, useRef } from "react";

export default function CursorAccent() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    let tx = -100, ty = -100, mx = -100, my = -100;
    let raf = null;

    const tick = () => {
      tx += (mx - tx) * 0.25;
      ty += (my - ty) * 0.25;
      el.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      el.classList.add("visible");
      const t = e.target;
      if (t && (t.closest("a, button, [role='button'], .iv-tilt") || t.tagName === "BUTTON")) {
        el.classList.add("hover-link");
      } else {
        el.classList.remove("hover-link");
      }
      if (raf == null) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => el.classList.remove("visible");

    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={cursorRef} className="iv-cursor" aria-hidden="true" />;
}
