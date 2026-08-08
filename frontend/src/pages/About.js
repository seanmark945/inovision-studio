import { Link } from "react-router-dom";
import Nav from "../components/inovision/Nav";
import Footer from "../components/inovision/Footer";
import Breadcrumbs from "../components/inovision/Breadcrumbs";
import Tilt3D from "../components/inovision/Tilt3D";
import Reveal from "../components/inovision/Reveal";
import Magnetic from "../components/inovision/Magnetic";

const principles = [
  { n: "01", title: "Inevitable, not loud", body: "The best design feels like it was always there. We aim for inevitability over cleverness — sites that read effortlessly the first time and still hold up the hundredth." },
  { n: "02", title: "Mobile is the canvas", body: "We start at 360 px and refine outward. Phone-first isn’t a constraint — it’s where 90% of restaurant and vape audiences live, and it forces us to cut everything that isn’t earning its place." },
  { n: "03", title: "Editorial typography", body: "Type does most of the work in luxury design. We pair display serifs with refined sans, sweat the letter-spacing, balance every line, and let the headline breathe." },
  { n: "04", title: "Craft over template", body: "We don’t ship templated work. Every project gets a custom layout, a custom palette, custom motion, and a custom component library. The investment shows." },
  { n: "05", title: "Conversion is craft", body: "Beautiful that doesn’t book reservations is decoration. We measure success in reservations, sign-ups, and product purchases — and design backwards from those." },
  { n: "06", title: "Stay in the work", body: "Small team, limited slots, deep focus. We work with a handful of clients each year so every project gets the founder’s full attention from kickoff through launch." },
];

const capabilities = [
  { label: "Web", title: "Web Design", body: "Editorial layouts, reservation systems, age-gated commerce, and refined interactions that match the brand’s room." },
  { label: "Brand", title: "Brand Identity", body: "Wordmarks, palette systems, typographic voice, and the rules that hold every touchpoint together over time." },
  { label: "Print", title: "Print & Packaging", body: "Menus, packaging, lookbooks, and signage. The same editorial sensibility, on physical objects." },
  { label: "Mobile", title: "Mobile Experiences", body: "Phone-first design and build. We test on real devices before we ship, not in a browser inspector." },
  { label: "Character", title: "Character Design", body: "Original mascots and brand characters that become the soul of a brand. Pixar-quality craft, original IP." },
  { label: "Strategy", title: "Brand Strategy", body: "Positioning, voice, audience, and the underlying story. We dig into the brief before we open a design file." },
];

export default function About() {
  return (
    <>
      <Nav />
      <main>
        <section className="iv-section" style={{ paddingTop: 130 }}>
          <div className="iv-container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]} />
            <Reveal className="iv-section-head" style={{ maxWidth: 780 }}>
              <div className="iv-eyebrow">The Studio</div>
              <h2>A small studio. <em>Big standards.</em></h2>
              <p style={{ color: "#bcbcbc", marginTop: 16, fontSize: 17, lineHeight: 1.65 }}>
                Inovision Studios is a boutique design practice based in the American
                Midwest. We build sophisticated, mobile-first websites and brand systems
                for restaurants, premium vape brands, and the kind of lifestyle clients
                who care about how their work looks when no one&apos;s looking.
              </p>
            </Reveal>

            <div className="iv-studio-hero" style={{ marginTop: 64 }}>
              <Reveal>
                <Tilt3D intensity={5} className="iv-studio-hero-image">
                  <img src="/assets/bartlomiejkrawiecki.jpg" alt="Bartlomiej Krawiecki, Founder & Creative Director of Inovision Studios" />
                </Tilt3D>
              </Reveal>
              <Reveal>
                <div className="iv-eyebrow">Founder</div>
                <h3 style={{ fontFamily: "var(--font-display), serif", fontSize: "2.1rem", fontWeight: 400, marginBottom: 10, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
                  Bartlomiej Krawiecki
                </h3>
                <p style={{ color: "var(--accent)", marginBottom: 24, fontSize: 12, letterSpacing: 1.8, textTransform: "uppercase" }}>
                  Founder &amp; Creative Director
                </p>
                <p style={{ marginBottom: 16, color: "#cfcfcf" }}>
                  I founded Inovision Studios on the belief that the best digital
                  experiences feel inevitable — where brand, craft, and technology meet at
                  the highest level. Most of the web feels assembled. We try to make work
                  that feels designed.
                </p>
                <p style={{ marginBottom: 16, color: "#cfcfcf" }}>
                  My background is half graphic design, half digital product. I&apos;ve
                  spent years at the intersection of typography, motion, and modern web
                  architecture — and I bring all of it into every project, whether it&apos;s
                  a single-page restaurant launch or a full brand identity system.
                </p>
                <p style={{ color: "#cfcfcf" }}>
                  We work with a deliberately small number of clients each year so every
                  project receives obsessive attention and care. If you&apos;re here, we
                  probably already share an aesthetic.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <div className="iv-container"><div className="iv-divider" /></div>

        <section className="iv-section" style={{ background: "var(--surface-2)" }}>
          <div className="iv-container">
            <Reveal className="iv-section-head" style={{ maxWidth: 720, marginBottom: 18 }}>
              <div className="iv-eyebrow">Manifesto</div>
              <h2>What we <em>believe.</em></h2>
              <p style={{ color: "#aaa", marginTop: 14 }}>
                Six convictions that shape every project we take on. We won&apos;t budge on
                these — and that&apos;s exactly what makes the work feel coherent.
              </p>
            </Reveal>
            <Reveal>
              <blockquote className="iv-pullquote" style={{ margin: "40px 0 56px", maxWidth: 820 }}>
                &ldquo;We&apos;d rather ship one extraordinary website than ten competent
                ones. Most studios optimize for volume. <em>We optimize for the room it
                walks into.</em>&rdquo;
                <span className="iv-pullquote-attr">Bartlomiej Krawiecki · Founder</span>
              </blockquote>
            </Reveal>
            <div className="iv-principles">
              {principles.map((p) => (
                <Reveal key={p.n} className="iv-principle">
                  <span className="num">{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <div className="iv-container"><div className="iv-divider" /></div>

        <section className="iv-section">
          <div className="iv-container">
            <Reveal className="iv-section-head" style={{ maxWidth: 720, marginBottom: 36 }}>
              <div className="iv-eyebrow">Capabilities</div>
              <h2>What we make, <em>end to end.</em></h2>
              <p style={{ color: "#aaa", marginTop: 14 }}>
                We move fluidly between web, brand, packaging, and motion. Most engagements
                touch more than one.
              </p>
            </Reveal>
            <div className="iv-capabilities">
              {capabilities.map((c) => (
                <Reveal key={c.title} className="iv-cap">
                  <div className="iv-cap-label">{c.label}</div>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <div className="iv-container"><div className="iv-divider" /></div>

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
