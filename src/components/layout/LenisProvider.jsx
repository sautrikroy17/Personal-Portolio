import { useEffect } from "react";

export default function LenisProvider({ children }) {
  useEffect(() => {
    // A fragment may be resolved before React mounts the page.
    const hash = window.location.hash;
    const target = document.getElementById(hash.slice(1).split("/")[0]);
    if (!target) return;
    const frame = requestAnimationFrame(() => {
      if (window.location.hash === hash) {
        target.scrollIntoView({ behavior: "instant" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return children;
}
