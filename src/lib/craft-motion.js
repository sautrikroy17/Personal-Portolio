// @ts-check
export const craftEase = [.22, 1, .36, 1];

// Solve the Bézier's x coordinate so time matches the CSS easing.
/** @param {number} progress */
export function easedProgress(progress) {
  /** @param {number} t @param {number} a @param {number} b */
  const bezier = (t, a, b) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3;
  let start = 0;
  let end = 1;
  for (let i = 0; i < 12; i++) {
    const mid = (start + end) / 2;
    if (bezier(mid, craftEase[0], craftEase[2]) < progress) start = mid;
    else end = mid;
  }
  return bezier((start + end) / 2, craftEase[1], craftEase[3]);
}

export function trackHairlines() {
  const enabled = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  /** @type {HTMLElement | null} */
  let glow = null;
  /** @type {HTMLElement | null} */
  let card = null;
  /** @type {{ clientX: number, clientY: number }} */
  let point = { clientX: 0, clientY: 0 };
  let frame = 0;

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (card) delete card.dataset.glowing;
    card = null;
    glow = null;
  }

  function render() {
    frame = 0;
    if (!card || !glow) return;
    const rect = card.getBoundingClientRect();
    glow.style.setProperty("--mx", `${point.clientX - rect.left}px`);
    glow.style.setProperty("--my", `${point.clientY - rect.top}px`);
  }

  /** @param {PointerEvent} event */
  function move(event) {
    if (!enabled.matches || event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
    const next = event.target.closest("[data-hairline]");
    if (!(next instanceof HTMLElement)) {
      reset();
      return;
    }
    if (next !== card) {
      reset();
      card = next;
      glow = card.querySelector(".craft-glow");
      card.dataset.glowing = "true";
    }
    if (!card) return;
    point = event;
    if (!frame) frame = requestAnimationFrame(render);
  }

  document.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", reset, { passive: true });
  window.addEventListener("blur", reset);
  enabled.addEventListener("change", reset);
  return () => {
    reset();
    document.removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", reset);
    window.removeEventListener("blur", reset);
    enabled.removeEventListener("change", reset);
  };
}
