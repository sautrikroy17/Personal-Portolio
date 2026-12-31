import { createElement } from "react";
import { ArrowUpRight, GitPullRequest, GraduationCap, Layers3, ShieldCheck, Terminal, Trophy, Users } from "lucide-react";
import EngineeringLab from "./EngineeringLab";
import EngineeringNotes from "./EngineeringNotes";
import RecentWork from "./RecentWork";
import TraceReplay from "./TraceReplay";
import { mergedCounts, openProof, proofProjects } from "../../lib/proof-work";

const milestones = [
  {
    when: "Dec 2026 – Present",
    name: "RayTrace Inc.",
    role: "Software Engineering Intern",
    description: <><strong>Integrated Hermes Agent</strong> across the runtime, proxy and dashboard. Agent infrastructure, sandbox execution, data exports, security and observability.</>,
    tags: ["Python", "TypeScript", "Linux", "gVisor"],
    href: "#proof-of-work",
    action: "Inspect engineering work",
    icon: Terminal,
    accent: "#67dcff",
  },
  {
    when: "2025 – Present",
    name: "Cloud Native Computing Foundation & Grafana",
    role: "Open-source contributor",
    description: <><strong>Kubernetes scaling support, regression tests and trace fixture migrations.</strong> Contributions to Headlamp, Grafana Scenes, Prometheus, Jaeger UI and OpenTelemetry JS.</>,
    tags: ["Grafana", "Prometheus", "Jaeger", "OpenTelemetry"],
    href: "#proof-of-work",
    action: "Explore CNCF contributions",
    icon: Layers3,
    accent: "#c6a5ff",
  },
  {
    when: "Jan 2025 – Present",
    name: "Microsoft Learn Student Ambassadors",
    role: "Student ambassador",
    description: <><strong>Led 4+ workshops</strong> on Azure, Docker and GitHub Actions for <strong>200+ students</strong> and mentored <strong>50+ peers</strong>.</>,
    tags: ["Azure Fundamentals", "Developer tools", "Mentorship"],
    href: "/resume.pdf",
    action: "View résumé",
    icon: Users,
    accent: "#82b9ff",
  },
  {
    when: "Aug 2025 – May 2029",
    name: "SRM Institute of Science and Technology",
    role: "B.Tech · Computer Science and Engineering",
    description: <><strong>Studying algorithms, operating systems,</strong> databases, networking and software engineering.</>,
    tags: ["Chennai", "Expected graduation May 2029"],
    href: "#about",
    action: "About me",
    icon: GraduationCap,
    accent: "#8ce5cf",
  },
];

const achievements = [
  { get value() { return String(mergedCounts.raytrace + mergedCounts.evals); }, label: "Merged pull requests", detail: "RayTrace and raytrace-evals", href: "#proof-of-work", icon: GitPullRequest },
  { value: "v9.5.0", label: "Grafana Scenes", detail: "Sole author credited in the release", href: "#proof-of-work", icon: ShieldCheck },
  { value: "Top 100", label: "Smart India Hackathon", detail: "SRM IST internal round · Sentinel", href: "#project-sentinel", icon: Trophy },
];

export default function Experience() {
  return (
    <section id="experience" className="experience-section relative overflow-hidden bg-black text-white">
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <img
          src="/experience-journey.webp"
          alt=""
          width="1920"
          height="1071"
          loading="lazy"
          decoding="async"
          className="section-backdrop w-full h-full object-cover object-center opacity-65"
        />
        <div className="absolute inset-0 experience-vignette" />
      </div>
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="experience-header" data-reveal-group>
          <p className="section-eyebrow">04 <span>/</span> Experience</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Open source &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-300">experience</span>
          </h2>
          <p>Selected contributions, milestones and the engineering evidence behind them.</p>
        </header>
        <div className="achievement-strip" data-reveal-group aria-label="Selected achievements">
          {achievements.map(({ value, label, detail, href, icon: Icon }, index) => (
            <a key={label} href={href} target={href.startsWith("https") ? "_blank" : undefined} rel={href.startsWith("https") ? "noreferrer" : undefined} onClick={href === "#proof-of-work" ? event => { event.preventDefault(); openProof(label === "Merged pull requests" ? "raytrace" : "grafana"); } : undefined} className="achievement-card" style={{ "--item-delay": index * 90 + "ms" }}>
              <div className="achievement-icon">{createElement(Icon, { size: 20, "aria-hidden": true })}<ArrowUpRight size={17} aria-hidden="true" /></div>
              <strong>{value}</strong>
              <h3>{label}</h3>
              <p>{detail}</p>
            </a>
          ))}
        </div>
        <RecentWork />
        <div id="proof-of-work" className="repo-proof" data-reveal-group>
          <header><h3>Merged work, by repository</h3><p>Open a project to see the problem, verified result and merged PR.</p></header>
          <div className="repo-proof-list">
            {proofProjects.map((project, index) => {
              const [count, ...details] = project.label.split(" · ");
              return (
                <button type="button" key={project.id} onClick={() => openProof(project.id)} style={{ "--repo-accent": project.accent, "--item-delay": index * 45 + "ms" }}>
                  <span className="repo-proof-dot" />
                  <span><strong>{project.name}</strong><small><b>{count}</b>{details.map(detail => " · " + detail).join("")}</small></span>
                  <ArrowUpRight size={17} />
                </button>
              );
            })}
          </div>
        </div>
        <div className="experience-journey">
          <header data-reveal><h3>Where I've worked and learned</h3><p>Experience across engineering, open source and developer communities.</p></header>
          <div className="career-timeline">
            {milestones.map(({ when, name, role, description, tags, href, action, icon: Icon, accent }) => (
              <article className="career-row" data-reveal key={name} style={{ "--career-accent": accent }}>
                <div className="career-date">{createElement(Icon, { size: 19, "aria-hidden": true })}<span>{when}</span></div>
                <div className="career-content">
                  <p className="career-role">{role}</p>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <div className="career-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <a href={href} target={href.startsWith("https") ? "_blank" : undefined} rel={href.startsWith("https") ? "noreferrer" : undefined}>{action} <ArrowUpRight size={15} /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
        <TraceReplay />
        <EngineeringNotes />
        <EngineeringLab />
        <a href="#contact" className="experience-next">Get in touch <ArrowUpRight size={17} /></a>
      </div>
    </section>
  );
}
