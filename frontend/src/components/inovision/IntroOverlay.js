// Static, always-mounted intro overlay. Dismissal is 100% CSS-animation
// driven (no JS timers, no DOM removal) so it survives reduced-motion and
// any external DOM re-sync. It plays once on first mount and stays hidden.
export default function IntroOverlay() {
  return (
    <div className="iv-intro" data-testid="intro-overlay" aria-hidden="true">
      <div className="iv-intro-vignette" />
      <div className="iv-intro-inner">
        <div className="iv-intro-logo-wrap">
          <img
            src="/assets/logo-inovision.png"
            alt="Inovision Studios"
            className="iv-intro-logo"
            draggable={false}
          />
          <span className="iv-intro-shimmer" />
        </div>
        <div className="iv-intro-line" />
        <div className="iv-intro-tag">Premium Design Studio</div>
      </div>
    </div>
  );
}
