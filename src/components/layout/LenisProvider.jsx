import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function LenisProvider({ children }) {
  useEffect(() => {
    const desktop = window.matchMedia("(pointer: fine) and (min-width: 769px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis;

    function configure() {
      lenis?.destroy();
      lenis =
        desktop.matches && !reduced.matches
          ? new Lenis({ autoRaf: true, lerp: 0.095, syncTouch: false })
          : undefined;
    }

    function followAnchor(event) {
      if (
        !lenis ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      )
        return;
      const anchor = event.target.closest?.('a[href^="#"]');
      if (!anchor || anchor.target || anchor.hasAttribute("download")) return;
      const hash = anchor.getAttribute("href");
      const target = hash && document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (location.hash !== hash) history.pushState(null, "", hash);
      // Browser history restoration and keyboard focus can scroll outside Lenis.
      lenis.resize();
      lenis.scrollTo(hash === "#top" ? 0 : target);
    }

    configure();
    // The browser can look for the fragment before React mounts its target.
    const initialHash = window.location.hash;
    const initialTarget = document.getElementById(initialHash.slice(1));
    const initialScroll = initialTarget && requestAnimationFrame(() => {
      if (window.location.hash !== initialHash) return;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(initialHash === "#top" ? 0 : initialTarget, { immediate: true });
      } else {
        initialTarget.scrollIntoView({ behavior: "instant" });
      }
    });
    desktop.addEventListener("change", configure);
    reduced.addEventListener("change", configure);
    document.addEventListener("click", followAnchor);
    return () => {
      if (initialScroll) cancelAnimationFrame(initialScroll);
      lenis?.destroy();
      desktop.removeEventListener("change", configure);
      reduced.removeEventListener("change", configure);
      document.removeEventListener("click", followAnchor);
    };
  }, []);

  return children;
}
