import { useState } from "react";

export default function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={`iv-faq ${isOpen ? "open" : ""}`}>
            <button
              type="button"
              className="iv-faq-q"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              {it.q}
            </button>
            <div className="iv-faq-a">{it.a}</div>
          </div>
        );
      })}
    </div>
  );
}
