import { useEffect, useRef } from "react";
import { easedProgress } from "../../lib/craft-motion";

export default function CountUp({ value, name, seen }) {
  const digits = useRef(null);

  useEffect(() => {
    const node = digits.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (seen.current.has(name) || reduced.matches) return;
      seen.current.add(name);
      const started = performance.now();

      function update(now) {
        const progress = Math.min(1, (now - started) / 600);
        if (progress >= 1 || reduced.matches) {
          node.textContent = String(value);
          return;
        }
        node.textContent = String(Math.floor(value * easedProgress(progress)));
        frame = requestAnimationFrame(update);
      }
      frame = requestAnimationFrame(update);
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = String(value);
    };
  }, [value, name, seen]);

  return (
    <span className="craft-count">
      <span className="sr-only">{value}</span>
      <span className="craft-count-size" aria-hidden="true">{value}</span>
      <span className="craft-count-value" ref={digits} aria-hidden="true">{value}</span>
    </span>
  );
}
