import { useEffect, useRef, useState } from "react";

const API = process.env.REACT_APP_BACKEND_URL;

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const successRef = useRef(null);

  useEffect(() => {
    if (status === "ok" && successRef.current) {
      successRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [status]);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    setError("");
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());

    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json?.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("ok");
      try { form.reset(); } catch { /* ignore */ }
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div ref={successRef} className="iv-contact-success" role="status" aria-live="polite">
        <div className="iv-contact-success-check" aria-hidden="true">✓</div>
        <h3>Message received.</h3>
        <p>Thanks for reaching out. We&apos;ll reply personally within one business day — usually within a few hours.</p>
        <button type="button" className="iv-contact-success-btn" onClick={() => setStatus("idle")}>Send another note</button>
      </div>
    );
  }

  return (
    <form className="iv-form" onSubmit={onSubmit} noValidate>
      <div>
        <label htmlFor="cf-name">Name</label>
        <input id="cf-name" name="name" type="text" required maxLength={120} autoComplete="name" />
      </div>
      <div>
        <label htmlFor="cf-email">Email</label>
        <input id="cf-email" name="email" type="email" required maxLength={200} autoComplete="email" />
      </div>
      <div>
        <label htmlFor="cf-subject">Subject</label>
        <input id="cf-subject" name="subject" type="text" maxLength={200} placeholder="Restaurant site, vape brand, $500 launch, etc." />
      </div>
      <div>
        <label htmlFor="cf-body">Tell us about your project</label>
        <textarea id="cf-body" name="body" required maxLength={4000} placeholder="A few sentences about your brand, audience, and what you need." />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px", opacity: 0 }} aria-hidden="true" />
      <button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Send Inquiry"}
      </button>
      {status === "error" && <div className="iv-form-error" role="alert">{error}</div>}
    </form>
  );
}
