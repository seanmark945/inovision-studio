import { Link } from "react-router-dom";

export default function Breadcrumbs({ items }) {
  return (
    <nav
      aria-label="Breadcrumb"
      style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "var(--muted)", marginBottom: 24 }}
    >
      {items.map((it, i) => (
        <span key={it.href}>
          {i > 0 && <span style={{ margin: "0 10px", color: "#555" }}>/</span>}
          {i === items.length - 1 ? (
            <span style={{ color: "var(--accent)" }}>{it.name}</span>
          ) : (
            <Link to={it.href}>{it.name}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}
