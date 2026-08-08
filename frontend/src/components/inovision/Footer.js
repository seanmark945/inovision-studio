import { Link } from "react-router-dom";
import Logo from "./Logo";
import SmileyAdmin from "./SmileyAdmin";

const year = new Date().getFullYear();
const CONTACT_EMAIL = "hello@inovision.vision";

export default function Footer() {
  return (
    <footer className="iv-footer">
      <div className="iv-footer-grid">
        <div className="iv-footer-col">
          <Link to="/" className="block mb-3"><Logo /></Link>
          <p style={{ maxWidth: 320 }}>
            Cutting-edge graphic design and web for restaurants and premium vape brands.
          </p>
          <div style={{ marginTop: 16, display: "flex", gap: 18, alignItems: "center" }}>
            <a href="#" aria-label="Instagram"><img src="/assets/social-ig.png" alt="" width={18} height={18} style={{ opacity: 0.85 }} /></a>
            <a href="#" aria-label="LinkedIn"><img src="/assets/social-in.png" alt="" width={18} height={18} style={{ opacity: 0.85 }} /></a>
            <a href="#" aria-label="Behance"><img src="/assets/social-be.png" alt="" width={18} height={18} style={{ opacity: 0.85 }} /></a>
          </div>
        </div>
        <div className="iv-footer-col">
          <h4>EXPLORE</h4>
          <Link to="/">Work</Link>
          <Link to="/about">About</Link>
          <Link to="/blog">Journal</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/privacy">Privacy</Link>
        </div>
        <div className="iv-footer-col">
          <h4>CONTACT</h4>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <p style={{ marginTop: 8, fontSize: 13 }}>Midwest, USA</p>
        </div>
      </div>
      <div className="iv-footer-bottom">
        <div className="iv-footer-line">
          © {year} Inovision Studio. All rights reserved. · Powered by{" "}
          <a href="https://sophiaxt.com" target="_blank" rel="noopener noreferrer" className="iv-footer-sophiaxt">sophiaxt.com</a>
        </div>
        <div className="iv-footer-smiley-row">
          <SmileyAdmin />
        </div>
      </div>
    </footer>
  );
}
