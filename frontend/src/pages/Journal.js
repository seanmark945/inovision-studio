import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Nav from "../components/inovision/Nav";
import Footer from "../components/inovision/Footer";
import Breadcrumbs from "../components/inovision/Breadcrumbs";
import Reveal from "../components/inovision/Reveal";

const API = process.env.REACT_APP_BACKEND_URL;

function formatWhen(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  } catch {
    return "";
  }
}

export default function Journal() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    fetch(`${API}/api/posts`)
      .then((r) => r.json())
      .then((d) => { if (alive) { setPosts(d.posts || []); setLoading(false); } })
      .catch(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  return (
    <>
      <Nav />
      <main>
        <section className="iv-section" style={{ paddingTop: 130 }}>
          <div className="iv-container">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Journal", href: "/blog" }]} />
            <Reveal className="iv-section-head" style={{ maxWidth: 720 }}>
              <div className="iv-eyebrow">Journal</div>
              <h2>Notes from the <em>studio.</em></h2>
              <p style={{ color: "#aaa", marginTop: 14 }}>
                Essays on design, craft, and the brands we build — written between projects.
              </p>
            </Reveal>

            {loading ? (
              <div className="iv-empty">Loading…</div>
            ) : posts.length === 0 ? (
              <div className="iv-empty">No entries yet. Check back soon.</div>
            ) : (
              <div className="iv-blog-list" style={{ marginTop: 32 }}>
                {posts.map((p) => (
                  <Link to={`/blog/${p.slug}`} key={p.slug} className="iv-blog-card">
                    <div className={`iv-blog-card-image ${p.images && p.images[0] ? "" : "empty"}`}>
                      {p.images && p.images[0] ? <img src={p.images[0]} alt={p.title} loading="lazy" /> : <span>INOVISION</span>}
                    </div>
                    <div className="iv-blog-card-body">
                      <h3>{p.title}</h3>
                      {p.subtitle && <div className="sub">{p.subtitle}</div>}
                      <div className="when">{formatWhen(p.created_at)}</div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
