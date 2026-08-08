import ScrollProgress from "./ScrollProgress";
import CursorAccent from "./CursorAccent";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <ScrollProgress />
      <CursorAccent />
      <div className="iv-grain" aria-hidden="true" />
      {children}
    </>
  );
}
