import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminShell from "../../components/inovision/AdminShell";
import { apiFetch, isAuthed } from "../../lib/adminApi";

function Chart({ title, data }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="iv-chart">
      <h3>{title}</h3>
      <div className="iv-chart-bars">
        {data.map((d, i) => (
          <div key={i} className={`iv-chart-bar ${d.value === 0 ? "zero" : ""}`} style={{ height: `${(d.value / max) * 100}%` }} title={`${d.day}: ${d.value}`}>
            {d.value > 0 && <span className="v">{d.value}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function fmt(iso) { try { return new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); } catch { return ""; } }

export default function AdminAnalytics() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthed()) { navigate("/admin/login"); return; }
    apiFetch("/api/admin/analytics")
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, [navigate]);

  const t = data?.totals || {};

  return (
    <AdminShell active="analytics" title="Analytics" subtitle="Messages, posts and views at a glance">
      {loading || !data ? (
        <div className="iv-empty">Loading…</div>
      ) : (
        <>
          <div className="iv-stats">
            <div className="iv-stat"><div className="iv-stat-label">Messages</div><div className="iv-stat-value">{t.messages}</div><div className="iv-stat-sub">{t.unread} unread</div></div>
            <div className="iv-stat"><div className="iv-stat-label">Posts</div><div className="iv-stat-value">{t.posts}</div><div className="iv-stat-sub">{t.published} published</div></div>
            <div className="iv-stat"><div className="iv-stat-label">Total Views</div><div className="iv-stat-value">{t.views}</div><div className="iv-stat-sub">across all posts</div></div>
            <div className="iv-stat"><div className="iv-stat-label">Published</div><div className="iv-stat-value">{t.published}</div><div className="iv-stat-sub">live entries</div></div>
          </div>

          <Chart title="Messages · last 14 days" data={data.messages_chart || []} />
          <Chart title="Post views · last 14 days" data={data.views_chart || []} />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="iv-analytics-cols">
            <div className="iv-activity">
              <h3 style={{ fontFamily: "var(--font-display), serif", fontSize: "1.15rem", marginBottom: 16 }}>Top Posts</h3>
              {(data.top_posts || []).length === 0 ? <p style={{ color: "var(--muted)" }}>No posts yet.</p> : (data.top_posts || []).map((p) => (
                <div key={p.slug} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderTop: "1px solid var(--border)" }}>
                  <span>{p.title}</span><span style={{ color: "var(--accent)" }}>{p.views} views</span>
                </div>
              ))}
            </div>
            <div className="iv-activity">
              <h3 style={{ fontFamily: "var(--font-display), serif", fontSize: "1.15rem", marginBottom: 16 }}>Recent Activity</h3>
              {(data.recent_activity || []).length === 0 ? <p style={{ color: "var(--muted)" }}>No activity yet.</p> : (data.recent_activity || []).map((a, i) => (
                <div key={i} style={{ padding: "10px 0", borderTop: "1px solid var(--border)" }}>
                  <div style={{ fontSize: 14 }}>{a.name}{a.subject ? ` — ${a.subject}` : ""}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>{fmt(a.created_at)}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </AdminShell>
  );
}
