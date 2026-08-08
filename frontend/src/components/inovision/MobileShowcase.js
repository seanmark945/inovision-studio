export default function MobileShowcase({ items }) {
  return (
    <div className="iv-mobile-strip">
      {items.map((p) => (
        <div className="iv-mobile-strip-item" key={p.src}>
          <img src={p.src} alt={p.alt} loading="lazy" />
        </div>
      ))}
    </div>
  );
}
