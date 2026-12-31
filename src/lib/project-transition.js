// @ts-check
import { craftEase } from "./craft-motion";

/** @param {DOMRect} from @param {DOMRect} to */
function between(from, to) {
  return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
}

/** @param {HTMLElement | null} card @param {HTMLDialogElement} dialog @param {boolean} open @param {() => void} commit */
export async function morphProject(card, dialog, open, commit) {
  if (!card || !matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches) {
    commit();
    return;
  }

  const root = document.documentElement;
  dialog.dataset.projectMorph = "true";
  try {
    if (document.startViewTransition) {
      root.dataset.projectTransition = "true";
      const before = open ? card : dialog;
      const after = open ? dialog : card;
      const origin = before.getBoundingClientRect();
      before.classList.add("project-shared-element");
      const transition = document.startViewTransition(() => {
        before.classList.remove("project-shared-element");
        commit();
        const destination = after.getBoundingClientRect();
        root.style.setProperty("--morph-left", `${destination.left}px`);
        root.style.setProperty("--morph-top", `${destination.top}px`);
        root.style.setProperty("--morph-from", between(origin, destination));
        after.classList.add("project-shared-element");
      });
      try {
        await transition.finished;
      } finally {
        before.classList.remove("project-shared-element");
        after.classList.remove("project-shared-element");
        delete root.dataset.projectTransition;
        for (const key of ["--morph-left", "--morph-top", "--morph-from"]) root.style.removeProperty(key);
      }
      return;
    }

    if (open) commit();
    const origin = card.getBoundingClientRect();
    const destination = dialog.getBoundingClientRect();
    const transformed = { transform: between(origin, destination), opacity: .45 };
    const natural = { transform: "none", opacity: 1 };
    await dialog.animate(open ? [transformed, natural] : [natural, transformed], {
      duration: 320,
      easing: `cubic-bezier(${craftEase.join(",")})`,
    }).finished;
    if (!open) commit();
  } finally {
    delete dialog.dataset.projectMorph;
  }
}
