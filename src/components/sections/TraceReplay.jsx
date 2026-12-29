import { useEffect, useState } from "react";
import { ArrowUpRight, Play, RotateCcw } from "lucide-react";
import { useReducedMotion } from "framer-motion";

const steps = ["spawn", "nohup", "execvp", "exit(7)", "eval"];
const finalStep = steps.length - 1;

export default function TraceReplay() {
  const [step, setStep] = useState(-1);
  const reducedMotion = useReducedMotion();
  const running = step >= 0 && step < finalStep;
  const finished = step === finalStep;

  useEffect(() => {
    if (!running) return;
    if (reducedMotion) {
      const frame = requestAnimationFrame(() => setStep(finalStep));
      return () => cancelAnimationFrame(frame);
    }
    const timer = setTimeout(() => setStep(step + 1), 460);
    return () => clearTimeout(timer);
  }, [running, step, reducedMotion]);

  return (
    <section id="trace-replay" className="trace-replay" aria-labelledby="trace-replay-title">
      <header>
        <div>
          <h3 id="trace-replay-title">Trace replay</h3>
          <p>Illustrative replay of the baseline recovery verdict.</p>
        </div>
        <button type="button" aria-disabled={running} onClick={() => { if (!running) setStep(reducedMotion ? finalStep : 0); }}>
          {finished ? <RotateCcw size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          {running ? "Running…" : finished ? "Run again" : "Run trace"}
        </button>
      </header>
      <div className="trace-span" aria-hidden="true">
        <span style={{ transform: `scaleX(${(step + 1) / steps.length})` }} />
      </div>
      <ol className="trace-replay-steps" aria-label="Illustrated process and evaluation steps">
        {steps.map((name, index) => (
          <li key={name} data-complete={index <= step} aria-current={index === step ? "step" : undefined}>{name}</li>
        ))}
      </ol>
      <div className="trace-result">
        <p role="status">{finished ? <><code>eval: changed</code><code>restart: not_recovered</code></> : "Baseline · service recovery"}</p>
        <a href="https://github.com/RayTrace-Inc/raytrace-evals/pull/15" target="_blank" rel="noreferrer">
          Replay evidence <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
