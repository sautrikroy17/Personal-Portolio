import { useId, useState } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { navigateTabs } from "../../lib/portfolio-actions";
import { projectWorkflows } from "../../lib/project-workflows";

const nodePositions = [[8, 8], [180, 8], [180, 91], [8, 91]];
const connectors = ["M160 36H180", "M256 64V91", "M180 119H160"];

export default function ProjectWorkflow({ number }) {
  const workflow = projectWorkflows[number];
  const [active, setActive] = useState(0);
  const arrow = useId();
  const heading = useId();
  return (
    <section className="project-workflow" aria-labelledby={heading}>
      <header>
        <h4 id={heading}>Architecture · {workflow.heading}</h4>
        <a href={workflow.source} target="_blank" rel="noreferrer">Source <ArrowUpRight size={13} aria-hidden="true" /></a>
      </header>
      <svg className="workflow-diagram" viewBox="0 0 340 155" role="img" aria-label={workflow.steps.map(step => step.label).join(" to ")}>
        <defs>
          <marker id={arrow} markerWidth="6" markerHeight="6" refX="4.7" refY="3" orient="auto">
            <path d="M0 0 6 3 0 6Z" fill="#7393bd" />
          </marker>
        </defs>
        {connectors.map(path => <path key={path} d={path} stroke="#7393bd" strokeWidth="1.5" fill="none" markerEnd={"url(#" + arrow + ")"} />)}
        {workflow.steps.map((step, index) => {
          const [x, y] = nodePositions[index];
          return (
            <g key={step.label} data-active={active === index}>
              <rect x={x} y={y} width="152" height="56" rx="8" />
              <text x={x + 11} y={y + 22} className="workflow-node-title">{step.label}</text>
              <text x={x + 11} y={y + 39} className="workflow-node-sub">{step.sub}</text>
            </g>
          );
        })}
      </svg>
      <div className="workflow-steps" role="group" aria-label={workflow.heading + " walkthrough"} onKeyDown={navigateTabs}>
        {workflow.steps.map((step, index) => (
          <button key={step.label} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
            <span>{index + 1}</span>{step.label}
          </button>
        ))}
      </div>
      <div className="workflow-detail" aria-live="polite">
        <strong>{workflow.steps[active].label}</strong>
        <p>{workflow.steps[active].detail}</p>
      </div>
      <button className="workflow-next" type="button" onClick={() => setActive((active + 1) % workflow.steps.length)}>
        {active === workflow.steps.length - 1 ? "Restart walkthrough" : "Next step"} <ChevronRight size={15} aria-hidden="true" />
      </button>
    </section>
  );
}
