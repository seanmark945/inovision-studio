import Nav from "../components/inovision/Nav";
import Footer from "../components/inovision/Footer";
import Breadcrumbs from "../components/inovision/Breadcrumbs";
import Reveal from "../components/inovision/Reveal";
import ContactForm from "../components/inovision/ContactForm";

export default function Contact() {
  return (
    <>
      <Nav />
      <main>
        <section className="iv-section" style={{ paddingTop: 130 }}>
          <div className="iv-container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} />
            <div className="iv-two-col" style={{ alignItems: "start", gap: 56 }}>
              <Reveal>
                <div className="iv-eyebrow">Say Hello</div>
                <h2 className="iv-display iv-display-lg" style={{ marginBottom: 18 }}>
                  Let&apos;s make something <em>inevitable.</em>
                </h2>
                <p style={{ color: "#cfcfcf", marginBottom: 22, maxWidth: 440 }}>
                  Tell us about your brand, your audience, and what you need. Even a rough
                  note is enough to start. We reply personally within one business day —
                  usually within a few hours.
                </p>
                <div style={{ marginTop: 28, paddingTop: 22, borderTop: "1px solid var(--border)" }}>
                  <div className="iv-eyebrow">Email</div>
                  <a href="mailto:hello@inovision.vision" style={{ color: "var(--accent)", fontSize: 16 }}>
                    hello@inovision.vision
                  </a>
                  <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 14 }}>Midwest, USA · Working nationwide</p>
                </div>
              </Reveal>
              <Reveal>
                <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: 32 }}>
                  <ContactForm />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
