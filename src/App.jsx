import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  Command,
  Download,
  FileText,
  GitBranch,
  Mail,
  MapPin,
  Menu,
  Terminal,
  X,
} from "lucide-react";
import "./portfolio.css";

const OrbitalScene = lazy(() => import("./components/ui/OrbitalScene"));

const github = "https://github.com/sautrikroy17";
const raytrace = "https://github.com/RayTrace-Inc/RayTrace/pull/";
const links = {
  resume: "/resume.pdf",
  email: "mailto:sautrikroy2006@gmail.com",
  github,
  linkedin: "https://www.linkedin.com/in/sautrik-roy-1779r/",
};
const nav = [
  ["#work", "Work"],
  ["#opensource", "Open source"],
  ["#projects", "Projects"],
  ["#skills", "Skills"],
  ["#contact", "Contact"],
];
const contributions = [
  {
    name: "Grafana Scenes",
    detail:
      "Fixed field configuration loss and stale caching during plugin changes.",
    badge: "v9.5.0 · Sole credited author",
    url: "https://github.com/grafana/scenes/releases/tag/v9.5.0",
    pr: "https://github.com/grafana/scenes/pull/1736",
    mark: "G",
    color: "#ff9847",
  },
  {
    name: "Prometheus",
    detail: "Fixed keyboard selection behavior and added regression coverage.",
    badge: "Merged PR #20811",
    url: "https://github.com/prometheus/prometheus/pull/20811",
    mark: "P",
    color: "#ff7957",
  },
  {
    name: "Jaeger UI",
    detail: "Migrated trace, timeline and trace-diff fixtures to OTLP.",
    badge: "3 merged PRs",
    url: "https://github.com/jaegertracing/jaeger-ui/pull/4972",
    mark: "J",
    color: "#75d5ee",
  },
  {
    name: "OpenTelemetry JS",
    detail: "Added custom trace and span ID generation to the Node.js SDK.",
    badge: "276 SDK tests passed",
    url: "https://github.com/open-telemetry/opentelemetry-js/pull/7461",
    mark: "O",
    color: "#b4eaff",
  },
];
const fixes = [
  {
    name: "Hermes Agent",
    metric: "70",
    unit: "targeted tests passed",
    description:
      "Integrated agent sandbox, host launcher, API proxy routing and tool-call classification. 26 Node.js and 44 Python tests passed.",
    link: raytrace + "481",
    tag: "Feature engineering",
  },
  {
    name: "SQLite export",
    metric: "2,002",
    unit: "tool calls exported",
    description:
      "Prevented silent export truncation and verified every tool call in a disposable SQLite CLI regression fixture.",
    link: raytrace + "1006",
    tag: "Data integrity",
  },
  {
    name: "Secret redaction",
    metric: "612",
    unit: "redaction tests passed",
    description:
      "Corrected escaped quote and backslash handling in sensitive command arguments.",
    link: raytrace + "952",
    tag: "Security",
  },
  {
    name: "Linux exit tracking",
    metric: "12/12",
    unit: "validation cases matched",
    description:
      "Improved correct exit attribution from 0/12 to 12/12 cases across E2B and Modal.",
    link: raytrace + "991",
    tag: "Runtime reliability",
  },
];
const projects = [
  {
    name: "Sentinel",
    type: "Secure telemedicine",
    image: "/sentinel-preview.webp",
    colors: "#62e6ca",
    stack: ["React", "Node.js", "Supabase", "WebRTC"],
    description:
      "A wellbeing and telemedicine platform with secure consultations, offline synchronization and account-isolated data.",
    proof:
      "IndexedDB integration tests verify that failed writes stay queued and cannot replay under another account.",
    status: "SIH 2026 · SRM IST internal Top 100",
    repo: github + "/Sentinel_SIH",
    demo: "https://sentinelsfrontend.onrender.com",
    evidence:
      github +
      "/Sentinel_SIH/blob/894ad5b53466288c3b791e297c436ec86f998553/client/tests/offline.integration.test.js#L32-L54",
    architecture: ["Web client", "Offline queue", "Supabase / WebRTC"],
  },
  {
    name: "LegacyLens 2.0",
    type: "Natural language database interface",
    image: "/legacy-lens-preview.webp",
    colors: "#a8a1ff",
    stack: ["TypeScript", "Next.js", "MySQL", "MongoDB", "SQLite"],
    description:
      "Explore database schemas and execute read-only queries through a natural language interface.",
    proof:
      "Database integration tests verify successful reads and rejection of writes across MySQL, MongoDB and SQLite.",
    status: "Database integration tested",
    repo: github + "/LegacyLens-2.O",
    demo: "https://legacy-lens-beta.vercel.app/",
    evidence:
      github +
      "/LegacyLens-2.O/blob/391dadc67484407d7127e1b81d8fb75e0e4f93de/tests/routes.test.ts#L14-L54",
    architecture: ["Natural language", "Query policy", "Database adapters"],
  },
  {
    name: "Loop Beyond Limits",
    type: "Full-stack music streaming",
    image: "/loop-preview.webp",
    colors: "#ffb76c",
    stack: ["React", "TypeScript", "TanStack Start", "Supabase"],
    description:
      "A responsive music experience with synchronized playback and queue management across devices.",
    proof:
      "Regression tests verify stale events are ignored after account switches and local queue edits broadcast after simulated remote updates. PWA icon assets reduced 90.4%.",
    status: "90.4% smaller PWA icon assets",
    repo: github + "/Loop-Beyond-Limits",
    demo: "https://loop-feel.vercel.app",
    evidence:
      github +
      "/Loop-Beyond-Limits/blob/8b15be4452dfe2127d21967e128e37fc974fae3f/docs/verification.md",
    architecture: ["Player state", "Sync transport", "Remote devices"],
  },
  {
    name: "Quizzify",
    type: "AI-powered learning",
    image: "/quizzify-preview.webp",
    colors: "#6fbcff",
    stack: ["Next.js", "C++", "Gemini AI"],
    description:
      "An AI-assisted study tool that generates quizzes from documents.",
    proof:
      "Explore the live tool and source to see the quiz-generation workflow.",
    status: "Interactive learning app",
    repo: github + "/Quizzify",
    demo: "https://quizzify-ai.vercel.app",
    evidence: github + "/Quizzify",
    architecture: ["Document input", "AI generation", "Interactive quiz"],
  },
];
const skills = [
  {
    group: "Languages",
    items: ["TypeScript", "Python", "JavaScript", "C++", "C", "Java", "SQL"],
    color: "#93ceff",
  },
  {
    group: "Backend & systems",
    items: [
      "Linux",
      "Node.js",
      "Express.js",
      "REST APIs",
      "WebSockets",
      "gVisor",
    ],
    color: "#75dec5",
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "TanStack Start", "PWA"],
    color: "#b9a9ff",
  },
  {
    group: "Data & infrastructure",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQLite",
      "Supabase",
      "Docker",
      "Azure",
      "OpenTelemetry",
    ],
    color: "#ffbd82",
  },
  {
    group: "Quality & delivery",
    items: ["Vitest", "Jest", "Playwright", "Git", "GitHub Actions", "CI/CD"],
    color: "#f2d99c",
  },
];
const stages = [
  {
    label: "Hermes Agent",
    heading: "Agent invocation",
    detail:
      "The host launcher prepares an isolated configuration and starts the agent using the managed provider.",
    icon: "01",
  },
  {
    label: "Sandbox",
    heading: "Isolated runtime",
    detail:
      "A dedicated virtual environment and isolated agent home keep execution and configuration separate.",
    icon: "02",
  },
  {
    label: "API bridge",
    heading: "Managed proxy route",
    detail:
      "The bridge relays supported API calls to the host proxy with the session context attached.",
    icon: "03",
  },
  {
    label: "RayTrace",
    heading: "Observable tool calls",
    detail:
      "Normalized and classified tool calls are visible in the dashboard alongside session traces.",
    icon: "04",
  },
];
const notes = [
  {
    title: "Making Hermes Agent observable",
    href: raytrace + "481",
    summary:
      "How a managed runtime connects an agent to the host proxy and classifies the resulting tool calls.",
    detail:
      "The integration brings together an isolated sandbox environment, a host launcher, and a bridge that preserves session context. The PR includes real-proxy integration coverage and a live trace through the dashboard.",
  },
  {
    title: "Keeping Grafana panel migrations reliable",
    href: contributions[0].pr,
    summary:
      "Why plugin migration has to update both panel configuration and the cached rendering data.",
    detail:
      "When a plugin modifies field configuration during a type change, the update now survives migration and invalidates any cache created while the plugin was loading. The regression covers the timing that exposed the bug.",
  },
  {
    title: "Testing real-time playback races",
    href: projects[2].evidence,
    summary:
      "How a simulated transport makes account-switch and remote-state races reproducible.",
    detail:
      "The fixture asserts that an event from a previous account is ignored and a local queue edit still broadcasts after a remote update. The simulation keeps the timing reproducible across runs.",
  },
];
const commands = [
  ...nav.map(([href, title]) => ({
    title,
    href,
    description: "Jump to section",
  })),
  { title: "Download resume", href: links.resume, description: "Latest PDF" },
  { title: "GitHub profile", href: github, description: "Open source work" },
  { title: "Email Sautrik", href: links.email, description: "Get in touch" },
];

function External({ href, children, className = "", ...props }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...props}
    >
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

function Reveal({ children, className = "", delay = 0, id }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      id={id}
      className={className}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Magnet({ children, className = "", ...props }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  function move(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const box = ref.current.getBoundingClientRect();
    ref.current.style.setProperty(
      "--mx",
      (event.clientX - box.left - box.width / 2) * 0.12 + "px",
    );
    ref.current.style.setProperty(
      "--my",
      (event.clientY - box.top - box.height / 2) * 0.15 + "px",
    );
  }
  function reset() {
    ref.current.style.setProperty("--mx", "0px");
    ref.current.style.setProperty("--my", "0px");
  }
  return (
    <a
      ref={ref}
      onPointerMove={move}
      onPointerLeave={reset}
      className={"magnet " + className}
      {...props}
    >
      {children}
    </a>
  );
}

function Overlay({ children, onClose, title }) {
  const ref = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const root = ref.current;
    (
      root?.querySelector("[data-autofocus]") ||
      root?.querySelector("button,input,a")
    )?.focus();
    const handler = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab" && root) {
        const items = [
          ...root.querySelectorAll(
            'button:not([disabled]),a[href],input,textarea,[tabindex="0"]',
          ),
        ];
        if (!items.length) return;
        if (event.shiftKey && document.activeElement === items[0]) {
          event.preventDefault();
          items.at(-1).focus();
        } else if (!event.shiftKey && document.activeElement === items.at(-1)) {
          event.preventDefault();
          items[0].focus();
        }
      }
    };
    document.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener("keydown", handler);
      previous?.focus();
    };
  }, [onClose]);
  return (
    <motion.div
      className="overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="dialog"
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Portfolio() {
  const [active, setActive] = useState("#top");
  const [command, setCommand] = useState(false);
  const [query, setQuery] = useState("");
  const [commandIndex, setCommandIndex] = useState(0);
  const [release, setRelease] = useState(null);
  const [selected, setSelected] = useState(null);
  const [stage, setStage] = useState(0);
  const [skillGroup, setSkillGroup] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [terminal, setTerminal] = useState(false);
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalOutput, setTerminalOutput] = useState([
    "Welcome. Type help to explore.",
  ]);
  const closeCommand = useCallback(() => setCommand(false), []);
  const closeProject = useCallback(() => setSelected(null), []);
  const closeTerminal = useCallback(() => setTerminal(false), []);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });
  const heroY = useTransform(
    scrollYProgress,
    [0, 0.18],
    [0, reduced ? 0 : 100],
  );
  const heroOpacity = useTransform(scrollYProgress, [0, 0.19], [1, 0.3]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive("#" + entry.target.id);
        });
      },
      { rootMargin: "-24% 0px -52% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const handler = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSelected(null);
        setTerminal(false);
        setMobileMenu(false);
        setCommand((v) => !v);
        setQuery("");
        setCommandIndex(0);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
  function openCommand() {
    setQuery("");
    setCommandIndex(0);
    setMobileMenu(false);
    setCommand(true);
  }
  async function refreshRelease() {
    setRelease({ state: "loading" });
    try {
      const response = await fetch(
        "https://api.github.com/repos/grafana/scenes/releases/tags/v9.5.0",
        { signal: AbortSignal.timeout(5000) },
      );
      if (!response.ok) throw new Error("Release lookup unavailable");
      const data = await response.json();
      if (data.tag_name !== "v9.5.0" || !data.published_at)
        throw new Error("Unexpected release");
      const date = new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
        timeZone: "UTC",
      }).format(new Date(data.published_at));
      setRelease({ state: "live", date });
    } catch {
      setRelease({ state: "cached", date: "Dec 28, 2026" });
    }
  }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("sautrikroy2006@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = links.email;
    }
  }
  function runTerminal(e) {
    e.preventDefault();
    const input = terminalInput.trim().toLowerCase();
    setTerminalInput("");
    if (!input) return;
    if (input === "clear") {
      setTerminalOutput([]);
      return;
    }
    const results = {
      help: "Commands: about, experience, projects, skills, resume, github, contact, clear",
      about: "Sautrik Roy · SRM IST · B.Tech CSE · May 2029",
      experience: "RayTrace · 144 merged PRs · Grafana Scenes v9.5.0",
      projects: "Sentinel · LegacyLens · Loop · Quizzify",
      skills: "TypeScript · Python · Linux · React · SQL · Docker",
      resume: "Opening the latest resume…",
      github: "Opening GitHub…",
      contact: "sautrikroy2006@gmail.com",
    };
    setTerminalOutput((prev) =>
      [
        ...prev,
        "› " + input,
        results[input] || "Command not found. Try help.",
      ].slice(-12),
    );
    if (input === "resume" || input === "github")
      window.open(
        input === "resume" ? links.resume : github,
        "_blank",
        "noopener,noreferrer",
      );
  }
  const filtered = commands.filter((item) =>
    (item.title + " " + item.description)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  function handleCommandKey(event) {
    if (!filtered.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const offset = event.key === "ArrowDown" ? 1 : -1;
      setCommandIndex(
        (commandIndex + offset + filtered.length) % filtered.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      document.getElementById("command-result-" + commandIndex)?.click();
    }
  }
  return (
    <div className="site-shell">
      <a className="skip-link" href="#work">
        Skip to work
      </a>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <header className="nav-wrap">
        <nav className="nav-inner" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Sautrik Roy home">
            SR<span>.</span>
          </a>
          <div className="desktop-nav">
            {nav.map(([href, label]) => (
              <a
                key={href}
                className={active === href ? "active" : ""}
                href={href}
              >
                {label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <button
              className="icon-button search-button"
              onClick={openCommand}
              aria-label="Open command menu"
            >
              <Command size={16} />
              <span> K</span>
            </button>
            <a
              className="resume-btn"
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume <ArrowUpRight size={14} />
            </a>
            <button
              className="icon-button menu-button"
              aria-expanded={mobileMenu}
              aria-label="Toggle menu"
              onClick={() => setMobileMenu((v) => !v)}
            >
              {mobileMenu ? <X /> : <Menu />}
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              className="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
            >
              {nav.map(([href, label]) => (
                <a key={href} href={href} onClick={() => setMobileMenu(false)}>
                  {label}
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <main>
        <section className="hero" id="top">
          <div className="hero-grid" aria-hidden="true" />
          <motion.div
            className="hero-art"
            style={{ y: heroY, opacity: heroOpacity }}
          >
            <div className="orb-frame">
              <Suspense fallback={null}>
                <OrbitalScene />
              </Suspense>
              <div className="orb-center">
                <span>
                  SR<span>.</span>
                </span>
                <small>
                  SOFTWARE
                  <br />
                  ENGINEERING
                </small>
              </div>
              <div className="orb-label top">01 / SYSTEMS</div>
              <div className="orb-label bottom">02 / OPEN SOURCE</div>
            </div>
          </motion.div>
          <div className="container hero-content">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="availability">
                <span /> Available for Summer 2027 internships
              </div>
              <p className="hero-eyebrow">
                SOFTWARE ENGINEERING · AI INFRASTRUCTURE
              </p>
            </motion.div>
            <h1 className="hero-title" aria-label="Sautrik Roy">
              {["Sautrik", "Roy."].map((word, i) => (
                <span key={word} className="word-mask">
                  <motion.span
                    aria-hidden="true"
                    initial={reduced ? false : { y: "105%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: i * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={i ? "accent-title" : ""}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p
              className="hero-description"
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.65 }}
            >
              Building reliable software, intelligent systems and the tools that
              make them observable.
            </motion.p>
            <motion.div
              className="hero-meta"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              <span>
                <MapPin size={15} /> Chennai, India
              </span>
              <span>SRM IST · Class of 2029</span>
            </motion.div>
            <div className="hero-actions">
              <Magnet href="#work" className="button primary">
                Explore my work <ArrowRight size={18} />
              </Magnet>
              <Magnet
                href={links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="button secondary"
              >
                Resume <Download size={17} />
              </Magnet>
            </div>
            <div className="hero-stats">
              <a href="#work">
                <strong>144</strong>
                <span>Merged PRs at RayTrace</span>
              </a>
              <a href="#opensource">
                <strong>v9.5.0</strong>
                <span>Grafana release author</span>
              </a>
              <a href="#skills">
                <strong>8.77</strong>
                <span>CGPA / 10</span>
              </a>
            </div>
          </div>
          <a
            className="scroll-cue"
            href="#work"
            aria-label="Scroll to experience"
          >
            <ArrowDown size={19} />
          </a>
        </section>
        <section id="work" className="section container">
          <span id="experience" />
          <Reveal className="section-header">
            <div>
              <p className="eyebrow">
                <span /> Professional experience
              </p>
              <h2>
                Engineering
                <br />
                <em>in practice.</em>
              </h2>
            </div>
            <p>
              RayTrace software engineering intern, working on agent runtimes,
              security, observability and reliability.
            </p>
          </Reveal>
          <Reveal className="work-board">
            <div className="work-top">
              <div>
                <span className="pill">
                  <span /> RayTrace Inc.
                </span>
                <h3>Hermes Agent integration</h3>
                <p>
                  End-to-end support across host, sandbox and proxy
                  infrastructure.
                </p>
              </div>
              <External href={raytrace + "481"} className="plain-link">
                Merged PR #481
              </External>
            </div>
            <div
              className="pipeline"
              role="group"
              aria-label="Hermes Agent architecture"
            >
              <div aria-hidden="true" className="pipeline-beam">
                <div key={stage} style={{ "--stage": stage }} />
              </div>
              {stages.map((item, i) => (
                <button
                  key={item.label}
                  className={"pipeline-node " + (stage === i ? "selected" : "")}
                  onClick={() => setStage(i)}
                  aria-pressed={stage === i}
                >
                  <span className="node-num">{item.icon}</span>
                  <strong>{item.label}</strong>
                  <span className="node-indicator" />
                </button>
              ))}
            </div>
            <div className="pipeline-detail">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage}
                  initial={reduced ? false : { opacity: 0, y: 7 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -7 }}
                  transition={{ duration: 0.2 }}
                >
                  <h4>{stages[stage].heading}</h4>
                  <p>{stages[stage].detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
          <div className="fix-grid">
            {fixes.map((fix, i) => (
              <Reveal key={fix.name} delay={i * 0.045}>
                <article className="fix-card spotlight">
                  <div className="card-top">
                    <span>{fix.tag}</span>
                    <External
                      href={fix.link}
                      aria-label={"View " + fix.name + " PR"}
                      className="small-external"
                    />
                  </div>
                  <h3>{fix.metric}</h3>
                  <p className="metric-label">{fix.unit}</p>
                  <h4>{fix.name}</h4>
                  <p>{fix.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
        <section id="opensource" className="section container">
          <Reveal className="section-header">
            <div>
              <p className="eyebrow">
                <span /> Open source
              </p>
              <h2>
                Built in
                <br />
                <em>the open.</em>
              </h2>
            </div>
            <p>
              Contributing to CNCF projects and Grafana, with public merged pull
              requests and release notes.
            </p>
          </Reveal>
          <div className="oss-layout">
            {contributions.map((item, i) => (
              <Reveal key={item.name} delay={i * 0.045}>
                <article
                  className={"oss-card " + (i === 0 ? "featured-oss" : "")}
                  style={{ "--item-color": item.color }}
                >
                  <div className="oss-mark" aria-hidden="true">
                    {item.mark}
                  </div>
                  <div>
                    <div className="oss-badge">{item.badge}</div>
                    <h3>{item.name}</h3>
                    <p>{item.detail}</p>
                    <div className="inline-links">
                      <External href={item.url} className="plain-link">
                        {i === 0 ? "Release notes" : "Merged PR"}
                      </External>
                      {item.pr && (
                        <External href={item.pr} className="plain-link">
                          Code changes
                        </External>
                      )}
                    </div>
                    {i === 0 && (
                      <div className="release-lookup">
                        <button
                          type="button"
                          className="text-button"
                          onClick={refreshRelease}
                          disabled={release?.state === "loading"}
                        >
                          Check release on GitHub <ArrowUpRight size={14} />
                        </button>
                        <span role="status">
                          {release?.state === "loading"
                            ? "Checking…"
                            : release?.date
                              ? "Published " +
                                release.date +
                                (release.state === "cached"
                                  ? " · cached"
                                  : " · verified live")
                              : ""}
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="engineering-notes">
            <h3>Engineering notes</h3>
            <div>
              {notes.map((note) => (
                <details key={note.title}>
                  <summary>
                    <span>
                      {note.title}
                      <small>{note.summary}</small>
                    </span>
                    <ChevronRight size={17} />
                  </summary>
                  <p>{note.detail}</p>
                  <External href={note.href} className="plain-link">
                    Read the evidence
                  </External>
                </details>
              ))}
            </div>
          </Reveal>
        </section>
        <section id="projects" className="section container">
          <Reveal className="section-header">
            <div>
              <p className="eyebrow">
                <span /> Selected projects
              </p>
              <h2>
                Ideas turned
                <br />
                <em>into software.</em>
              </h2>
            </div>
            <p>
              Explore the projects, architecture and verified behavior behind
              each build.
            </p>
          </Reveal>
          <div className="project-grid" aria-label="Project gallery">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={(i % 2) * 0.08}>
                <article
                  className="project-card"
                  style={{ "--project-color": p.colors }}
                >
                  <button
                    className="project-image"
                    onClick={() => setSelected(p)}
                    aria-label={"Explore " + p.name}
                  >
                    <motion.img
                      layoutId={reduced ? undefined : p.image}
                      src={p.image}
                      loading="lazy"
                      decoding="async"
                      width="1280"
                      height="800"
                      alt={p.name + " application preview"}
                    />
                    <span className="image-overlay" />
                    <span className="project-open" aria-hidden="true">
                      <ArrowUpRight size={24} />
                    </span>
                  </button>
                  <div className="project-info">
                    <div className="project-type">{p.type}</div>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                    <div className="tags">
                      {p.stack.map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>
                    <div className="project-footer">
                      <button
                        className="text-button"
                        onClick={() => setSelected(p)}
                        aria-label={p.name + " case study"}
                      >
                        Case study <ArrowRight size={15} />
                      </button>
                      <External href={p.demo} className="plain-link">
                        Live demo
                      </External>
                      <External href={p.repo} className="plain-link">
                        Code
                      </External>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
        <section id="skills" className="section container">
          <Reveal className="section-header">
            <div>
              <p className="eyebrow">
                <span /> Technical skills
              </p>
              <h2>
                Curiosity
                <br />
                <em>in motion.</em>
              </h2>
            </div>
            <p>
              Explore my tools by engineering discipline, from application
              development to infrastructure and testing.
            </p>
          </Reveal>
          <Reveal className="skills-panel">
            <div
              className="skill-nav"
              role="group"
              aria-label="Skill categories"
            >
              {skills.map((s, i) => (
                <button
                  key={s.group}
                  onClick={() => setSkillGroup(i)}
                  aria-pressed={skillGroup === i}
                  className={skillGroup === i ? "active" : ""}
                >
                  <span style={{ background: s.color }} />
                  {s.group}
                  <ChevronRight size={15} />
                </button>
              ))}
            </div>
            <div
              className="skill-content"
              style={{ "--skill-color": skills[skillGroup].color }}
            >
              <div className="skill-orbit" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={skillGroup}
                  initial={reduced ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24 }}
                >
                  <p className="eyebrow">{skills[skillGroup].group}</p>
                  <div className="skill-cloud">
                    {skills[skillGroup].items.map((item, i) => (
                      <motion.span
                        key={item}
                        initial={reduced ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.025 }}
                        whileHover={reduced ? {} : { y: -4 }}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
          <Reveal className="about-strip" id="about">
            <img
              src="/sautrik-avatar.jpg"
              loading="lazy"
              alt="Sautrik Roy"
              width="104"
              height="104"
            />
            <div>
              <p className="eyebrow">A little more about me</p>
              <h3>Learning by building.</h3>
              <p>
                B.Tech CSE at SRM IST, graduating May 2029. Microsoft Learn
                Student Ambassador and AZ-900 certified. I’m interested in
                systems, observability, robust APIs and useful products.
              </p>
            </div>
            <a
              className="plain-link"
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              Full résumé <ArrowUpRight size={15} />
            </a>
          </Reveal>
        </section>
        <section id="contact" className="section contact-section container">
          <Reveal className="contact-card">
            <div>
              <p className="eyebrow">
                <span /> Get in touch
              </p>
              <h2>
                Let’s build
                <br />
                <em>something.</em>
              </h2>
              <p>
                Open to software engineering internships for Summer 2027,
                technical collaborations and open-source work.
              </p>
              <div className="hero-actions">
                <Magnet href={links.email} className="button primary">
                  <Mail size={18} /> Email me <ArrowUpRight size={16} />
                </Magnet>
                <button className="button secondary" onClick={copyEmail}>
                  {copied ? <CheckCircle2 size={17} /> : <FileText size={17} />}{" "}
                  {copied ? "Copied" : "Copy email"}
                </button>
              </div>
              <div className="inline-links">
                <External href={links.github} className="plain-link">
                  GitHub
                </External>
                <External href={links.linkedin} className="plain-link">
                  LinkedIn
                </External>
                <a className="plain-link" href={links.resume}>
                  Resume <Download size={15} />
                </a>
              </div>
            </div>
            <div className="contact-art" aria-hidden="true">
              <div className="contact-circle" />
              <div className="contact-circle second" />
              <div className="contact-globe" />
              <span>
                SR<span>.</span>
              </span>
              <div className="location-tag">
                <MapPin size={16} /> Chennai · India
              </div>
            </div>
          </Reveal>
          <button
            className="terminal-trigger"
            onClick={() => setTerminal(true)}
          >
            <Terminal size={18} /> Explore via terminal <ArrowRight size={16} />
          </button>
        </section>
      </main>
      <footer className="container footer">
        <a href="#top" className="brand">
          SR<span>.</span>
        </a>
        <p>Sautrik Roy · Software engineering portfolio</p>
        <a href="#top" className="plain-link">
          Back to top <ArrowUpRight size={15} />
        </a>
      </footer>
      <AnimatePresence>
        {command && (
          <Overlay title="Command palette" onClose={closeCommand}>
            <div className="dialog-head">
              <h2>Quick navigation</h2>
              <button
                className="icon-button"
                onClick={() => setCommand(false)}
                aria-label="Close command menu"
              >
                <X />
              </button>
            </div>
            <input
              className="command-input"
              data-autofocus
              placeholder="Search pages, resume or links"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCommandIndex(0);
              }}
              onKeyDown={handleCommandKey}
              aria-label="Search commands"
            />
            <div className="command-list">
              {filtered.length ? (
                filtered.map((item, i) => (
                  <a
                    key={item.title}
                    id={"command-result-" + i}
                    className={commandIndex === i ? "selected" : ""}
                    href={item.href}
                    onClick={closeCommand}
                  >
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.description}</small>
                    </div>
                    <ArrowUpRight size={17} />
                  </a>
                ))
              ) : (
                <p>No matching commands.</p>
              )}
            </div>
          </Overlay>
        )}
        {selected && (
          <Overlay title={selected.name + " case study"} onClose={closeProject}>
            <div className="dialog-head">
              <div>
                <p className="eyebrow">{selected.type}</p>
                <h2>{selected.name}</h2>
              </div>
              <button
                className="icon-button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
              >
                <X />
              </button>
            </div>
            <motion.img
              layoutId={reduced ? undefined : selected.image}
              className="dialog-image"
              src={selected.image}
              alt={selected.name + " application"}
            />
            <h3>Engineering overview</h3>
            <p>{selected.description}</p>
            <div className="dialog-pipeline">
              {selected.architecture.map((item, i) => (
                <div key={item}>
                  <span>{i + 1}</span>
                  {item}
                </div>
              ))}
            </div>
            <h3>Verification</h3>
            <p>{selected.proof}</p>
            <div className="dialog-actions">
              <External href={selected.evidence} className="button primary">
                Evidence
              </External>
              <External href={selected.repo} className="button secondary">
                Source
              </External>
              <External href={selected.demo} className="button secondary">
                Live demo
              </External>
            </div>
          </Overlay>
        )}
        {terminal && (
          <Overlay
            title="Interactive portfolio terminal"
            onClose={closeTerminal}
          >
            <div className="dialog-head">
              <h2>
                <Terminal size={20} /> Portfolio terminal
              </h2>
              <button
                className="icon-button"
                onClick={() => setTerminal(false)}
                aria-label="Close terminal"
              >
                <X />
              </button>
            </div>
            <div className="terminal-output" role="log" aria-live="polite">
              {terminalOutput.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
            <form className="terminal-form" onSubmit={runTerminal}>
              <span>›</span>
              <input
                data-autofocus
                aria-label="Terminal command"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="help"
                autoComplete="off"
              />
              <button className="text-button" type="submit">
                Run <ArrowRight size={15} />
              </button>
            </form>
          </Overlay>
        )}
      </AnimatePresence>
      <nav className="mobile-dock" aria-label="Quick mobile navigation">
        <a href="#work" className={active === "#work" ? "active" : ""}>
          <Code2 size={20} />
          <span>Work</span>
        </a>
        <a
          href="#opensource"
          className={active === "#opensource" ? "active" : ""}
        >
          <GitBranch size={20} />
          <span>OSS</span>
        </a>
        <a href="#projects" className={active === "#projects" ? "active" : ""}>
          <FileText size={20} />
          <span>Projects</span>
        </a>
        <button onClick={openCommand}>
          <Command size={20} />
          <span>Explore</span>
        </button>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Portfolio />
    </MotionConfig>
  );
}
