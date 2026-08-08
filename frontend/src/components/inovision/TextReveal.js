import { Fragment, useEffect, useRef, createElement } from "react";

export default function TextReveal({ text, className, as = "span", delay = 0, stagger = 55 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reveal = () => el.classList.add("iv-textreveal-visible");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            reveal();
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    const fallback = window.setTimeout(reveal, 1500);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const words = text.split(" ");
  return createElement(
    as,
    { ref, className: `iv-textreveal ${className ?? ""}` },
    words.map((word, i) => (
      <Fragment key={i}>
        <span className="iv-textreveal-word">
          <span className="iv-textreveal-inner" style={{ transitionDelay: `${delay + i * stagger}ms` }}>
            {word}
          </span>
        </span>
        {i < words.length - 1 ? " " : ""}
      </Fragment>
    ))
  );
}
