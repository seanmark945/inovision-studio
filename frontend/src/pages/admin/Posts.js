import { useEffect, useState, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import AdminShell from "../../components/inovision/AdminShell";
import { apiFetch, isAuthed } from "../../lib/adminApi";

const TEMPLATES = [
  { key: "editorial", label: "Editorial" },
  { key: "gallery", label: "Gallery" },
  { key: "photo-essay", label: "Photo Essay" },
  { key: "minimal", label: "Minimal" },
];

function blankPost() {
  return { title: "", subtitle: "", body: "", template: "editorial", images: [], published: false };
}

function fmt(iso) { try { return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); } catch { return ""; } }

function Editor({ initial, onSaved, onCancel }) {
  const [post, setPost] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef(null);

  const set = (k, v) => setPost((p) => ({ ...p, [k]: v }));

  const addFiles = (files) => {
    const arr = Array.from(files).slice(0, 3 - post.images.length);
    arr.forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => setPost((p) => ({ ...p, images: [...p.images, reader.result].slice(0, 3) }));
      reader.readAsDataURL(file);
    });
  };

  const save = async (publishOverride) => {
    setSaving(true); setError("");
    const payload = { ...post, published: publishOverride !== undefined ? publishOverride : post.published };
    try {
      const path = post.id ? `/api/admin/posts/${post.id}` : "/api/admin/posts";
      const method = post.id ? "PUT" : "POST";
      const res = await apiFetch(path, { method, body: JSON.stringify(payload) });
      const d = await res.json();
      if (!res.ok) { setError(d?.detail?.error || d?.error || "Save failed"); setSaving(false); return; }
      onSaved();
    } catch (e) { setError("Save failed"); setSaving(false); }
  };

  return (
    <div className="iv-editor">
      <div>
        <div className="iv-editor-field">
          <label>Title</label>
          <input className="iv-title" type="text" value={post.title} onChange={(e) => set("title", e.target.value)} placeholder="Post title" />
        </div>
        <div className="iv-editor-field">
          <label>Subtitle</label>
          <input type="text" value={post.subtitle || ""} onChange={(e) => set("subtitle", e.target.value)} placeholder="Optional standfirst" />
        </div>
        <div className="iv-editor-field">
          <label>Body</label>
          <textarea className="iv-body" value={post.body} onChange={(e) => set("body", e.target.value)} placeholder="Write your entry… (blank line = new paragraph)" rows={16} />
        </div>
        {error && <div className="iv-form-error" role="alert">{error}</div>}
        <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
          <button className="iv-admin-btn iv-admin-btn-primary" disabled={saving} onClick={() => save()}>{saving ? "Saving…" : "Save"}</button>
          <button className="iv-admin-btn" disabled={saving} onClick={() => save(!post.published)}>{post.published ? "Save as Draft" : "Save & Publish"}</button>
          <button className="iv-admin-btn" disabled={saving} onClick={onCancel} style={{ marginLeft: "auto" }}>Cancel</button>
        </div>
      </div>
      <div className="iv-editor-side">
        <div className="iv-editor-panel">
          <h3>Template</h3>
          <select value={post.template} onChange={(e) => set("template", e.target.value)}>
            {TEMPLATES.map((t) => <option key={t.key} value={t.key}>{t.label}</option>)}
          </select>
        </div>
        <div className="iv-editor-panel">
          <h3>Status</h3>
          <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
            <input type="checkbox" checked={post.published} onChange={(e) => set("published", e.target.checked)} />
            <span>{post.published ? "Published" : "Draft"}</span>
          </label>
        </div>
        <div className="iv-editor-panel">
          <h3>Images ({post.images.length}/3)</h3>
          <div
            className={`iv-dropzone ${dragging ? "dragging" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }}
            onClick={() => fileRef.current && fileRef.current.click()}
          >
            <input ref={fileRef} type="file" accept="image/*" multiple onChange={(e) => addFiles(e.target.files)} />
            <span>Drop images or click to upload</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 12 }}>
            {post.images.map((src, i) => (
              <div key={i} style={{ position: "relative" }}>
                <img src={src} alt="" style={{ width: "100%", aspectRatio: "1", objectFit: "cover", borderRadius: 6, border: "1px solid var(--border)" }} />
                <button type="button" onClick={() => set("images", post.images.filter((_, idx) => idx !== i))} style={{ position: "absolute", top: 4, right: 4, background: "rgba(0,0,0,0.7)", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", width: 22, height: 22 }}>×</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminPosts() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // post object or null

  const load = useCallback(async () => {
    try {
      const res = await apiFetch("/api/admin/posts");
      const d = await res.json();
      setPosts(d.posts || []);
    } catch { /* handled */ }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!isAuthed()) { navigate("/admin/login"); return; }
    load();
  }, [load, navigate]);

  const onSaved = () => { setEditing(null); setLoading(true); load(); };

  const togglePublish = async (p) => { await apiFetch(`/api/admin/posts/${p.id}/publish`, { method: "POST" }); load(); };
  const remove = async (p) => { if (window.confirm("Delete this post?")) { await apiFetch(`/api/admin/posts/${p.id}`, { method: "DELETE" }); load(); } };

  return (
    <AdminShell
      active="posts"
      title="Posts"
      subtitle={editing ? (editing.id ? "Editing post" : "New post") : `${posts.length} post${posts.length === 1 ? "" : "s"}`}
      actions={!editing && <button className="iv-admin-btn iv-admin-btn-primary" onClick={() => setEditing(blankPost())}>+ New Post</button>}
    >
      {editing ? (
        <Editor initial={editing} onSaved={onSaved} onCancel={() => setEditing(null)} />
      ) : loading ? (
        <div className="iv-empty">Loading…</div>
      ) : posts.length === 0 ? (
        <div className="iv-empty">No posts yet. Click “+ New Post” to write your first entry.</div>
      ) : (
        <table className="iv-posts-table">
          <thead>
            <tr><th>Title</th><th>Template</th><th>Status</th><th>Views</th><th>Created</th><th></th></tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id}>
                <td><div className="title">{p.title}</div>{p.subtitle && <div className="meta">{p.subtitle}</div>}</td>
                <td style={{ textTransform: "capitalize" }}>{(p.template || "editorial").replace("-", " ")}</td>
                <td><span className={`iv-pill ${p.published ? "iv-pill-pub" : "iv-pill-draft"}`}>{p.published ? "Published" : "Draft"}</span></td>
                <td>{p.views || 0}</td>
                <td>{fmt(p.created_at)}</td>
                <td style={{ whiteSpace: "nowrap" }}>
                  <button className="iv-btn-ghost" onClick={() => setEditing({ ...p, subtitle: p.subtitle || "", images: p.images || [] })}>Edit</button>
                  <button className="iv-btn-ghost" onClick={() => togglePublish(p)}>{p.published ? "Unpublish" : "Publish"}</button>
                  <button className="iv-btn-ghost" style={{ color: "#d9a0a0" }} onClick={() => remove(p)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </AdminShell>
  );
}
