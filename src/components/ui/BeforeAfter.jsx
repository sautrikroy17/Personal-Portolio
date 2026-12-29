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
        <div className="comparison-meter" aria-hidden="true"><span style={{ transform: "scaleX(" + result.ratio + ")" }} /></div>
        <div key={state} className="comparison-detail"><p>{result.detail}</p><p>{result.explanation}</p></div>
      </div>
      <a href={comparison.source} target="_blank" rel="noreferrer" className="comparison-source">{comparison.label} ↗</a>
    </div>
  );
}
