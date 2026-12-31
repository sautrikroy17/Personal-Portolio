import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollProgressRing() {
  const hairline = useRef(null);
  const ring = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = matchMedia("(min-width: 768px) and (pointer: fine)");
    const root = document.documentElement;
    const bar = hairline.current;
    const circle = ring.current;
    const control = button.current;
    const scenes = [...document.querySelectorAll("[data-parallax]")].map(image => ({
      image,
      section: image.closest("section"),
    }));
    let frame = 0;

    function render() {
      frame = 0;
      const height = innerHeight;
      const progress = Math.min(1, Math.max(0, scrollY / Math.max(1, root.scrollHeight - height)));
      control.dataset.visible = String(progress > 0.05);
      if (reduced.matches) {
        bar.style.removeProperty("transform");
        circle.style.removeProperty("clip-path");
        for (const { image } of scenes) image.style.removeProperty("--parallax-y");
        return;
      }
      bar.style.transform = `scaleX(${progress})`;
      if (desktop.matches) {
        const points = ["50% 50%", "50% 0%"];
        const turns = progress * 2 * Math.PI;
        const segments = Math.max(1, Math.ceil(progress * 16));
        for (let step = 1; step <= segments; step++) {
          const angle = turns * step / segments;
          points.push(`${50 + 75 * Math.sin(angle)}% ${50 - 75 * Math.cos(angle)}%`);
        }
        circle.style.clipPath = `polygon(${points.join(",")})`;
      }
      for (const { image, section } of scenes) {
        if (!desktop.matches) {
          image.style.removeProperty("--parallax-y");
          continue;
        }
        const rect = section.getBoundingClientRect();
        if (rect.bottom <= 0 || rect.top >= height) continue;
        const travel = (height - rect.top) / (height + rect.height);
        image.style.setProperty("--parallax-y", `${Math.round((travel * 2 - 1) * 12)}px`);
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }

    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reduced.addEventListener("change", schedule);
    desktop.addEventListener("change", schedule);
    schedule();

    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      desktop.removeEventListener("change", schedule);
      bar.style.removeProperty("transform");
      circle.style.removeProperty("clip-path");
      for (const { image } of scenes) image.style.removeProperty("--parallax-y");
    };
  }, []);

  return (
    <>
      <div ref={hairline} className="scroll-hairline" aria-hidden="true" />
      <button
        ref={button}
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
        className="portfolio-scroll-ring fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-zinc-900/80 border border-white/10 text-white shadow-xl hover:bg-zinc-800 group focus-visible:ring-2 focus-visible:ring-cyan-500"
        aria-label="Scroll to top"
      >
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="28" cy="28" r="24" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="2" fill="none" />
          <circle ref={ring} className="scroll-ring-fill" cx="28" cy="28" r="24" stroke="#67e8f9" strokeWidth="2" fill="none" />
        </svg>
        <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" aria-hidden="true" />
      </button>
    </>
  );
}
