import { createElement, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  AudioLines,
  Braces,
  Database,
  Layers3,
  Pause,
  Play,
  RotateCcw,
  ScanLine,
  Terminal,
  Workflow,
} from "lucide-react";
import "./engineering-lab.css";
import { useSectionTab } from "../../hooks/useSectionTab";
import { navigateTabs } from "../../lib/portfolio-actions";

const traces = [
  {
    id: "hermes",
    name: "Hermes Agent",
    kind: "Runtime integration",
    icon: Workflow,
    accent: "#67dcff",
    rgb: "103 220 255",
    summary:
      "Follow an agent invocation from its launcher to classified calls in the RayTrace dashboard.",
    proof: "26 Node.js and 44 Python tests passed",
    evidence: "https://github.com/RayTrace-Inc/RayTrace/pull/481",
    evidenceLabel: "Hermes PR #481",
    stages: [
      {
        name: "Launch",
        icon: Terminal,
        event: "LAUNCHER · AGENT START",
        detail:
          "The host launcher prepares an isolated agent home and starts Hermes with a managed provider.",
      },
      {
        name: "Sandbox",
        icon: Layers3,
        event: "RUNTIME · CONFIG LOADED",
        detail:
          "A dedicated environment keeps dependencies and agent configuration separate from the other runtimes.",
      },
      {
        name: "API bridge",
        icon: Braces,
        event: "PROXY · REQUEST RELAYED",
        detail:
          "The bridge forwards supported API calls to the host proxy with session context attached.",
      },
      {
        name: "Dashboard",
        icon: AudioLines,
        event: "TRACE · TOOL CALL CLASSIFIED",
        detail:
          "Normalized tool calls appear in the dashboard alongside the session trace.",
      },
    ],
  },
  {
    id: "export",
    name: "SQLite export",
    kind: "Data integrity",
    icon: Database,
    accent: "#c6a5ff",
    rgb: "198 165 255",
    summary: "Step through the CLI fixture that caught a silent export limit.",
    proof: "2,002 of 2,002 tool calls exported",
    evidence: "https://github.com/RayTrace-Inc/RayTrace/pull/1006",
    evidenceLabel: "Export PR #1006",
    stages: [
      {
        name: "Fixture",
        icon: Database,
        event: "SQLITE · FIXTURE PREPARED",
        detail:
          "A disposable SQLite database holds 2,002 distinct tool calls across two turns.",
      },
      {
        name: "Read",
        icon: ScanLine,
        event: "CLI · HISTORY READ",
        detail:
          "The CLI reads the saved history. Before the fix, the oldest call fell outside the export limit.",
      },
      {
        name: "Export",
        icon: Workflow,
        event: "EXPORT · FULL HISTORY RETAINED",
        detail:
          "The updated export retains the older call along with the rest of the fixture.",
      },
      {
        name: "Verify",
        icon: AudioLines,
        event: "TEST · 2,002 / 2,002",
        detail:
          "The regression compares the exported call count and confirms the oldest call is present.",
      },
    ],
  },
  {
    id: "grafana",
    name: "Grafana Scenes",
    kind: "Open source",
    icon: Layers3,
    accent: "#ffc283",
    rgb: "255 194 131",
    summary:
      "See what happens when a panel switches plugins while rendering data.",
    proof: "Shipped in v9.5.0 · sole credited author",
    evidence: "https://github.com/grafana/scenes/pull/1736",
    evidenceLabel: "Grafana PR #1736",
    release: "https://github.com/grafana/scenes/releases/tag/v9.5.0",
    stages: [
      {
        name: "Switch",
        icon: Workflow,
        event: "PANEL · PLUGIN CHANGE",
        detail:
          "A dashboard panel starts loading a different visualization plugin.",
      },
      {
        name: "Render",
        icon: Layers3,
        event: "PANEL · MID-LOAD RENDER",
        detail:
          "A render can cache output before the new plugin finishes loading.",
      },
      {
        name: "Apply",
        icon: Braces,
        event: "CONFIG · MIGRATION APPLIED",
        detail:
          "The panel applies migrated field settings and invalidates the stale result.",
      },
      {
        name: "Verify",
        icon: AudioLines,
        event: "TEST · UPDATED UNIT APPLIED",
        detail:
          "A regression test checks that the migrated setting reaches both panel state and the data passed to the visualization.",
      },
    ],
  },
];

const traceKeys = traces.map(trace => trace.id);

export default function EngineeringLab() {
  const [traceKey, selectTrace] = useSectionTab("engineering-lab", traceKeys);
  const [playback, setPlayback] = useState({ traceKey, stepIndex: 0, playing: false });
  const { stepIndex, playing } = playback.traceKey === traceKey ? playback : { stepIndex: 0, playing: false };
  function setPlaying(value) {
    setPlayback({ traceKey, stepIndex, playing: value });
  }
  const reduced = useReducedMotion();
  const trace = traces.find(item => item.id === traceKey);
  const step = trace.stages[stepIndex];
  const last = trace.stages.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (stepIndex === last) {
        setPlayback({ traceKey, stepIndex, playing: false });
      } else {
        setPlayback({ traceKey, stepIndex: stepIndex + 1, playing: true });
      }
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [playing, stepIndex, last, traceKey]);

  function play() {
    setPlayback({ traceKey, stepIndex: stepIndex === last ? 0 : stepIndex, playing: true });
  }

  return (
    <section
      id="engineering-lab"
      className="engineering-lab"
      aria-labelledby="lab-title"
      style={{ "--lab-accent": trace.accent, "--lab-rgb": trace.rgb }}
    >
      <header className="lab-header">
        <div>
          <p className="lab-kicker">
            <span /> OPEN-SOURCE CASE STUDIES
          </p>
          <h2 id="lab-title">
            Engineering <span>Lab</span>
          </h2>
        </div>
        <p>
          Replay three merged changes and see what each regression test checked.
        </p>
      </header>

      <div className="lab-shell" data-reveal>
        <div
          className="lab-selector"
          onKeyDown={navigateTabs}
          aria-label="Choose an engineering trace"
          role="group"
        >
          {traces.map(({ id, name, kind, icon: Icon, accent }) => (
            <button
              key={id}
              type="button"
              className="lab-preset"

              style={{ "--preset-accent": accent }}
              aria-pressed={traceKey === id}


              onClick={() => { if (id !== traceKey) setPlayback({ traceKey: id, stepIndex: 0, playing: false }); selectTrace(id); }}
            >
              {traceKey === id && (
                <motion.span
                  layoutId="case-study-tab"
                  className="lab-tab-indicator"
                  transition={reduced ? { duration: 0 } : { duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                />
              )}
              <span className="lab-icon">
                {createElement(Icon, { size: 18, "aria-hidden": true })}
              </span>
              <span>
                <strong>{name}</strong>
                <small>{kind}</small>
              </span>
              <ArrowDownRight
                size={17}
                className="lab-preset-arrow"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>

        <div className="lab-board">
          <div className="lab-board-head">
            <div>
              <p className="lab-mode">
                <span /> Case walkthrough
              </p>
              <h3>{trace.name}</h3>
              <p>{trace.summary}</p>
            </div>
            <div className="lab-controls">
              <button
                type="button"
                className="lab-play"
                onClick={playing ? () => setPlaying(false) : play}
              >
                {playing ? <Pause size={15} /> : <Play size={15} />}
                {playing ? "Pause" : "Play trace"}
              </button>
              <button
                type="button"
                className="lab-reset"
                aria-label="Reset trace"
                title="Reset trace"
                onClick={() => {
                  setPlayback({ traceKey, stepIndex: 0, playing: false });
                }}
              >
                <RotateCcw size={17} />
              </button>
            </div>
          </div>

          <div
            className="lab-stages"
            role="group"
            onKeyDown={navigateTabs}
            aria-label={trace.name + " trace steps"}
          >
            <div className="lab-track" aria-hidden="true">
              <motion.div
                initial={false}
                animate={{ scaleX: stepIndex / last }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
                }
              />
            </div>
            {trace.stages.map(({ name, icon: Icon }, index) => (
              <button
                key={name}
                type="button"
                className="lab-stage"

                aria-pressed={stepIndex === index}
                data-passed={index < stepIndex}


                onClick={() => {
                  setPlayback({ traceKey, stepIndex: index, playing: false });
                }}
              >
                <span className="lab-stage-top">
                  {createElement(Icon, { size: 20, "aria-hidden": true })}
                  <small>0{index + 1}</small>
                </span>
                <strong>{name}</strong>
              </button>
            ))}
          </div>

          <div
            className="lab-terminal"
            aria-live={playing ? "off" : "polite"}
            aria-atomic="true"
          >
            <span className="lab-terminal-mark" aria-hidden="true">
              <Terminal size={17} />
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={trace.id + step.event}
                initial={reduced ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.17 }}
              >
                <p className="lab-event">{step.event}</p>
                <p>{step.detail}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="lab-evidence">
            <strong>{trace.proof}</strong>
            <div>
              <a href={trace.evidence} target="_blank" rel="noreferrer">
                {trace.evidenceLabel}
                <ArrowUpRight size={15} />
              </a>
              {trace.release && (
                <a href={trace.release} target="_blank" rel="noreferrer">
                  Release notes
                  <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
