import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Nav from "../components/inovision/Nav";
import Footer from "../components/inovision/Footer";
import Breadcrumbs from "../components/inovision/Breadcrumbs";

const API = process.env.REACT_APP_BACKEND_URL;

function formatWhen(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  } catch { return ""; }
}

function PostBody({ post }) {
  const tpl = post.template || "editorial";
  const images = post.images || [];
  const paras = (post.body || "").split(/\n{2,}/).filter(Boolean);

  if (tpl === "gallery") {
    return (
      <div className="iv-tpl-gallery">
        {images.length > 0 && (
          <div className="iv-post-gallery">
            {images.map((src, i) => <img key={i} src={src} alt="" loading="lazy" />)}
          </div>
        )}
        <div className="iv-post-body">{paras.map((p, i) => <p key={i}>{p}</p>)}</div>
      </div>
    );
  }
  if (tpl === "photo-essay") {
    return (
      <div className="iv-tpl-photo-essay">
        <div className="iv-post-body">{paras.slice(0, 1).map((p, i) => <p key={i}>{p}</p>)}</div>
        <div className="iv-post-stack">
          {images.map((src, i) => (
            <div className="iv-post-stack-item" key={i}>
              <img src={src} alt="" loading="lazy" />
              {paras[i + 1] && <p>{paras[i + 1]}</p>}
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (tpl === "minimal") {
    return (
      <div className="iv-tpl-minimal">
        <div className="iv-post-body">{paras.map((p, i) => <p key={i}>{p}</p>)}</div>
      </div>
    );
  }
  // editorial (default)
  return (
    <div className="iv-tpl-editorial">
      {images[0] && (
        <div className="iv-post-hero"><img src={images[0]} alt={post.title} /></div>
      )}
      <div className="iv-post-body">{paras.map((p, i) => <p key={i}>{p}</p>)}</div>
    </div>
  );
}

export default function Post() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [state, setState] = useState("loading");

  useEffect(() => {
    let alive = true;
    setState("loading");
    fetch(`${API}/api/posts/${slug}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => { if (alive) { setPost(d.post); setState("ok"); } })
      .catch(() => { if (alive) setState("notfound"); });
    return () => { alive = false; };
  }, [slug]);

  return (
    <>
      <Nav />
      <main>
        <article className="iv-section iv-post">
          <div className="iv-container-narrow">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Journal", href: "/blog" }, { name: post ? post.title : "Article", href: `/blog/${slug}` }]} />
            {state === "loading" && <div className="iv-empty">Loading…</div>}
            {state === "notfound" && (
              <div className="iv-empty">
                This entry could not be found. <Link to="/blog" style={{ color: "var(--accent)" }}>Back to Journal</Link>
              </div>
            )}
            {state === "ok" && post && (
              <>
                <div className="iv-post-meta">{formatWhen(post.created_at)}</div>
                <h1>{post.title}</h1>
                {post.subtitle && <div className="sub">{post.subtitle}</div>}
                <PostBody post={post} />
              </>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
