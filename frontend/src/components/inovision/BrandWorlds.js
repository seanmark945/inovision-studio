import { useCallback, useEffect, useState } from "react";

export default function BrandWorlds({ items, interval = 4200 }) {
  const [active, setActive] = useState(0);
  const n = items.length;

  const next = useCallback(() => setActive((a) => (a + 1) % n), [n]);

  useEffect(() => {
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [next, interval]);

  return (
    <div className="iv-worlds">
      <div className="iv-worlds-stage">
        {items.map((it, i) => {
          const offset = (i - active + n) % n;
          const relative = offset > n / 2 ? offset - n : offset;
          const abs = Math.abs(relative);
          const tx = relative * 180;
          const tz = -abs * 220;
          const ry = -relative * 22;
          const opacity = abs > 2 ? 0 : 1 - abs * 0.18;
          const filter = abs === 0 ? "none" : `blur(${abs * 1.2}px) brightness(${1 - abs * 0.12})`;
          const zIndex = 100 - abs;
          return (
            <div
              key={it.src}
              className="iv-world-card"
              style={{
                transform: `translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg)`,
                opacity,
                filter,
                zIndex,
                pointerEvents: abs === 0 ? "auto" : "none",
              }}
              aria-hidden={abs !== 0}
            >
              <img src={it.src} alt={it.alt} loading="lazy" />
              <div className="iv-world-label">
                <small>{it.kind}</small>
                {it.name}
              </div>
            </div>
          );
        })}
      </div>
      <div className="iv-worlds-controls">
        {items.map((it, i) => (
          <button
            key={it.src}
            type="button"
            aria-label={`View ${it.name}`}
            className={`iv-worlds-dot ${i === active ? "active" : ""}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  );
}
