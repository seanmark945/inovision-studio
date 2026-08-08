export default function Marquee({ items, speed = 28 }) {
  const list = [...items, ...items, ...items];
  return (
    <div className="iv-marquee" aria-hidden="true">
      <div className="iv-marquee-track" style={{ animationDuration: `${speed}s` }}>
        {list.map((label, i) => (
          <span key={`${label}-${i}`} className="iv-marquee-item">
            {label}
            <span className="iv-marquee-dot">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
