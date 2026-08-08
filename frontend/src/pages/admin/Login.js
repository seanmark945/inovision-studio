import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../../lib/adminApi";

function EyeIcon() {
  return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>);
}
function EyeOffIcon() {
  return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94" /><path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c6.5 0 10 7 10 7a18.56 18.56 0 0 1-2.16 3.19" /><path d="M14.12 14.12A3 3 0 1 1 9.88 9.88" /><line x1="2" y1="2" x2="22" y2="22" /></svg>);
}

export default function AdminLogin() {
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [showPw, setShowPw] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setPending(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    try {
      await login(String(fd.get("email") || ""), String(fd.get("password") || ""));
      navigate("/admin/inbox");
    } catch (err) {
      setError(err.message || "Login failed");
      setPending(false);
    }
  }

  return (
    <div className="iv-login-shell">
      <div className="iv-login-grain" aria-hidden="true" />
      <div className="iv-login-corner-tl" aria-hidden="true" />
      <div className="iv-login-corner-br" aria-hidden="true" />
      <Link to="/" className="iv-login-back">← Back to site</Link>
      <div className="iv-login-card">
        <div className="iv-login-card-inner">
          <div className="iv-login-brand">
            <span className="brand-main">INOVISION</span>
            <span className="brand-sub">Studios · Admin</span>
          </div>
          <h1 className="iv-login-title">Welcome <em>back.</em></h1>
          <p className="iv-login-sub">Sign in to manage inbox, posts and analytics.</p>
          <form className="iv-login-form" onSubmit={onSubmit} noValidate>
            <div className="iv-login-field">
              <label htmlFor="al-email">Email</label>
              <div className="iv-login-input">
                <input id="al-email" name="email" type="email" autoComplete="username" required autoFocus placeholder="you@example.com" />
              </div>
            </div>
            <div className="iv-login-field">
              <label htmlFor="al-pw">Password</label>
              <div className="iv-login-input">
                <input id="al-pw" name="password" type={showPw ? "text" : "password"} autoComplete="current-password" required placeholder="••••••••" />
                <button type="button" className="iv-login-eye" onClick={() => setShowPw((v) => !v)} aria-label={showPw ? "Hide password" : "Show password"} tabIndex={-1}>
                  {showPw ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>
            <button type="submit" className="iv-login-submit" disabled={pending}>
              <span>{pending ? "Signing in…" : "Sign In"}</span>
              <span className="arrow" aria-hidden="true">→</span>
            </button>
            {error && <div className="iv-form-error" role="alert">{error}</div>}
          </form>
          <div className="iv-login-foot">Inovision Studios · Private area</div>
        </div>
      </div>
    </div>
  );
}
