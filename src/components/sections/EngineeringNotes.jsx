import { ArrowDown, ArrowUpRight } from "lucide-react";
import { mergedCounts, openSourceProjects } from "../../lib/proof-work";

const notes = [
  {
    title: "Attributing shell-only exits on E2B and Modal",
    summary: "0/12 → 12/12 matching exit cases",
    paragraphs: [
      ["The failure", "A direct false command exited with status 1, but the call's recorded exit list was empty. A shell builtin can finish without spawning a second process, leaving the initial shell without a tagged guest exec event."],
      ["The fix", "Re-execute the command shell in place while forwarding argv unchanged. That gives the collector an event to associate with its final exit. Preserve the session-only path and distinguish wrapper exits from masked child exits."],
      ["The evidence", "The same live A/B checks across E2B, Modal and two working directories improved direct-call matching from 0/12 to 12/12. All 24 wrapper statuses stayed the same. A masked child exit remains observable, and a separate call keeps its own attribution."],
    ],
    links: [["Shell attribution PR #991", "https://github.com/RayTrace-Inc/RayTrace/pull/991"], ["Exit verdicts PR #994", "https://github.com/RayTrace-Inc/RayTrace/pull/994"]],
  },
  {
    title: "When nohup confused service recovery evaluation",
    summary: "Same recorded trace · not_recovered → recovered",
    paragraphs: [
      ["The failure", "In a disposable local gVisor sandbox, a process exited with code 7 and a distinct nohup-wrapped Python invocation started 3 ms later. Both events were present in the recorded watch, yet the evaluator reported not_recovered."],
      ["The fix", "Normalize supported nohup invocations when matching a replacement service. Require a unique, independently identified replacement inside the watch window. Ambiguous or weak candidates still abstain; endpoint health is separate."],
      ["The evidence", "Replay the same unmodified capture against the baseline and the fix. Both preserved the claim-time verdict and original exit reason; only the recovery judgment changed. The PR reports 110/110 tests on each of two Node.js versions and 72 saved timeline replays."],
    ],
    links: [["Recovery PR #15", "https://github.com/RayTrace-Inc/raytrace-evals/pull/15"], ["Lifecycle evaluation PR #14", "https://github.com/RayTrace-Inc/raytrace-evals/pull/14"]],
  },
  {
    get title() { return `${mergedCounts.cncf} merged contributions across ${openSourceProjects.length} projects`; },
    summary: openSourceProjects.map(project => project.name).join(" · "),
    paragraphs: [
      ["Prometheus and Jaeger", "Guard Backspace in an empty state selector and test the interaction. In Jaeger UI, move timeline, logs and diff test fixtures from legacy generators to deterministic OpenTelemetry Protocol fixtures while preserving existing cases."],
      ["OpenTelemetry and Grafana", "Expose a custom trace/span ID generator in the Node SDK. When a Grafana panel changes plugins, clone the field configuration and invalidate stale cached data so the migrated settings reach the panel and visualization."],
      ["Headlamp", "Add coverage for Kubernetes resource details and charts, and expose the scale client when a versioned API supports it."],
      ["The evidence", "Four Prometheus tests, Jaeger suites of 83, 14 and 11 tests, 276 OpenTelemetry SDK tests and 75 Grafana panel tests passed in the respective PR verifications. Grafana Scenes released the panel fix in v9.5.0."],
    ],
    links: openSourceProjects.flatMap(project => project.records.flatMap(record =>
      record.links.filter(([label]) => label.startsWith("#")).map(([label, href]) => [project.name + " " + label, href])
    )),
  },
];

export default function EngineeringNotes() {
  return (
    <section id="engineering-notes" className="engineering-notes">
      <header data-reveal><p className="section-eyebrow">Engineering notes</p><h2>How the fixes worked</h2><p>Three short write-ups grounded in merged code and test evidence.</p></header>
      <div className="notes-list">
        {notes.map(note => (
          <details key={note.title} className="engineering-note" data-reveal>
            <summary><span><strong>{note.title}</strong><small>{note.summary}</small></span><ArrowDown size={19} aria-hidden="true" /></summary>
            <div className="note-body">
              {note.paragraphs.map(([label, text]) => <div key={label}><h3>{label}</h3><p>{text}</p></div>)}
              <div className="note-links">{note.links.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={13} /></a>)}</div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
