import Nav from "../components/inovision/Nav";
import Footer from "../components/inovision/Footer";
import Breadcrumbs from "../components/inovision/Breadcrumbs";
import Reveal from "../components/inovision/Reveal";

export default function Privacy() {
  return (
    <>
      <Nav />
      <main>
        <section className="iv-section" style={{ paddingTop: 130 }}>
          <div className="iv-container-narrow">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Privacy", href: "/privacy" }]} />
            <Reveal className="iv-section-head">
              <div className="iv-eyebrow">Legal</div>
              <h2>Privacy <em>Policy.</em></h2>
            </Reveal>
            <div style={{ color: "#cfcfcf", display: "grid", gap: 20, lineHeight: 1.75 }}>
              <p>Inovision Studios respects your privacy. This policy explains what we collect and how we use it.</p>
              <div>
                <h3 style={{ fontFamily: "var(--font-display), serif", fontSize: "1.5rem", fontWeight: 400, marginBottom: 8, color: "#f5f3ee" }}>What we collect</h3>
                <p>When you submit the contact form, we collect the name, email, subject, and message you provide. That&apos;s it — no tracking pixels selling your data, no third-party ad networks.</p>
              </div>
              <div>
                <h3 style={{ fontFamily: "var(--font-display), serif", fontSize: "1.5rem", fontWeight: 400, marginBottom: 8, color: "#f5f3ee" }}>How we use it</h3>
                <p>We use your information solely to respond to your inquiry and, if we work together, to deliver your project. We never sell or rent your data.</p>
              </div>
              <div>
                <h3 style={{ fontFamily: "var(--font-display), serif", fontSize: "1.5rem", fontWeight: 400, marginBottom: 8, color: "#f5f3ee" }}>Data retention</h3>
                <p>We keep inquiries for as long as needed to serve you well. You can request deletion at any time by emailing hello@inovision.vision.</p>
              </div>
              <div>
                <h3 style={{ fontFamily: "var(--font-display), serif", fontSize: "1.5rem", fontWeight: 400, marginBottom: 8, color: "#f5f3ee" }}>Contact</h3>
                <p>Questions about this policy? Email hello@inovision.vision.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
