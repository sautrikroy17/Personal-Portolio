import { contactEmail, mergedCounts, openSourceProjects } from "./proof-work";

export async function copyEmailAddress(email = contactEmail) {
  let copied = false;
  try {
    await navigator.clipboard.writeText(email);
    copied = true;
  } catch {
    // Clipboard access can be disabled by the browser.
  }
  const message = copied ? "Copied " + email : "Copy this address: " + email;
  window.dispatchEvent(new CustomEvent("portfolio-toast", { detail: { message, copied } }));
  return message;
}

export function openResume() {
  window.dispatchEvent(new Event("open-resume-preview"));
}

export function navigateTabs(event) {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  const buttons = [...event.currentTarget.querySelectorAll("button[aria-pressed]")];
  const focused = buttons.indexOf(document.activeElement);
  if (focused < 0 || buttons.length === 0) return;
  event.preventDefault();
  event.stopPropagation();
  const index = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 :
    (focused + (event.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length;
  buttons[index].focus();
  buttons[index].click();
}

export async function copyRecruiterSummary() {
  const summary = [
    "Sautrik Roy — SWE Intern @ RayTrace Inc.",
    `${mergedCounts.raytrace + mergedCounts.evals} merged RayTrace PRs · ${mergedCounts.cncf} merged CNCF & Grafana PRs across ${openSourceProjects.length} repos · SIH 2026 Top 100`,
    "https://sautrikroy.me · https://github.com/sautrikroy17 · https://sautrikroy.me/resume.pdf",
  ].join("\n");
  try {
    await navigator.clipboard.writeText(summary);
    return "Copied";
  } catch {
    return "Clipboard unavailable";
  }
}
