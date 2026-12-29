import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "../../hooks/useMediaQuery";

const pointerQuery = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const lightSpring = { stiffness: 250, damping: 33, restDelta: 0.5 };
const accents = {
  top: "88 150 255",
  about: "74 201 231",
  projects: "152 120 253",
  skills: "83 196 255",
  experience: "99 146 255",
  contact: "82 221 209",
};

export default function PointerLight() {
  const enabled = useMediaQuery(pointerQuery);
  const light = useRef(null);
  const x = useSpring(-400, lightSpring);
  const y = useSpring(-400, lightSpring);
  const opacity = useMotionValue(0);

  useEffect(() => {
    if (!enabled) return;
    const element = light.current;
    let visible = false;
    let sectionId;

    function follow(event) {
      if (event.pointerType !== "mouse") return;
      const section = event.target.closest?.("main > section");
      if (!section) {
        hide();
        return;
      }
      if (sectionId !== section.id) {
        sectionId = section.id;
        element.style.setProperty("--pointer-color", accents[sectionId] ?? accents.top);
      }
      if (!visible) {
        x.jump(event.clientX);
        y.jump(event.clientY);
        opacity.set(1);
        visible = true;
      } else {
        x.set(event.clientX);
        y.set(event.clientY);
      }
    }

    function hide() {
      opacity.set(0);
      visible = false;
    }

    function leave(event) {
      if (!event.relatedTarget) hide();
    }

    window.addEventListener("pointermove", follow, { passive: true });
    document.addEventListener("pointerout", leave);
    window.addEventListener("blur", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", follow);
      document.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", hide);
    };
  }, [enabled, opacity, x, y]);

  if (!enabled) return null;
  return (
    <motion.div className="pointer-light" ref={light} style={{ x, y, opacity }} aria-hidden="true">
      <div />
    </motion.div>
  );
}
