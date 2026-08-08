import { useEffect, useRef, createElement } from "react";

export default function Reveal({ children, className, style, as = "div" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "-40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const merged = `iv-reveal ${className ?? ""}`.trim();
  return createElement(as, { ref, className: merged, style }, children);
}
