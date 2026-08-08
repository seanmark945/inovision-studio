import { Link } from "react-router-dom";
import Nav from "../components/inovision/Nav";
import Footer from "../components/inovision/Footer";
import HeroVideo from "../components/inovision/HeroVideo";
import HeroParallax from "../components/inovision/HeroParallax";
import BrandWorlds from "../components/inovision/BrandWorlds";
import Gallery3D from "../components/inovision/Gallery3D";
import ProcessTimeline from "../components/inovision/ProcessTimeline";
import MobileShowcase from "../components/inovision/MobileShowcase";
import Marquee from "../components/inovision/Marquee";
import Reveal from "../components/inovision/Reveal";
import Magnetic from "../components/inovision/Magnetic";
import TextReveal from "../components/inovision/TextReveal";

const worlds = [
  { src: "/assets/portfolio-cornerstore.png", name: "Cornerstore", kind: "Vape & Convenience", alt: "Cornerstore brand website" },
  { src: "/assets/portfolio-mi-budz.png", name: "Mi Budz", kind: "Cannabis Brand", alt: "Mi Budz cannabis brand" },
  { src: "/assets/portfolio-redeye.png", name: "Red Eye", kind: "Vape Brand", alt: "Red Eye vape brand" },
  { src: "/assets/restaurant-web-mockup.jpg", name: "Atelier", kind: "Restaurant", alt: "Restaurant website mockup" },
  { src: "/assets/vape-shop-web-mockup.jpg", name: "Vertex", kind: "Vape Commerce", alt: "Vape shop website mockup" },
];

const gallery = [
  { src: "/assets/restaurant-architecture-render.jpg", alt: "Fine dining restaurant", title: "Aether", subtitle: "Restaurant — Fine Dining" },
  { src: "/assets/vape-product-render.jpg", alt: "Vape product render", title: "Lumen", subtitle: "Vape — Product System" },
  { src: "/assets/restaurant-interior-render.jpg", alt: "Restaurant interior", title: "Atelier", subtitle: "Restaurant — Interior" },
  { src: "/assets/vape-packaging-render.jpg", alt: "Vape packaging", title: "Vertex", subtitle: "Vape — Packaging" },
  { src: "/assets/mockup-web-restaurant-01.jpg", alt: "Restaurant web design", title: "Calder", subtitle: "Restaurant — Web" },
];

const services = [
  { title: "Web Design", body: "Editorial layouts, reservation systems, age-gated commerce, and refined interactions that match the brand’s room." },
  { title: "Brand Identity", body: "Wordmarks, palette systems, typographic voice, and the rules that hold every touchpoint together over time." },
  { title: "Print & Packaging", body: "Menus, packaging, lookbooks, and signage. The same editorial sensibility, on physical objects." },
  { title: "Mobile Experiences", body: "Phone-first design and build. We test on real devices before we ship, not in a browser inspector." },
  { title: "Character Design", body: "Original mascots and brand characters that become the soul of a brand. Pixar-quality craft, original IP." },
  { title: "Brand Strategy", body: "Positioning, voice, audience, and the underlying story. We dig into the brief before we open a design file." },
];

const steps = [
  { num: "01", title: "Discovery", body: "We dig into your brand, audience, and goals before touching a design file — so every decision has a reason.", image: "/assets/studio.jpg", alt: "Studio discovery" },
  { num: "02", title: "Design", body: "Custom layouts, palette, motion, and a bespoke component library. No templates, ever.", image: "/assets/design-system.jpg", alt: "Design system" },
  { num: "03", title: "Build", body: "Pixel-obsessive front-end engineering, mobile-first, tested on real devices before launch.", image: "/assets/template-desktop.jpg", alt: "Build phase" },
  { num: "04", title: "Launch", body: "We ship, measure, and refine — designing backwards from reservations, sign-ups and sales.", image: "/assets/hero-03.jpg", alt: "Launch phase" },
];

const phones = [
  { src: "/assets/phone-aether.jpg", alt: "Aether mobile" },
  { src: "/assets/phone-lumen.jpg", alt: "Lumen mobile" },
  { src: "/assets/phone-atelier.jpg", alt: "Atelier mobile" },
  { src: "/assets/phone-vertex.jpg", alt: "Vertex mobile" },
  { src: "/assets/phone-mockups.jpg", alt: "Mobile mockups" },
];

const stats = [
  { label: "Founded", value: "2024", sub: "Boutique from day one" },
  { label: "Slots / Year", value: "~12", sub: "Deliberately small" },
  { label: "Rating", value: "5.0", sub: "Client satisfaction" },
  { label: "Avg Engagement", value: "5–9", sub: "Weeks per project" },
];

const marquee = ["RESTAURANTS", "VAPE BRANDS", "WEB DESIGN", "BRAND IDENTITY", "PACKAGING", "MOTION", "CHARACTER DESIGN", "STRATEGY"];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* HERO */}
        <section className="iv-hero">
          <HeroParallax>
            <HeroVideo src="/assets/hero-vex-video.mp4" />
          </HeroParallax>
          <div className="iv-hero-overlay" aria-hidden="true" />
          <div className="iv-hero-content">
            <div className="iv-hero-eyebrow">Premium Design Studio</div>
            <h1>
              Websites that feel <em>inevitable.</em>
            </h1>
            <p>
              Inovision Studios designs sophisticated, mobile-first websites and brand
              systems for ambitious restaurants and premium vape brands.
            </p>
            <Magnetic>
              <Link to="/contact" className="iv-hero-cta">Start a Project</Link>
            </Magnetic>
          </div>
          <div className="iv-hero-scroll" aria-hidden="true">Scroll</div>
        </section>

        <Marquee items={marquee} />

        {/* BRAND WORLDS */}
        <section className="iv-section">
          <div className="iv-container">
            <Reveal className="iv-section-head" style={{ maxWidth: 720 }}>
              <div className="iv-eyebrow">Selected Work</div>
              <h2>Brands we&apos;ve <em>shaped.</em></h2>
              <p style={{ color: "#aaa", marginTop: 14 }}>
                A rotating look at recent restaurant and vape brands — each one built
                custom, from the wordmark to the last pixel.
              </p>
            </Reveal>
            <BrandWorlds items={worlds} />
          </div>
        </section>

        <div className="iv-container"><div className="iv-divider granite" /></div>

        {/* GALLERY */}
        <section className="iv-section" style={{ background: "var(--surface-2)" }}>
          <div className="iv-container">
            <Reveal className="iv-section-head" style={{ maxWidth: 720 }}>
              <div className="iv-eyebrow">Case Studies</div>
              <h2>A closer <em>look.</em></h2>
            </Reveal>
            <Gallery3D items={gallery} />
          </div>
        </section>

        <div className="iv-container"><div className="iv-divider" /></div>

        {/* SERVICES */}
        <section className="iv-section">
          <div className="iv-container">
            <Reveal className="iv-section-head" style={{ maxWidth: 720 }}>
              <div className="iv-eyebrow">Capabilities</div>
              <h2>What we make, <em>end to end.</em></h2>
            </Reveal>
            <div className="iv-services">
              {services.map((s) => (
                <div className="iv-service" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="iv-container"><div className="iv-divider granite" /></div>

        {/* PROCESS */}
        <section className="iv-section" style={{ background: "var(--surface-2)" }}>
          <div className="iv-container">
            <Reveal className="iv-section-head" style={{ maxWidth: 720 }}>
              <div className="iv-eyebrow">Process</div>
              <h2>How the work <em>gets made.</em></h2>
            </Reveal>
            <ProcessTimeline steps={steps} />
          </div>
        </section>

        {/* MOBILE SHOWCASE */}
        <section className="iv-section">
          <div className="iv-container">
            <Reveal className="iv-section-head" style={{ maxWidth: 720 }}>
              <div className="iv-eyebrow">Mobile First</div>
              <h2>Designed for the <em>phone.</em></h2>
              <p style={{ color: "#aaa", marginTop: 14 }}>
                Ninety percent of your audience meets your brand on a phone. That’s where
                we start — and where we obsess.
              </p>
            </Reveal>
          </div>
          <MobileShowcase items={phones} />
        </section>

        <div className="iv-container"><div className="iv-divider" /></div>

        {/* STATS */}
        <section className="iv-section">
          <div className="iv-container">
            <div className="iv-stats">
              {stats.map((s) => (
                <div className="iv-stat" key={s.label}>
                  <div className="iv-stat-label">{s.label}</div>
                  <div className="iv-stat-value">{s.value}</div>
                  <div className="iv-stat-sub">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="iv-section" style={{ textAlign: "center" }}>
          <div className="iv-container-narrow">
            <Reveal>
              <div className="iv-eyebrow" style={{ justifyContent: "center" }}>Begin</div>
              <h2 className="iv-display iv-display-lg" style={{ marginBottom: 18 }}>
                Ready to start the <em>conversation?</em>
              </h2>
              <p style={{ color: "#aaa", marginBottom: 28 }}>
                Tell us about your brand. We reply within one business day — usually faster.
              </p>
              <Magnetic>
                <Link to="/contact" className="iv-hero-cta">Start a Project</Link>
              </Magnetic>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
