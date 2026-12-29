export function spotlightMove(event) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  const x = event.clientX - bounds.left;
  const y = event.clientY - bounds.top;
  card.style.setProperty("--spot-x", `${x}px`);
  card.style.setProperty("--spot-y", `${y}px`);
  if (card.hasAttribute("data-pointer-tilt")) {
    const tiltX = Math.min(1, Math.max(-1, 1 - (2 * y) / bounds.height));
    const tiltY = Math.min(1, Math.max(-1, (2 * x) / bounds.width - 1));
    card.style.setProperty("--tilt-x", `${tiltX * 7}deg`);
    card.style.setProperty("--tilt-y", `${tiltY * 7}deg`);
    card.style.setProperty("--tilt-depth", `${Math.hypot(tiltX, tiltY) * 5}deg`);
    card.style.setProperty("--tilt-axis", `${tiltX} ${tiltY} 0`);
  }
  card.dataset.spotOn = "true";
}

export function clearSpotlight(event) {
  delete event.currentTarget.dataset.spotOn;
}
