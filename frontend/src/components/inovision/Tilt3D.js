import { useEffect, useRef } from "react";

export default function Tilt3D({ children, className, style, intensity = 8, glare = true }) {
  const ref = useRef(null);
  const glareRef = useRef(null);
  const rafRef = useRef(null);
  const enabled = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fineCursor = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      enabled.current = fineCursor.matches && !reduced.matches;
      if (!enabled.current) {
        el.style.transform = "";
        if (glareRef.current) glareRef.current.style.opacity = "0";
      }
    };
    update();
    fineCursor.addEventListener("change", update);
    reduced.addEventListener("change", update);

    let mouseX = 0, mouseY = 0, tx = 0, ty = 0, active = false;

    const animate = () => {
      tx += (mouseX - tx) * 0.15;
      ty += (mouseY - ty) * 0.15;
      const rotX = (-ty * intensity).toFixed(2);
      const rotY = (tx * intensity).toFixed(2);
      el.style.transform = `perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(0)`;
      if (glare && glareRef.current) {
        const gx = 50 + tx * 60;
        const gy = 50 + ty * 60;
        glareRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.18) 0%, transparent 55%)`;
        glareRef.current.style.opacity = active ? "1" : "0";
      }
      if (active || Math.abs(mouseX - tx) > 0.001 || Math.abs(mouseY - ty) > 0.001) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        rafRef.current = null;
      }
    };

    const onMove = (e) => {
      if (!enabled.current) return;
      const rect = el.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      active = true;
      if (rafRef.current == null) rafRef.current = requestAnimationFrame(animate);
    };
    const onLeave = () => {
      if (!enabled.current) return;
      mouseX = 0; mouseY = 0; active = false;
      if (rafRef.current == null) rafRef.current = requestAnimationFrame(animate);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      fineCursor.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [intensity, glare]);

  return (
    <div
      ref={ref}
      className={`iv-tilt ${className ?? ""}`}
      style={{
        transformStyle: "preserve-3d",
        willChange: "transform",
        transition: "transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
        ...style,
      }}
    >
      {glare && (
        <div
          ref={glareRef}
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0, transition: "opacity 0.3s ease", zIndex: 2, mixBlendMode: "overlay" }}
        />
      )}
      {children}
    </div>
  );
}
