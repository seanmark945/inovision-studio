import { Link, useNavigate } from "react-router-dom";
import { clearToken } from "../../lib/adminApi";

const nav = [
  { key: "inbox", href: "/admin/inbox", label: "Inbox" },
  { key: "posts", href: "/admin/posts", label: "Posts" },
  { key: "analytics", href: "/admin/analytics", label: "Analytics" },
];

export default function AdminShell({ children, active, title, subtitle, actions }) {
  const navigate = useNavigate();
  const logout = () => { clearToken(); navigate("/admin/login"); };

  return (
    <div className="iv-admin-grid">
      <aside className="iv-admin-side" aria-label="Admin sections">
        <Link to="/" className="iv-admin-brand">
          <span className="b-main">INOVISION</span>
          <span className="b-sub">Studios · Admin</span>
        </Link>
        <nav className="iv-admin-nav">
          {nav.map((n) => (
            <Link key={n.key} to={n.href} className={active === n.key ? "active" : ""}>{n.label}</Link>
          ))}
        </nav>
        <div className="iv-admin-side-foot">
          <Link to="/" className="iv-admin-back">← View site</Link>
          <button type="button" className="iv-admin-btn" onClick={logout} style={{ marginTop: 12 }}>Log out</button>
        </div>
      </aside>
      <main className="iv-admin-main">
        {(title || actions) && (
          <header className="iv-admin-head">
            <div>
              {title && <h1>{title}</h1>}
              {subtitle && <p>{subtitle}</p>}
            </div>
            {actions && <div className="iv-admin-actions">{actions}</div>}
          </header>
        )}
        {children}
      </main>
    </div>
  );
}
