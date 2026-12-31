import MobileSheetHandle from "./MobileSheetHandle";
import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download, ExternalLink, X } from "lucide-react";
import { resumePath } from "../../lib/proof-work";
import "./portfolio-utilities.css";

export default function PortfolioUtilities() {
  const resume = useRef(null);
  const [opened, setOpened] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let timer;
    function notify(event) {
      setToast(event.detail);
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 4200);
    }
    function showResume() {
      setOpened(true);
      if (!resume.current.open) resume.current.showModal();
    }
    window.addEventListener("portfolio-toast", notify);
    window.addEventListener("open-resume-preview", showResume);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("portfolio-toast", notify);
      window.removeEventListener("open-resume-preview", showResume);
    };
  }, []);

  return (
    <>
      <div className="portfolio-toast-region" role="status" aria-live="polite">
        {toast && <div className="portfolio-toast">{toast.copied ? <Check size={18} /> : <Copy size={18} />}<span>{toast.message}</span></div>}
      </div>
      <dialog ref={resume} className="resume-preview" aria-labelledby="resume-preview-title" onClose={() => setOpened(false)} onClick={event => { if (event.currentTarget === event.target) resume.current.close(); }}>
        <MobileSheetHandle label="Dismiss résumé sheet" />
        {opened && <div className="resume-preview-inner">
          <header className="resume-preview-header">
            <div><h2 id="resume-preview-title">Sautrik Roy · Résumé</h2><p>Software engineering internships · May 2029</p></div>
            <div className="resume-preview-actions">
              <a href={resumePath} download="Sautrik_Roy_Resume.pdf"><Download size={17} /> Download</a>
              <a href={resumePath} target="_blank" rel="noreferrer" aria-label="Open original PDF"><ExternalLink size={18} /></a>
              <button type="button" onClick={() => resume.current.close()} aria-label="Close résumé preview"><X size={20} /></button>
            </div>
          </header>
          <div className="resume-page">
            <img src="/resume-preview.webp" alt="Preview of Sautrik Roy's one-page software engineering résumé. Open the original PDF for selectable text and evidence links." width="1344" height="1900" />
          </div>
        </div>}
      </dialog>
    </>
  );
}
