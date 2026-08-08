import Nav from "../components/inovision/Nav";
import Footer from "../components/inovision/Footer";
import Breadcrumbs from "../components/inovision/Breadcrumbs";
import Faq from "../components/inovision/Faq";
import Reveal from "../components/inovision/Reveal";
import { Link } from "react-router-dom";
import Magnetic from "../components/inovision/Magnetic";

const faqs = [
  { q: "What kinds of clients do you work with?", a: "We specialize in restaurants and premium vape / cannabis brands, plus the occasional lifestyle brand that shares our aesthetic. If design is part of how you make money, we’ll get along." },
  { q: "How much does a website cost?", a: "Full custom engagements typically start in the low five figures. We also offer a $500 launch package for qualifying restaurants and vape shops — a professional starter site delivered in 2–3 weeks." },
  { q: "How long does a project take?", a: "Most engagements run 5–9 weeks from kickoff to launch, depending on scope. The $500 launch package ships in 2–3 weeks." },
  { q: "Do you design brand identities too?", a: "Yes. Wordmarks, palette systems, packaging, menus, and print collateral. Many clients come for a website and leave with a full brand system." },
  { q: "Do you build the site or just design it?", a: "Both. We design and build — pixel-obsessive front-end engineering, mobile-first, tested on real devices before we ship." },
  { q: "How many clients do you take?", a: "Deliberately few — around twelve a year — so every project gets the founder’s full attention." },
  { q: "Where are you based?", a: "The American Midwest. Most engagements run fully remote, with the occasional travel for flagship projects." },
  { q: "How do we start?", a: "Send a note from the contact page — even a rough one. We reply within one business day, usually faster." },
];

export default function FAQ() {
  return (
    <>
      <Nav />
      <main>
        <section className="iv-section" style={{ paddingTop: 130 }}>
          <div className="iv-container-narrow">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "FAQ", href: "/faq" }]} />
            <Reveal className="iv-section-head">
              <div className="iv-eyebrow">Questions</div>
              <h2>Everything you might <em>ask.</em></h2>
              <p style={{ color: "#aaa", marginTop: 14 }}>
                Straight answers on scope, pricing, timelines, and process. Still curious?
                Reach out — we reply fast.
              </p>
            </Reveal>
            <div style={{ marginTop: 32 }}>
              <Faq items={faqs} />
            </div>
          </div>
        </section>

        <section className="iv-section" style={{ textAlign: "center", paddingTop: 0 }}>
          <div className="iv-container-narrow">
            <Reveal>
              <h2 className="iv-display iv-display-md" style={{ marginBottom: 18 }}>
                Didn&apos;t find your <em>answer?</em>
              </h2>
              <Magnetic>
                <Link to="/contact" className="iv-hero-cta">Ask Us Directly</Link>
              </Magnetic>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
