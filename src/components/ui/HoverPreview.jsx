import { useEffect, useRef, useState } from "react";

export default function HoverPreview({ clip, still, version }) {
  const slot = useRef(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const video = import.meta.env.VITE_PREVIEW_FILES?.split(",").includes(clip);

  useEffect(() => {
    const card = slot.current.closest("[data-project-preview]");
    const enabled = matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const enter = () => { if (enabled.matches) setActive(true); };
    const leave = () => { setActive(false); setReady(false); };
    card.addEventListener("pointerenter", enter, { passive: true });
    card.addEventListener("pointerleave", leave, { passive: true });
    enabled.addEventListener("change", leave);
    return () => {
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", leave);
      enabled.removeEventListener("change", leave);
    };
  }, []);

  return (
    <span ref={slot} className="hover-preview" data-ready={ready} aria-hidden="true">
      {active && (video ? (
        <video src={`/previews/${clip}${version ? `?v=${version}` : ""}`} autoPlay muted playsInline loop preload="none" onPlaying={() => setReady(true)} />
      ) : still ? (
        <img src={still} alt="" onLoad={() => setReady(true)} />
      ) : null)}
    </span>
  );
}
