import MobileSheetHandle from "./MobileSheetHandle";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, GitPullRequest, X } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { mergedCounts, openSourceProjects, proofProjects, resumePath } from "../../lib/proof-work";
import "./proof-drawer.css";
import BeforeAfter from "./BeforeAfter";
import { copyEmailAddress, navigateTabs } from "../../lib/portfolio-actions";

const tabHashes = {
  overview: "#recruiter",
  raytrace: "#work",
  prometheus: "#cncf",
  jaeger: "#cncf/jaeger",
  opentelemetry: "#cncf/opentelemetry",
  grafana: "#cncf/grafana",
  headlamp: "#cncf/headlamp",
};

function tabFromHash(hash) {
  return Object.keys(tabHashes).find(tab => tabHashes[tab] === hash);
}

export default function ProofDrawer() {
  const dialogRef = useRef(null);
  const returnHash = useRef(null);
  const [active, setActive] = useState("overview");
  const [copyStatus, setCopyStatus] = useState("");
  const reduced = useReducedMotion();
  const project = proofProjects.find(item => item.id === active);

  useEffect(() => {
    const dialog = dialogRef.current;
    function selectFromHash(scrollToExperience = false) {
      const tab = tabFromHash(location.hash);
      if (!tab) {
        if (dialog.open) dialog.close();
        return;
      }
      setActive(tab);
      setCopyStatus("");
      if (!dialog.open) {
        if (scrollToExperience && location.hash.startsWith("#cncf")) {
          document.getElementById("experience")?.scrollIntoView({ behavior: "instant" });
        }
        dialog.showModal();
        if (matchMedia("(width < 768px)").matches) dialog.querySelector("#proof-heading").focus({ preventScroll: true });
      }
    }
    function show(event) {
      const hash = tabHashes[event.detail] ?? tabHashes.overview;
      if (location.hash !== hash) {
        if (!tabFromHash(location.hash)) {
          returnHash.current = location.hash;
          history.pushState(null, "", hash);
        } else {
          history.replaceState(null, "", hash);
        }
      }
      selectFromHash();
    }
    const onNavigate = () => selectFromHash(true);
    window.addEventListener("open-proof-work", show);
    window.addEventListener("hashchange", onNavigate);
    onNavigate();
    return () => {
      window.removeEventListener("open-proof-work", show);
      window.removeEventListener("hashchange", onNavigate);
    };
  }, []);

  function selectTab(tab) {
    if (location.hash !== tabHashes[tab]) history.replaceState(null, "", tabHashes[tab]);
    setActive(tab);
  }

  function closeDrawer() {
    const originalHash = returnHash.current;
    returnHash.current = null;
    if (!tabFromHash(location.hash)) return;
    history.replaceState(null, "", location.pathname + location.search + (originalHash ?? "#proof-of-work"));
    if (originalHash === null) {
      document.getElementById("proof-of-work")?.scrollIntoView({ behavior: "instant" });
    }
  }

  async function copyEmail() { setCopyStatus(await copyEmailAddress()); }

  return (
    <dialog ref={dialogRef} className="proof-drawer" onClose={closeDrawer} aria-labelledby="proof-heading" onClick={event => { if (event.target === event.currentTarget) dialogRef.current.close(); }}>
      <div className="proof-inner">
        <MobileSheetHandle label="Dismiss proof sheet" />
        <header className="proof-heading">
          <div><p className="proof-label"><GitPullRequest size={15} /> Merged engineering work</p><h2 id="proof-heading" tabIndex={-1}>Proof of work</h2></div>
          <button type="button" className="proof-close" aria-label="Close proof of work" onClick={() => dialogRef.current.close()}><X size={20} /></button>
        </header>
        <LayoutGroup id="proof-tabs">
          <div className="proof-tabs" role="group" aria-label="Choose proof repository" onKeyDown={navigateTabs}>
            {[{ id: "overview", name: "30-second overview" }, ...proofProjects].map(item => (
              <button key={item.id} type="button" aria-pressed={active === item.id} onClick={() => selectTab(item.id)}>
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
                <div><strong>{mergedCounts.cncf}</strong><span>Open-source PRs across {openSourceProjects.length} repositories</span><small>{openSourceProjects.map(item => item.name).join(", ")}</small></div>
              </div>
              <p className="proof-label">Highlights</p>
              <div className="proof-summary-list">
                <button type="button" onClick={() => selectTab("raytrace")}>Correct shell exit attribution <strong>0/12 → 12/12</strong><ArrowUpRight size={15} /></button>
                <button type="button" onClick={() => selectTab("raytrace")}>SQLite export integrity <strong>2,002/2,002</strong><ArrowUpRight size={15} /></button>
                <button type="button" onClick={() => selectTab("raytrace")}>Secret redaction <strong>612 tests passed</strong><ArrowUpRight size={15} /></button>
                <button type="button" onClick={() => selectTab("grafana")}>Grafana Scenes release <strong>v9.5.0</strong><ArrowUpRight size={15} /></button>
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
