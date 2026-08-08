import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const links = [
  { href: "/", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Journal" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);
  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <nav className={`iv-nav ${scrolled ? "scrolled" : ""}`}>
        <div className="iv-nav-glass" aria-hidden="true" />
        <div className="iv-nav-inner">
          <Link to="/" aria-label="Inovision Studios — Home" className="iv-logo-link">
            <Logo />
          </Link>
          <div className="iv-nav-links">
            {links.map((l) => (
              <Link key={l.href} to={l.href} className={isActive(l.href) ? "active" : ""}>
                {l.label}
              </Link>
            ))}
          </div>
          <Link to="/contact" className="iv-nav-cta hidden md:inline-block">
            Start Project
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            className={`iv-hamburger ${open ? "active" : ""}`}
            onClick={() => setOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
      <div className={`iv-mobile-menu ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="iv-mobile-menu-inner">
          {links.map((l) => (
            <Link key={l.href} to={l.href} onClick={close} className={isActive(l.href) ? "active" : ""}>
              {l.label}
            </Link>
          ))}
          <Link to="/contact" className="mobile-cta" onClick={close}>START PROJECT</Link>
        </div>
      </div>
    </>
  );
}
