import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, GitPullRequest, X } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { mergedCounts, proofProjects, resumePath } from "../../lib/proof-work";
import "./proof-drawer.css";
import BeforeAfter from "./BeforeAfter";
import { copyEmailAddress, navigateTabs } from "../../lib/portfolio-actions";

export default function ProofDrawer() {
  const dialogRef = useRef(null);
  const [active, setActive] = useState("overview");
  const [copyStatus, setCopyStatus] = useState("");
  const reduced = useReducedMotion();
  const project = proofProjects.find(item => item.id === active);

  useEffect(() => {
    function show(event) {
      const tab = event.detail;
      setActive(proofProjects.some(item => item.id === tab) ? tab : "overview");
      setCopyStatus("");
      if (!dialogRef.current.open) dialogRef.current.showModal();
    }
    function fromHash() {
      const hash = location.hash;
      if (hash === "#work" || hash === "#cncf") {
        show({ detail: hash === "#work" ? "raytrace" : "prometheus" });
      }
    }
    window.addEventListener("open-proof-work", show);
    window.addEventListener("hashchange", fromHash);
    fromHash();
    return () => {
      window.removeEventListener("open-proof-work", show);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  async function copyEmail() { setCopyStatus(await copyEmailAddress()); }

  return (
    <dialog ref={dialogRef} className="proof-drawer" onClose={() => { if (["#work","#cncf"].includes(location.hash)) { history.replaceState(null, "", "#proof-of-work"); document.getElementById("proof-of-work")?.scrollIntoView({ behavior: "instant" }); } }} aria-labelledby="proof-heading" onClick={event => { if (event.target === event.currentTarget) dialogRef.current.close(); }}>
      <div className="proof-inner">
        <header className="proof-heading">
          <div><p className="proof-label"><GitPullRequest size={15} /> Merged engineering work</p><h2 id="proof-heading">Proof of work</h2></div>
          <button type="button" className="proof-close" aria-label="Close proof of work" onClick={() => dialogRef.current.close()}><X size={20} /></button>
        </header>
        <LayoutGroup id="proof-tabs">
          <div className="proof-tabs" role="group" aria-label="Choose proof repository" onKeyDown={navigateTabs}>
            {[{ id: "overview", name: "30-second overview" }, ...proofProjects].map(item => (
              <button key={item.id} type="button" aria-pressed={active === item.id} onClick={() => setActive(item.id)}>
                {active === item.id && <motion.span className="proof-tab-marker" layoutId="proof-active" transition={reduced ? { duration: 0 } : { duration: .25, ease: [.22, 1, .36, 1] }} />}
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
        <div className="proof-body" key={active}>
          {project ? (
            <section style={{ "--proof-accent": project.accent }}>
              <header className="proof-project-title"><h3>{project.name}</h3><p>{project.label}</p></header>
              {project.records.map(record => (
                <article key={record.title} className="proof-record">
                  <h4>{record.title}</h4>
                  <p>{record.problem}</p>
                  {project.id === "raytrace" && record.title === "Linux shell exit attribution" && <BeforeAfter kind="raytrace" />}
                  <div className="proof-result"><Check size={16} /> <strong>{record.outcome}</strong></div>
                  <div className="proof-links">{record.links.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noreferrer">{label === "Release" ? label : "Merged PR " + label}<ArrowUpRight size={13} /></a>)}</div>
                </article>
              ))}
            </section>
          ) : (
            <section className="proof-overview">
              <h3>Sautrik Roy</h3>
              <p>SWE Intern at RayTrace · Open source contributor · B.Tech CSE, May 2029</p>
              <div className="proof-metrics">
                <div><strong>{mergedCounts.raytrace + mergedCounts.evals}</strong><span>RayTrace merged PRs</span><small>{mergedCounts.raytrace} core + {mergedCounts.evals} evals</small></div>
                <div><strong>{mergedCounts.cncf}</strong><span>Open-source PRs across 4 repositories</span><small>Prometheus, Jaeger UI, OpenTelemetry JS, Grafana Scenes</small></div>
              </div>
              <p className="proof-label">Highlights</p>
              <div className="proof-summary-list">
                <button type="button" onClick={() => setActive("raytrace")}>Correct shell exit attribution <strong>0/12 → 12/12</strong><ArrowUpRight size={15} /></button>
                <button type="button" onClick={() => setActive("raytrace")}>SQLite export integrity <strong>2,002/2,002</strong><ArrowUpRight size={15} /></button>
                <button type="button" onClick={() => setActive("raytrace")}>Secret redaction <strong>612 tests passed</strong><ArrowUpRight size={15} /></button>
                <button type="button" onClick={() => setActive("grafana")}>Grafana Scenes release <strong>v9.5.0</strong><ArrowUpRight size={15} /></button>
              </div>
              <p className="proof-availability"><span /> Open to Summer 2027 SWE / AI Agent roles</p>
            </section>
          )}
        </div>
        <footer className="proof-footer">
          <a href={resumePath} download="Sautrik_Roy_Resume.pdf"><Download size={16} /> Download résumé</a>
          <button type="button" onClick={copyEmail}><Copy size={16} /> Copy email</button>
          <span role="status">{copyStatus}</span>
        </footer>
      </div>
    </dialog>
  );
}
