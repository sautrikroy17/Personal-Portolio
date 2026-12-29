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
    card.style.setProperty("--tilt-x", `${(0.5 - y / bounds.height) * 14}deg`);
    card.style.setProperty("--tilt-y", `${(x / bounds.width - 0.5) * 14}deg`);
  }
  card.dataset.spotOn = "true";
}

export function clearSpotlight(event) {
  delete event.currentTarget.dataset.spotOn;
}
