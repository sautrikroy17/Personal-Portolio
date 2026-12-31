import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { morphProject } from "../../lib/project-transition";
import HoverPreview from "../ui/HoverPreview";
import CaseStudyMedia from "../ui/CaseStudyMedia";
import ProjectWorkflow from "../ui/ProjectWorkflow";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import BeforeAfter from "../ui/BeforeAfter";
import { ExternalLink, ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";

function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.53 6-6.6a5.44 5.44 0 0 0-1.54-3.9 5.4 5.4 0 0 0-.15-3.8s-1.25-.4-4 1.4a13.3 13.3 0 0 0-7 0C4.3 1.9 3 2.3 3 2.3a5.4 5.4 0 0 0-.15 3.8A5.44 5.44 0 0 0 1.3 10.3c0 5 3 6.2 6 6.5A5.8 5.8 0 0 0 6 20v2M9 20c-5 1.5-5-2.5-7-3" />
    </svg>
  );
}

const featuredProject = {
  number: "01",
  tag: "FEATURED PROJECT",
  title: "Loop Beyond Limits",
  subtitle: "Music player with synced queues and live lyrics.",
  description:
    "Loop syncs playback queues across devices. Regression tests cover late playback events after an account switch and queue edits made after a remote update.",
  tags: ["React", "TypeScript", "Supabase", "PWA", "Framer Motion"],
  liveUrl: "https://loop-feel.vercel.app",
  githubUrl: "https://github.com/sautrikroy17/Loop-Beyond-Limits",
  image: "/loop-preview.webp",
  imageWidth: 1120,
  imageHeight: 700,
  evidence: "https://github.com/sautrikroy17/Loop-Beyond-Limits/blob/8b15be4452dfe2127d21967e128e37fc974fae3f/docs/verification.md",
  outcome: "90.43% smaller PWA icon assets",
  note: "Playback tests reproduce stale events after account switches and verify local queue edits still broadcast after simulated remote updates.",
};

const secondaryProjects = [
  {
    number: "02",
    title: "Quizzify",
    subtitle: "AI-powered quiz generation from your documents.",
    tags: ["Next.js", "C++", "Tailwind CSS", "Gemini AI"],
    image: "/quizzify-preview.webp",
    imageWidth: 1120,
    imageHeight: 700,
    liveUrl: "https://quizzify-ai.vercel.app",
    githubUrl: "https://github.com/sautrikroy17/Quizzify",
    outcome: "PDF text extracted in the browser",
    outcomeEvidence: "https://github.com/sautrikroy17/Quizzify/blob/3aedc8a85484a304ae5e8bb8c30f4830d4afc6d1/src/app/forge/page.tsx#L56-L88",
    glowColor: "rgba(56, 189, 248, 0.2)",
    accentColor: "from-cyan-500 to-blue-600",
  },
  {
    number: "03",
    title: "Sentinel",
    subtitle: "Mental wellness platform for uniformed forces.",
    tags: ["React 18", "Node.js", "Supabase", "WebRTC", "Capacitor", "PWA"],
    image: "/sentinel-preview.webp",
    imageWidth: 1120,
    imageHeight: 623,
    evidence: "https://github.com/sautrikroy17/Sentinel_SIH/blob/894ad5b53466288c3b791e297c436ec86f998553/client/tests/offline.integration.test.js#L32-L54",
    outcome: "Offline writes stay queued for the right account",
    note: "IndexedDB integration tests show that failed writes stay queued and cannot replay under another account.",
    liveUrl: "https://sentinelsfrontend.onrender.com/",
    githubUrl: "https://github.com/sautrikroy17/Sentinel_SIH",
    glowColor: "rgba(16, 185, 129, 0.2)",
    accentColor: "from-emerald-500 to-teal-600",
  },
  {
    number: "04",
    title: "LegacyLens 2.0",
    subtitle: "A natural-language interface for exploring databases and running read-only queries.",
    tags: ["Next.js", "TypeScript", "MySQL", "MongoDB", "SQLite"],
    image: "/legacy-lens-preview.webp",
    imageWidth: 1120,
    imageHeight: 700,
    evidence: "https://github.com/sautrikroy17/LegacyLens-2.O/blob/391dadc67484407d7127e1b81d8fb75e0e4f93de/tests/routes.test.ts#L14-L54",
    outcome: "Write requests blocked across 3 databases",
    note: "Integration tests verify that reads succeed and writes are rejected across MySQL, MongoDB, and SQLite.",
    liveUrl: "https://legacy-lens-beta.vercel.app/",
    githubUrl: "https://github.com/sautrikroy17/LegacyLens-2.O",
    glowColor: "rgba(99, 102, 241, 0.2)",
    accentColor: "from-blue-500 to-indigo-600",
  },
];

const previewProjects = [featuredProject, ...secondaryProjects];
const previewClips = ["loop.webm", "quizzify.webm", "sentinel.webm", "legacy-lens.webm"];
const comparisonKinds = ["loop", "quizzify", "sentinel", "legacy"];

function ProjectOutcome({ project }) {
  const lastSpace = project.outcome.lastIndexOf(" ");
  const leadingText = project.outcome.slice(0, lastSpace + 1);
  const lastWord = project.outcome.slice(lastSpace + 1);

  return (
    <p className="project-outcome mb-4 text-xs leading-relaxed">
      <a
        className="inline-flex items-baseline gap-1.5 font-medium text-sky-300 underline decoration-sky-400/50 underline-offset-4 hover:text-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        href={project.outcomeEvidence ?? project.evidence}
        target="_blank"
        rel="noreferrer"
      >
        <span className="contents max-md:inline">
          {leadingText}
          <span className="contents max-md:inline-flex max-md:items-center max-md:gap-1 max-md:whitespace-nowrap">
            <span className="contents max-md:inline max-md:underline max-md:decoration-sky-400/50 max-md:underline-offset-4">{lastWord}</span>
            <ExternalLink size={12} className="shrink-0 self-center" aria-hidden="true" />
          </span>
        </span>
      </a>
    </p>
  );
}

function ProjectsHeading({ className }) {
  return (
    <div className={className}>
      {/* Section Tag */}
      <div className="group inline-flex items-center gap-2.5 mb-5 cursor-default transition-all duration-300">
        <span className="font-mono text-xs sm:text-sm font-bold tracking-widest text-sky-400  group-hover:text-sky-300  transition-all duration-300">
          02
        </span>
        <span className="font-mono text-xs sm:text-sm font-medium tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors duration-300">
          /
        </span>
        <span className="font-mono text-xs sm:text-sm font-bold tracking-widest text-white uppercase group-hover:text-white  transition-all duration-300">
          WORK
        </span>
        <div className="w-10 sm:w-12 h-[1px] bg-zinc-700/80 ml-1 origin-left group-hover:scale-x-[1.33] group-hover:bg-sky-400 group-hover:shadow-[0_0_8px_#38bdf8a6] transition-all duration-300" />
      </div>

      {/* Main Headline */}
      <h2 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-5 leading-[1.05]">
        Selected
        <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-500 to-cyan-400 ">
          Work.
        </span>
      </h2>

      {/* Subtitle */}
      <p className="text-zinc-300 text-sm sm:text-base md:text-lg max-w-md leading-relaxed mb-6 font-normal">
        Each project includes source code and a live demo. Where available, the preview links to the tests behind the feature.
      </p>

    </div>
  );
}

export default function Projects() {
  const [previewIndex, setPreviewIndex] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewStart, setPreviewStart] = useState(0);
  const previewRef = useRef(null);
  const railRef = useRef(null);
  const [activeCard, setActiveCard] = useState(0);
  const reduced = useReducedMotion();
  const originRef = useRef(null);
  const transitioning = useRef(false);
  const preview = previewProjects[previewIndex];

  function updateActiveCard(rail) {
    const start = rail.getBoundingClientRect().left;
    const cards = rail.querySelectorAll(".project-rail-card");
    let nearest = 0;
    let nearestDistance = Infinity;
    cards.forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - start);
      if (distance < nearestDistance) {
        nearest = index;
        nearestDistance = distance;
      }
    });
    setActiveCard(nearest);
  }

  useEffect(() => {
    const rail = railRef.current;
    let frame = 0;
    function scroll() {
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        updateActiveCard(rail);
      });
    }
    rail.addEventListener("scroll", scroll, { passive: true });
    return () => {
      rail.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  function scrollToCard(index) {
    const rail = railRef.current;
    const card = rail.querySelectorAll(".project-rail-card")[index];
    const left = rail.scrollLeft + card.getBoundingClientRect().left - rail.getBoundingClientRect().left;
    rail.scrollTo({ left, behavior: reduced ? "instant" : "smooth" });
  }

  async function togglePreview(open, index, trigger) {
    if (transitioning.current) return;
    const dialog = previewRef.current;
    if (open === dialog.open) return;
    if (open) originRef.current = trigger.closest("[data-project-preview]");
    const playbackTime = open ? originRef.current?.querySelector("video")?.currentTime ?? 0 : 0;
    transitioning.current = true;
    const commit = () => {
      if (open && !dialog.open) {
        flushSync(() => {
          setPreviewIndex(index);
          setPreviewStart(playbackTime);
          setPreviewOpen(true);
        });
        dialog.showModal();
      } else if (!open && dialog.open) {
        dialog.querySelector("video")?.pause();
        dialog.close();
        setPreviewOpen(false);
      }
    };
    try {
      await morphProject(originRef.current, dialog, open, commit);
    } catch {
      commit();
    } finally {
      transitioning.current = false;
    }
  }

  function previewFromCard(event) {
    if (!matchMedia("(min-width: 768px) and (pointer: fine)").matches ||
        event.target.closest("a, button") || !window.getSelection()?.isCollapsed) return;
    const card = event.target.closest("[data-project-preview]");
    if (card) togglePreview(true, Number(card.dataset.projectPreview), card);
  }

  function stepPreview(delta) {
    previewRef.current.querySelector("video")?.pause();
    previewRef.current.scrollTop = 0;
    setPreviewStart(0);
    setPreviewIndex(index => (index + delta + previewProjects.length) % previewProjects.length);
  }

  return (
    <section id="projects" className="relative min-h-screen pt-8 md:pt-12 pb-16 md:pb-24 overflow-hidden bg-black text-white">
      {/* =========================================================================
          ATMOSPHERIC WORKSPACE BACKGROUND
          Tuned with object-top and smooth top/bottom blends for continuous flow
          ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <picture data-parallax="projects">
          <source srcSet="/projects-workspace.webp" type="image/webp" />
          <img
            src="/projects-workspace.jpg"
            width="1376"
            height="768"
            alt="Projects Workspace Studio"
            className="section-backdrop w-full h-full object-cover object-[center_top] opacity-80 md:opacity-[0.74]"
            loading="lazy"
          />
        </picture>

        {/* Mobile atmospheric contrast overlay: ensures crisp text readability while preserving the desk & monitor glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/90 sm:hidden pointer-events-none z-[1]" />

        {/* Seamless top blend with About section to eliminate harsh boundaries */}
        <div className="absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-black via-black/85 md:via-black/90 to-transparent z-10 pointer-events-none" />

        {/* Left vignette for maximum typography readability */}
        <div className="absolute inset-y-0 left-0 w-full sm:w-2/3 lg:w-[52%] bg-gradient-to-r from-black via-black/85 md:via-black/90 to-transparent z-10 pointer-events-none" />

        {/* Bottom fade into Skills section - seamless dark studio transition */}
        <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-black via-black/90 to-transparent z-10 pointer-events-none" />

        {/* Subtle atmospheric ambient glow */}
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProjectsHeading className="mobile-project-heading" />
        <div className="project-rail" id="project-rail" ref={railRef} onClick={previewFromCard}>
          {/* =========================================================================
              TOP ROW: Selected Work Headline + Featured Project (Loop)
              ========================================================================= */}
          <div className="project-rail-top grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Heading & Quotes */}
            <ProjectsHeading className="desktop-project-heading lg:col-span-5 flex flex-col justify-start pt-2 md:pt-4" />

            {/* Right Column: Featured Project Glass Card */}
            <div className="project-rail-card project-rail-featured lg:col-span-7">
              <div
                data-reveal
                data-hairline
                data-project-preview={0}
                data-featured-preview



                className="pointer-surface relative rounded-3xl p-6 sm:p-8 md:p-9 border border-white/10 bg-zinc-950/65  shadow-2xl hover:border-blue-500/40 transition-all duration-500 group overflow-hidden"
              >
                <span className="craft-glow" aria-hidden="true" />

                {/* Tag / Header */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-mono font-bold text-zinc-400 tracking-wider">
                    {featuredProject.number}
                  </span>
                  <span className="w-4 h-[1px] bg-zinc-600" />
                  <span className="text-[11px] font-bold text-zinc-300 tracking-widest uppercase">
                    {featuredProject.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-2">
                  {featuredProject.title}
                </h3>

                {/* Subheading */}
                <p className="text-sm sm:text-base text-zinc-300 font-medium mb-2.5">
                  {featuredProject.subtitle}
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-5 max-w-xl">
                  {featuredProject.description}
                </p>

                <ProjectOutcome project={featuredProject} />

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {featuredProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium text-zinc-300 rounded-full bg-white/5 border border-white/10 "
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Featured project preview */}
                <button
                  type="button"
                  onClick={event => togglePreview(true, 0, event.currentTarget)}
                  aria-label={"Preview " + featuredProject.title}
                  className="loop-feature-preview project-preview-trigger w-full block relative rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 shadow-inner group/img aspect-video lg:aspect-[800/438] mb-6"
                >
                  <picture className="block h-full">
                    <source media="(min-width: 1024px)" srcSet="/loop-discover-preview.webp" width="800" height="438" />
                    <img
                      src={featuredProject.image}
                      width={featuredProject.imageWidth}
                      height={featuredProject.imageHeight}
                      alt={featuredProject.title}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </picture>
                  <HoverPreview clip="loop.webm" version="2" />
                  <div className="preview-image-overlay absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-end p-3.5">
                    <span className="text-[11px] font-semibold text-white inline-flex items-center gap-1.5 bg-black/80  px-3 py-1 rounded-full border border-white/10 shadow-lg">
                      <ExternalLink className="w-3 h-3 text-sky-400" />
                      Preview
                    </span>
                  </div>
                </button>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={featuredProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-sky-400/40 bg-sky-500/15 hover:bg-sky-500/25 text-white font-semibold text-sm transition-all shadow-lg hover:scale-105 active:scale-95 group/btn"
                  >
                    <span>View Project</span>
                    <ArrowRight className="w-4 h-4 text-sky-400 group-hover/btn:translate-x-0.5 transition-transform" />
                  </a>

                  <a
                    href={featuredProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white text-sm font-medium transition-all"
                    title="View Source on GitHub"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span className="text-xs">GitHub</span>
                  </a>
                  <button className="project-preview-link hidden lg:inline-flex" type="button" onClick={event => togglePreview(true, 0, event.currentTarget)} aria-label="Open Loop case study">
                    Preview <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================================
              BOTTOM ROW: 3 Secondary Project Cards (With Tech Stacks & Working Links)
              ========================================================================= */}
          <div className="project-rail-rest grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 md:mt-14">
            {secondaryProjects.map((project, index) => (
              <div
                key={project.number}
                id={project.title === "Sentinel" ? "project-sentinel" : undefined}
                data-project={project.number}
                data-hairline
                data-project-preview={index + 1}
                data-reveal
                style={{ "--reveal-delay": `${index * 65}ms` }}



                className="project-rail-card pointer-surface relative rounded-2xl md:rounded-3xl border border-white/10 bg-zinc-950/75  p-5 sm:p-6 flex flex-col justify-between hover:border-white/25 transition-all duration-300 hover:-translate-y-1.5 shadow-xl group overflow-hidden"
              >
                <span className="craft-glow" aria-hidden="true" />
                {/* Card top bar */}
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-zinc-400">
                        {project.number}
                      </span>
                      <span className="w-5 h-[1px] bg-zinc-700" />
                    </div>

                    <div className="flex items-center gap-2">
                      {/* GitHub Link Icon (Only if repo is public) */}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-300 hover:text-white transition-all shadow-sm"
                          title="GitHub Repository"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {/* Live Demo Arrow Button */}
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full border border-sky-500/30 bg-sky-500/10 hover:bg-sky-500 hover:text-black flex items-center justify-center text-sky-400 transition-all shadow-sm"
                        title="Live Demo"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-1.5 group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h3>

                  {/* Subtitle */}
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-3.5 font-normal">
                    {project.subtitle}
                  </p>

                  <ProjectOutcome project={project} />

                  {/* Tech Stack Pills (Matching Loop) */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 text-[10px] sm:text-[11px] font-medium text-zinc-300 rounded-full bg-white/5 border border-white/10 "
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Real Project Image Preview Container */}
                <button
                  type="button"
                  onClick={event => togglePreview(true, index + 1, event.currentTarget)}
                  aria-label={"Preview " + project.title}
                  className="project-preview-trigger w-full block relative rounded-xl md:rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 shadow-inner group/img aspect-video mt-auto"
                >
                  <img
                    src={project.image}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700"
                    loading="lazy"
                  />
                  <HoverPreview clip={["quizzify.webm", "sentinel.webm", "legacy-lens.webm"][index]} />
                  <div className="preview-image-overlay absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-end p-3">
                    <span className="text-[11px] font-semibold text-white inline-flex items-center gap-1.5 bg-black/80  px-3 py-1 rounded-full border border-white/10 shadow-lg">
                      <ExternalLink className="w-3 h-3 text-sky-400" />
                      Preview
                    </span>
                  </div>
                </button>
              </div>
            ))}
          </div>

        </div>
        <div className="mobile-project-dots" role="group" aria-label="Browse selected projects">
          {previewProjects.map((project, index) => (
            <button
              type="button"
              key={project.title}
              aria-label={`Scroll to ${project.title}`}
              aria-controls="project-rail"
              aria-current={activeCard === index ? "true" : undefined}
              onClick={() => scrollToCard(index)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </div>

        {/* =========================================================================
            BOTTOM METADATA BAR (Scroll to Explore, Ideas Compound & Section 03 / 06)
            ========================================================================= */}
        <div className="mt-14 md:mt-18 pt-7 border-t border-white/5 flex items-center justify-between gap-4 text-zinc-400">
          {/* Scroll to explore indicator */}
          <a
            href="#skills"
            className="group flex items-center gap-2.5 sm:gap-3 text-[11px] font-semibold tracking-widest uppercase hover:text-white transition-colors cursor-pointer"
          >
            <div className="w-4 h-6 rounded-full border border-white/25 group-hover:border-sky-400 flex items-start justify-center p-1 transition-colors">

              <div
                className="w-1 h-1.5 rounded-full bg-cyan-400 group-hover:bg-sky-400"
              />
            </div>
            <span className="font-mono tracking-widest uppercase text-[10px] text-zinc-400 group-hover:text-zinc-200">
              SCROLL TO EXPLORE
            </span>
            <div className="hidden sm:block w-10 h-[1px] bg-zinc-800 group-hover:bg-zinc-600 transition-colors" />
          </a>

          {/* Right: Section Tracker 03 / 06 & View All Projects Button */}
          <div className="flex items-center gap-3 sm:gap-5">
            {/* Section Pagination matching About */}
            <div className="flex items-center gap-2.5 sm:gap-3.5 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-white whitespace-nowrap">03</span>
                <span className="text-zinc-600">/</span>
                <span className="text-zinc-500 whitespace-nowrap">06</span>
              </div>

              {/* Progress Line */}
              <div className="w-10 sm:w-12 h-[2px] bg-zinc-800 rounded-full overflow-hidden">
                <div className="w-3/6 h-full bg-blue-500 shadow-[0_0_8px_#3b82f6a6]" />
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-1 text-zinc-400">
                <a href="#about" className="p-1 hover:text-white transition-colors" aria-label="Previous section">
                  <ChevronLeft className="w-4 h-4" />
                </a>
                <a href="#skills" className="p-1 hover:text-white transition-colors" aria-label="Next section">
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* View All Projects Button */}
            <a
              href="https://github.com/sautrikroy17?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/25 text-white font-medium text-xs transition-all duration-300 group shrink-0"
            >
              <span className="hidden min-[480px]:inline">View All Projects</span>
              <span className="inline min-[480px]:hidden">All Projects</span>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-300 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
      <dialog
        ref={previewRef}
        className="project-preview-dialog"
        aria-labelledby="preview-title"
        onClose={() => setPreviewOpen(false)}
        data-lenis-prevent
        onClick={event => { if (event.currentTarget === event.target) togglePreview(false); }}
        onCancel={event => {
          event.preventDefault();
          togglePreview(false);
        }}
        onKeyDown={event => {
          if (event.defaultPrevented || event.target.closest("video")) return;
          if (event.key === "ArrowLeft") stepPreview(-1);
          if (event.key === "ArrowRight") stepPreview(1);
        }}
      >
        <div className="project-preview-panel">
          <div className="project-preview-top">
            <div className="project-preview-nav" aria-label="Browse project previews">
              <button type="button" onClick={() => stepPreview(-1)} aria-label="Previous project"><ChevronLeft size={18} /></button>
              <span aria-live="polite">{previewIndex + 1} / {previewProjects.length}</span>
              <button type="button" onClick={() => stepPreview(1)} aria-label="Next project"><ChevronRight size={18} /></button>
            </div>
            <button type="button" onClick={() => togglePreview(false)} aria-label="Close project preview"><X size={20} /></button>
          </div>
          {previewOpen && <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={preview.title}
              initial={reduced ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: reduced ? 0 : 0.19 }}
            >
              <CaseStudyMedia
                project={preview}
                clip={previewClips[previewIndex]}
                version={previewIndex === 0 ? "2" : undefined}
                active={previewOpen}
                startAt={previewStart}
              />
              <div className="project-preview-copy">
                <h3 id="preview-title" tabIndex={-1}>{preview.title}</h3>
                <p>{preview.note || preview.subtitle}</p>
                <BeforeAfter kind={comparisonKinds[previewIndex]} />
                <ProjectWorkflow number={preview.number} />
                <div className="project-preview-actions">
                  <a href={preview.liveUrl} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15} /></a>
                  <a href={preview.githubUrl} target="_blank" rel="noreferrer">Source <GithubIcon width="15" height="15" /></a>
                  {(preview.evidence || preview.outcomeEvidence) && <a href={preview.evidence || preview.outcomeEvidence} target="_blank" rel="noreferrer">Test evidence <ArrowRight size={15} /></a>}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>}
        </div>
      </dialog>
    </section>
  );
}
