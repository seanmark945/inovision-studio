import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function SmileyAdmin() {
  const navigate = useNavigate();
  const [exploding, setExploding] = useState(false);

  function handleClick(e) {
    e.preventDefault();
    if (exploding) return;
    setExploding(true);
    setTimeout(() => navigate("/admin/login"), 620);
  }

  return (
    <a
      href="/admin/login"
      onClick={handleClick}
      aria-label="Studio admin"
      title="hello"
      className={`iv-smiley ${exploding ? "boom" : ""}`}
    >
      <span className="iv-smiley-face" aria-hidden="true">:)</span>
      {exploding && (
        <>
          <span className="iv-smiley-particle p1" aria-hidden="true" />
          <span className="iv-smiley-particle p2" aria-hidden="true" />
          <span className="iv-smiley-particle p3" aria-hidden="true" />
          <span className="iv-smiley-particle p4" aria-hidden="true" />
          <span className="iv-smiley-particle p5" aria-hidden="true" />
          <span className="iv-smiley-particle p6" aria-hidden="true" />
          <span className="iv-smiley-particle p7" aria-hidden="true" />
          <span className="iv-smiley-particle p8" aria-hidden="true" />
          <span className="iv-smiley-flash" aria-hidden="true" />
        </>
      )}
    </a>
  );
}
