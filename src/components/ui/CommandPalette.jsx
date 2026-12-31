import MobileSheetHandle from "./MobileSheetHandle";
import { useState, useEffect, useRef } from "react";
import { Search, Home, Code, Zap, Briefcase, Mail, Download, Terminal, Copy, GitPullRequest } from "lucide-react";
import { contactEmail, openProof, resumePath } from "../../lib/proof-work";
import { copyEmailAddress, copyRecruiterSummary, openResume } from "../../lib/portfolio-actions";

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.53 6-6.6a5.44 5.44 0 0 0-1.54-3.9 5.4 5.4 0 0 0-.15-3.8s-1.25-.4-4 1.4a13.3 13.3 0 0 0-7 0C4.3 1.9 3 2.3 3 2.3a5.4 5.4 0 0 0-.15 3.8A5.44 5.44 0 0 0 1.3 10.3c0 5 3 6.2 6 6.5A5.8 5.8 0 0 0 6 20v2M9 20c-5 1.5-5-2.5-7-3" />
    </svg>
  );
}

export default function CommandPalette() {
  const dialogRef = useRef(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const show = () => {
      if (document.querySelector(".proof-drawer[open]")) return;
      const dialog = dialogRef.current;
      if (dialog.open) return;
      dialog.showModal();
      const focusTarget = matchMedia("(width < 768px)").matches ? ".mobile-sheet-handle" : "#command-search";
      dialog.querySelector(focusTarget)?.focus({ preventScroll: true });
    };
    const handleKeyDown = event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialogRef.current.open) dialogRef.current.close();
        else show();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", show);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", show);
    };
  }, []);

  const resetPalette = () => {
    setQuery("");
    setSelectedIndex(0);
    setFeedback("");
  };

  const closePalette = () => {
    document.getElementById("recruiter-command")?.close();
    resetPalette();
  };

  const navigateTo = (selector) => {
    closePalette();
    if (location.hash !== selector) history.pushState(null, "", selector);
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  };

  const showProof = id => { closePalette(); openProof(id); };
  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = resumePath;
    link.download = "Sautrik_Roy_Resume.pdf";
    link.click();
    closePalette();
  };
  const copyEmail = async () => setFeedback(await copyEmailAddress());

  const commands = [
    { id: "overview", name: "Recruiter mode · 30-second overview", icon: GitPullRequest, action: () => showProof("overview") },
    { id: "download", name: "Download Resume (PDF)", icon: Download, action: downloadResume },
    { id: "summary", name: "Copy 3-line summary", icon: Copy, action: async () => setFeedback(await copyRecruiterSummary()) },
    { id: "email", name: "Copy email · " + contactEmail, icon: Copy, action: copyEmail },
    { id: "raytrace", name: "RayTrace · merged work", icon: GitPullRequest, action: () => showProof("raytrace") },
    { id: "cncf", name: "CNCF · Open-source contributions", icon: GitPullRequest, action: () => showProof("prometheus") },
    { id: "home", name: "Go to Home", icon: Home, action: () => navigateTo("#top") },
    { id: "about", name: "About Sautrik", icon: Terminal, action: () => navigateTo("#about") },
    { id: "projects", name: "View Projects (Loop, Sentinel, Quizzify...)", icon: Code, action: () => navigateTo("#projects") },
    { id: "skills", name: "View Technical Skills & Stack", icon: Zap, action: () => navigateTo("#skills") },
    { id: "experience", name: "View Experience (MLSA, GSSoC, SIH)", icon: Briefcase, action: () => navigateTo("#experience") },
    { id: "notes", name: "Read Engineering Notes", icon: Terminal, action: () => navigateTo("#engineering-notes") },
    { id: "engineering-lab", name: "Open the Engineering Lab", icon: Terminal, action: () => navigateTo("#engineering-lab") },
    { id: "contact", name: "Contact & Connect", icon: Mail, action: () => navigateTo("#contact") },
    { id: "resume", name: "Preview Resume (PDF)", icon: Download, action: () => { closePalette(); openResume(); } },
    { id: "github", name: "Open GitHub Profile", icon: GithubIcon, action: () => { window.open("https://github.com/sautrikroy17", "_blank"); closePalette(); } },
    { id: "linkedin", name: "Open LinkedIn Profile", icon: Terminal, action: () => { window.open("https://www.linkedin.com/in/sautrik-roy-1779r", "_blank"); closePalette(); } },
  ];

  const filteredCommands = commands.filter((command) =>
    command.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = (e) => {
    if (!filteredCommands.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === "Enter" && filteredCommands.length > 0) {
      e.preventDefault();
      filteredCommands[selectedIndex]?.action();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="recruiter-command"
      className="recruiter-command-dialog"
      aria-label="Portfolio command palette"
      onClose={resetPalette}
      onClick={event => { if (event.target === event.currentTarget) closePalette(); }}
    >
      <div className="bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden">
        <MobileSheetHandle label="Dismiss recruiter sheet" />
            <div className="flex items-center px-4 py-4 border-b border-white/10">
              <Search className="w-5 h-5 text-zinc-400 mr-3" />
              <input
                id="command-search"
                name="command-search"
                autoComplete="off"
                aria-label="Search portfolio"
                type="text"
                placeholder="Type a command or search..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                className="w-full bg-transparent text-white text-lg placeholder:text-zinc-500 outline-none font-sans"
              />
              <div className="flex items-center space-x-1">
                <kbd className="px-2 py-1 text-xs font-mono text-zinc-400 bg-zinc-800 rounded">ESC</kbd>
              </div>
            </div>

            <div className="recruiter-command-list max-h-[60vh] overflow-y-auto p-2">
              {filteredCommands.length === 0 ? (
                <div className="py-14 text-center text-zinc-500 flex flex-col items-center">
                  <Terminal className="w-10 h-10 mb-3 opacity-50" />
                  <p>No results found for "{query}"</p>
                </div>
              ) : (
                filteredCommands.map((command, index) => {
                  const Icon = command.icon;
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      key={command.id}
                      onClick={command.action}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`w-full flex items-center px-4 py-3 rounded-xl text-left transition-colors ${
                        isSelected ? "bg-cyan-500/20 text-cyan-300" : "text-zinc-300 hover:bg-zinc-800/50"
                      }`}
                    >
                      <Icon className={`w-5 h-5 mr-3 ${isSelected ? "text-cyan-400" : "text-zinc-500"}`} />
                      <span className="font-medium">{command.name}</span>
                      {isSelected && (
                        <span className="ml-auto text-xs font-mono text-cyan-500">↵</span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
            <p role="status" aria-live="polite" className="text-sm text-emerald-300 not-empty:px-4 not-empty:py-2">{feedback}</p>
            <div className="px-4 py-3 border-t border-white/10 bg-zinc-950/50 flex items-center justify-between text-xs text-zinc-500">
              <div className="flex items-center space-x-4">
                <span className="flex items-center"><kbd className="mr-1 font-mono">↑↓</kbd> to navigate</span>
                <span className="flex items-center"><kbd className="mr-1 font-mono">↵</kbd> to select</span>
              </div>
              <div>Recruiter mode</div>
            </div>
      </div>
    </dialog>
  );
}
