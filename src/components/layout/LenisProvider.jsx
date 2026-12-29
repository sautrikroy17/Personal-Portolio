import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function LenisProvider({ children }) {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (min-width: 769px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis;
    function configure() {
      lenis?.destroy();
      lenis = undefined;
      if (fine.matches && !reduced.matches)
        lenis = new Lenis({
          autoRaf: true,
          anchors: { offset: -88 },
          lerp: 0.105,
          syncTouch: false,
        });
    }
    configure();
    fine.addEventListener("change", configure);
    reduced.addEventListener("change", configure);
    return () => {
      lenis?.destroy();
      fine.removeEventListener("change", configure);
      reduced.removeEventListener("change", configure);
    };
  }, []);
  return children;
}
