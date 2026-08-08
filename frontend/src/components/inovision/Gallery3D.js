import { useCallback, useEffect, useRef, useState } from "react";

export default function Gallery3D({ items }) {
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);
  const startX = useRef(0);

  const slide = useCallback(
    (dir) => setActive((cur) => (cur + dir + items.length) % items.length),
    [items.length]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.children[0];
    if (!first) return;
    const cardWidth = first.offsetWidth + 14;
    track.style.transform = `translateX(-${active * cardWidth}px)`;
  }, [active]);

  useEffect(() => {
    const id = setInterval(() => slide(1), 5200);
    return () => clearInterval(id);
  }, [slide]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onStart = (e) => { startX.current = e.touches[0].clientX; };
    const onEnd = (e) => {
      const endX = e.changedTouches[0].clientX;
      if (endX - startX.current > 50) slide(-1);
      if (startX.current - endX > 50) slide(1);
    };
    track.addEventListener("touchstart", onStart, { passive: true });
    track.addEventListener("touchend", onEnd);
    return () => {
      track.removeEventListener("touchstart", onStart);
      track.removeEventListener("touchend", onEnd);
    };
  }, [slide]);

  return (
    <div className="iv-gallery-3d">
      <div className="iv-gallery-track" ref={trackRef}>
        {items.map((it, i) => (
          <div key={it.src} className={`iv-gallery-card ${i === active ? "active" : ""}`}>
            <img src={it.src} alt={it.alt} loading={i === 0 ? "eager" : "lazy"} />
            <div className="info">
              <h3>{it.title}</h3>
              <span>{it.subtitle}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="iv-gallery-controls">
        <button type="button" className="iv-gallery-btn" onClick={() => slide(-1)} aria-label="Previous project">← Prev</button>
        <button type="button" className="iv-gallery-btn" onClick={() => slide(1)} aria-label="Next project">Next →</button>
      </div>
    </div>
  );
}
