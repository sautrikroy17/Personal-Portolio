import { useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { navigateTabs } from "../../lib/portfolio-actions";
import "./portfolio-utilities.css";

const comparisons = {
  raytrace: {
    heading: "Shell exit attribution",
    unit: "Matching direct-call exit cases",
    states: [
      { value: "0/12", ratio: 0, detail: "rt.exec('false') returned exit 1; exits_for_call('probe') returned [].", explanation: "The shell could exit without a tagged guest exec event." },
      { value: "12/12", ratio: 1, detail: "rt.exec('false') returned exit 1; exits_for_call('probe') returned [1].", explanation: "The same live validation across E2B and Modal now attributes shell-only exits." },
    ],
    source: "https://github.com/RayTrace-Inc/RayTrace/pull/991",
    label: "Live A/B validation · PR #991",
  },
  quizzify: {
    heading: "Browser document compatibility",
    unit: "PDF extraction in Safari",
    states: [
      { value: "Extraction error", detail: "Safari could throw an undefined-function error during PDF extraction.", explanation: "The document workflow encountered a ReadableStream compatibility issue." },
      { value: "Compatibility path", detail: "Install the async-iterator polyfill before importing PDF.js.", explanation: "The browser extracts readable PDF text using the compatible worker configuration. This comparison is grounded in the code change." },
    ],
    source: "https://github.com/sautrikroy17/Quizzify/commit/dc713f9503c1a99f28818d305a160c4376a4592b",
    label: "Safari compatibility fix · source diff",
  },
  sentinel: {
    heading: "Offline queue acknowledgement",
    unit: "Partial batch failure",
    states: [
      { value: "Whole batch cleared", detail: "A successful batch response could remove every submitted mutation.", explanation: "A failed item could be dropped even when the request itself succeeded." },
      { value: "Failed write retained", detail: "Acknowledge only entries reported as synced.", explanation: "IndexedDB integration tests verify that failed entries remain queued and that account changes do not replay other owners' writes." },
    ],
    source: "https://github.com/sautrikroy17/Sentinel_SIH/blob/894ad5b53466288c3b791e297c436ec86f998553/client/tests/offline.integration.test.js#L32-L54",
    label: "Offline queue integration tests",
  },
  legacy: {
    heading: "Read-only query enforcement",
    unit: "Database write requests",
    states: [
      { value: "Missing policy guard", detail: "The MySQL route executed submitted SQL directly after stripping comments.", explanation: "The MongoDB aggregation route also passed the supplied pipeline to the driver." },
      { value: "Writes rejected", detail: "Validate SQL and MongoDB operations before they reach the drivers.", explanation: "Integration tests verify reads and rejected writes across SQLite, MySQL and MongoDB." },
    ],
    source: "https://github.com/sautrikroy17/LegacyLens-2.O/blob/391dadc67484407d7127e1b81d8fb75e0e4f93de/tests/routes.test.ts#L14-L54",
    label: "Read-only database integration tests",
  },
  loop: {
    heading: "Playback races & PWA icon assets",
    unit: "Combined size of three PWA icons",
    states: [
      { value: "2,874,687 B", ratio: 1, detail: "Stale playback events could affect a newly switched account.", explanation: "The three icon assets exceeded their intended dimensions." },
      { value: "275,132 B", ratio: 275132 / 2874687, detail: "Regression tests verify stale events are ignored and local queue edits still broadcast after remote updates.", explanation: "90.43% smaller combined icon file size, measured on the actual assets." },
    ],
    source: "https://github.com/sautrikroy17/Loop-Beyond-Limits/blob/8b15be4452dfe2127d21967e128e37fc974fae3f/docs/verification.md",
    label: "Measured assets and regression tests",
  },
};

export default function BeforeAfter({ kind }) {
  const [state, setState] = useState(0);
  const reduced = useReducedMotion();
  const comparison = comparisons[kind];
  const result = comparison.states[state];
  return (
    <div className="before-after">
      <div className="before-after-header">
        <h4>{comparison.heading}</h4>
        <LayoutGroup id={"compare-" + kind}>
          <div className="comparison-tabs" role="group" aria-label={comparison.heading + " comparison"} onKeyDown={navigateTabs}>
            {["Before", "After"].map((label, index) => (
              <button type="button" key={label} aria-pressed={state === index} onClick={() => setState(index)}>
                {state === index && <motion.span className="comparison-selected" layoutId="selected" transition={reduced ? { duration: 0 } : { duration: .24, ease: [.22,1,.36,1] }} />}
                <span>{label}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      </div>
      <div className="comparison-result" aria-live="polite" data-after={state === 1}>
        <div className="comparison-value"><strong>{result.value}</strong><span>{comparison.unit}</span></div>
        {typeof result.ratio === "number" && <div className="comparison-meter" aria-hidden="true"><span style={{ transform: "scaleX(" + result.ratio + ")" }} /></div>}
        <div key={state} className="comparison-detail"><p>{result.detail}</p><p>{result.explanation}</p></div>
      </div>
      <a href={comparison.source} target="_blank" rel="noreferrer" className="comparison-source">{comparison.label} ↗</a>
    </div>
  );
}
