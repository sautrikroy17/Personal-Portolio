import { Clipboard, FileText, Folder, GitPullRequest } from "lucide-react";
import { openProof } from "../../lib/proof-work";
import { copyEmailAddress, openResume } from "../../lib/portfolio-actions";

export default function MobileQuickActions() {
  return (
    <nav className="mobile-quick-actions" aria-label="Quick actions">
      <button type="button" onClick={() => openProof("overview")}><GitPullRequest size={16} aria-hidden="true" />Proof</button>
      <a href="#projects"><Folder size={16} aria-hidden="true" />Projects</a>
      <button type="button" onClick={openResume}><FileText size={16} aria-hidden="true" />Résumé</button>
      <button type="button" onClick={() => copyEmailAddress()} aria-label="Copy email"><Clipboard size={16} aria-hidden="true" />Email</button>
    </nav>
  );
}
