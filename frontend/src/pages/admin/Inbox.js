import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import AdminShell from "../../components/inovision/AdminShell";
import { apiFetch, isAuthed } from "../../lib/adminApi";

function fmt(iso) {
  try { return new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); }
  catch { return ""; }
}

function MessageRow({ message, onChange }) {
  const [expanded, setExpanded] = useState(!message.read_at);
  const [busy, setBusy] = useState(false);

  const doAction = async (fn) => { setBusy(true); await fn(); setBusy(false); onChange(); };

  const toggle = async () => {
    const willExpand = !expanded;
    setExpanded(willExpand);
    if (willExpand && !message.read_at) {
      await apiFetch(`/api/admin/messages/${message.id}/read`, { method: "POST" });
      onChange();
    }
  };

  return (
    <article className={`iv-msg ${message.read_at ? "" : "unread"}`}>
      <div onClick={toggle} style={{ cursor: "pointer" }}>
        <div className="iv-msg-from">
          {message.name}
          <a href={`mailto:${message.email}?subject=Re: ${encodeURIComponent(message.subject || "Your inquiry")}`} className="email" onClick={(e) => e.stopPropagation()}>{message.email}</a>
        </div>
        {message.subject && <div className="iv-msg-subject">{message.subject}</div>}
      </div>
      <div className="iv-msg-when">{fmt(message.created_at)}</div>
      {expanded && (
        <>
          <div className="iv-msg-body">{message.body}</div>
          <div className="iv-msg-actions">
            {message.read_at ? (
              <button className="iv-btn-ghost" disabled={busy} onClick={() => doAction(() => apiFetch(`/api/admin/messages/${message.id}/unread`, { method: "POST" }))}>Mark Unread</button>
            ) : (
              <button className="iv-btn-ghost" disabled={busy} onClick={() => doAction(() => apiFetch(`/api/admin/messages/${message.id}/read`, { method: "POST" }))}>Mark Read</button>
            )}
            <a className="iv-btn-ghost" href={`mailto:${message.email}?subject=Re: ${encodeURIComponent(message.subject || "Your inquiry")}`}>Reply</a>
            <button className="iv-btn-ghost" disabled={busy} style={{ marginLeft: "auto", color: "#d9a0a0" }} onClick={() => { if (window.confirm("Delete this message? This cannot be undone.")) doAction(() => apiFetch(`/api/admin/messages/${message.id}`, { method: "DELETE" })); }}>Delete</button>
          </div>
        </>
      )}
    </article>
  );
}

export default function AdminInbox() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const res = await apiFetch("/api/admin/messages");
      const d = await res.json();
      setMessages(d.messages || []);
    } catch { /* handled by apiFetch */ }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!isAuthed()) { navigate("/admin/login"); return; }
    load();
  }, [load, navigate]);

  const unread = messages.filter((m) => !m.read_at).length;

  return (
    <AdminShell active="inbox" title="Inbox" subtitle={loading ? "Loading…" : `${messages.length} message${messages.length === 1 ? "" : "s"} · ${unread} unread`}>
      {loading ? (
        <div className="iv-empty">Loading…</div>
      ) : messages.length === 0 ? (
        <div className="iv-empty">No messages yet. Inquiries from the contact form will appear here.</div>
      ) : (
        <div className="iv-msg-list">
          {messages.map((m) => <MessageRow key={m.id} message={m} onChange={load} />)}
        </div>
      )}
    </AdminShell>
  );
}
