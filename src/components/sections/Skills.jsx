import { motion, LayoutGroup, useReducedMotion } from "framer-motion";
import { useSectionTab } from "../../hooks/useSectionTab";
import { navigateTabs } from "../../lib/portfolio-actions";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  CppIcon,
  JavaIcon,
  PythonIcon,
  JSIcon,
  TSIcon,
  ReactIcon,
  NextjsIcon,
  TailwindIcon,
  FramerMotionIcon,
  VueIcon,
  NodeIcon,
  ExpressIcon,
  GoIcon,
  MongoIcon,
  MySQLIcon,
  GeminiIcon,
  OpenAIIcon,
  NumpyIcon,
  PandasIcon,
  GitIcon,
  DockerIcon,
  ViteIcon,
  FigmaIcon,
  AWSIcon,
  LinuxIcon,
} from "../ui/TechIcons";

const stackCategories = [
  {
    name: "Languages",
    skills: [
      { name: "C++", icon: CppIcon },
      { name: "Java", icon: JavaIcon },
      { name: "Python", icon: PythonIcon },
      { name: "JavaScript", icon: JSIcon },
      { name: "TypeScript", icon: TSIcon },
    ],
  },
  {
    name: "Frontend",
    skills: [
      { name: "React", icon: ReactIcon },
      { name: "Next.js", icon: NextjsIcon },
      { name: "Tailwind CSS", icon: TailwindIcon },
      { name: "Framer Motion", icon: FramerMotionIcon },
      { name: "Vue", icon: VueIcon },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", icon: NodeIcon },
      { name: "Express", icon: ExpressIcon },
      { name: "C++", icon: CppIcon },
      { name: "Go", icon: GoIcon },
      { name: "MongoDB", icon: MongoIcon },
      { name: "MySQL", icon: MySQLIcon },
    ],
  },
  {
    name: "AI / Data",
    skills: [
      { name: "Gemini API", icon: GeminiIcon },
      { name: "AI Integrations", icon: OpenAIIcon },
      { name: "NumPy", icon: NumpyIcon },
      { name: "Pandas", icon: PandasIcon },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git", icon: GitIcon },
      { name: "Docker", icon: DockerIcon },
      { name: "Vite", icon: ViteIcon },
      { name: "Figma", icon: FigmaIcon },
      { name: "AWS", icon: AWSIcon },
      { name: "Linux", icon: LinuxIcon },
    ],
  },
];

const skillFilters = ["All", ...stackCategories.map(cat => cat.name)];
const skillKeys = ["all", "languages", "frontend", "backend", "ai-data", "tools"];

export default function Skills() {
  const [filterKey, selectFilter] = useSectionTab("skills", skillKeys);
  const selected = skillFilters[skillKeys.indexOf(filterKey)];
  const reduced = useReducedMotion();
  const categories = selected === "All" ? stackCategories : stackCategories.filter(cat => cat.name === selected);
  return (
    <section id="skills" className="relative min-h-screen pt-10 md:pt-14 pb-16 md:pb-24 overflow-hidden bg-black text-white">
      {/* =========================================================================
          ATMOSPHERIC WORKSPACE BACKGROUND
          Developer tech workstation with dual code monitors, terminal, keyboard & cyan ambient glow
          ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <picture>
          <source srcSet="/skills-workspace.webp" type="image/webp" />
          <img
            src="/skills-workspace.jpg"
            width="1376"
            height="768"
            alt="Skills Tech Workspace Studio"
            className="section-backdrop w-full h-full object-cover object-[center_top] opacity-80 md:opacity-[0.74]"
            loading="lazy"
          />
        </picture>

        {/* Mobile atmospheric contrast overlay: ensures crisp text readability while preserving the desk & monitor glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/90 sm:hidden pointer-events-none z-[1]" />

        {/* Seamless top blend with Projects section - perfectly connects the developer studio journey */}
        <div className="absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-black via-black/85 md:via-black/90 to-transparent z-10 pointer-events-none" />

        {/* Left vignette for maximum typography readability */}
        <div className="absolute inset-y-0 left-0 w-full sm:w-2/3 lg:w-[48%] bg-gradient-to-r from-black via-black/85 md:via-black/90 to-transparent z-10 pointer-events-none" />

        {/* Bottom fade into Experience section */}
        <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-black via-black/85 md:via-black/90 to-transparent z-10 pointer-events-none" />

        {/* Subtle atmospheric ambient glow */}
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* =========================================================================
            3-COLUMN MAIN LAYOUT (Header / 5 Stack Categories / 2 Right Bento Cards)
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
          {/* -------------------------------------------------------------
              LEFT COLUMN: Title, Subtitle, Motto & Vertical Keywords
              ------------------------------------------------------------- */}
          <div className="lg:col-span-3 flex flex-col justify-between pt-2">
            <div>
              {/* Section Tracker Label: 03 / STACK */}
              <div className="group inline-flex items-center gap-2.5 mb-5 cursor-default transition-all duration-300">
                <span className="font-mono text-xs sm:text-sm font-bold tracking-widest text-sky-400  group-hover:text-sky-300  transition-all duration-300">
                  03
                </span>
                <span className="font-mono text-xs sm:text-sm font-medium tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors duration-300">
                  /
                </span>
                <span className="font-mono text-xs sm:text-sm font-bold tracking-widest text-white uppercase group-hover:text-white  transition-all duration-300">
                  STACK
                </span>
                <div className="w-10 sm:w-12 h-[1px] bg-zinc-700/80 ml-1 origin-left group-hover:scale-x-[1.33] group-hover:bg-sky-400 group-hover:shadow-[0_0_8px_#38bdf8a6] transition-all duration-300" />
              </div>

              {/* Main Headline */}
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-5 leading-[1.08]">
                Technical <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-500 to-cyan-400 ">
                  skills
                </span>
              </h2>

              {/* Subtitle */}
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                Languages, frameworks and tools used in my projects.
              </p>
            </div>
          </div>

          {/* -------------------------------------------------------------
              CENTER COLUMN: 5 Stack Categories in Stacked Glass Cards
              ------------------------------------------------------------- */}
          <div className="lg:col-span-9">
            <LayoutGroup id="skill-categories">
              <div className="skill-tabs" role="group" aria-label="Filter technical skills" onKeyDown={navigateTabs}>
                {skillFilters.map((category, index) => (
                  <button key={category} type="button" aria-pressed={category === selected} onClick={() => selectFilter(skillKeys[index])}>
                    {category === selected && <motion.span layoutId="skill-tab-active" className="skill-tab-active" transition={reduced ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }} />}
                    <span className="skill-tab-label">{category}</span>
                  </button>
                ))}
              </div>
            </LayoutGroup>
            <div className="skill-grid grid sm:grid-cols-2 gap-4" key={selected} data-filtered={selected !== "All"}>
            {categories.map((cat) => (
              <div
                key={cat.name}

                data-reveal-group


                className="pointer-surface relative rounded-2xl border border-white/10 bg-zinc-950/75  p-4 sm:p-5 hover:border-cyan-500/35 transition-all duration-300 group shadow-lg"
              >
                {/* Header row: Number + Name + Description */}
                <div className="mb-3">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                      {cat.name}
                    </h3>
                  </div>
                </div>

                {/* Tech icons row */}
                <div className="grid grid-cols-3 min-[400px]:grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-2.5 pt-1">
                  {cat.skills.map((skill, index) => {
                    const IconComponent = skill.icon;
                    return (
                      <div
                        key={skill.name}
                        style={{ "--item-delay": index * 45 + "ms" }}
                        className="skill-token flex flex-col items-center justify-center p-2 rounded-xl border border-white/5 bg-zinc-900/50 hover:bg-zinc-800/80 hover:border-cyan-500/40 hover:scale-105 transition-all duration-200 group/icon cursor-default shadow-sm min-h-[64px]"
                        title={skill.name}
                      >
                        <div className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center">
                          <IconComponent className="w-full h-full object-contain" />
                        </div>
                        <span className="text-[10px] sm:text-[11px] font-medium text-zinc-300 mt-1.5 text-center leading-tight">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
            </div>
          </div>

        </div>

        {/* =========================================================================
            BOTTOM METADATA BAR (Timeline Journey & 04 / EXPERIENCE ->)
            ========================================================================= */}
        <div className="mt-14 md:mt-18 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Scroll to explore indicator */}
          <a
            href="#experience"
            className="group flex items-center gap-3 text-[11px] font-semibold tracking-widest uppercase hover:text-white transition-colors cursor-pointer"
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

          {/* Right: Section Pagination (04 / 06) & Experience Link */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-2.5 sm:gap-3 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-white whitespace-nowrap">04</span>
                <span className="text-zinc-600">/</span>
                <span className="text-zinc-500 whitespace-nowrap">06</span>
              </div>

              {/* Progress Line */}
              <div className="w-10 sm:w-12 h-[2px] bg-zinc-800 rounded-full overflow-hidden">
                <div className="w-4/6 h-full bg-blue-500 shadow-[0_0_8px_#3b82f6a6]" />
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-1 text-zinc-400">
                <a href="#projects" className="p-1 hover:text-white transition-colors" aria-label="Previous section">
                  <ChevronLeft className="w-4 h-4" />
                </a>
                <a href="#experience" className="p-1 hover:text-white transition-colors" aria-label="Next section">
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="w-[1px] h-4 bg-zinc-800 hidden sm:block" />

            <a
              href="#experience"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider group shrink-0 transition-all duration-300"
            >
              <span className="text-sky-400 group-hover:text-sky-300  transition-all">04</span>
              <span className="text-zinc-600">/</span>
              <span className="text-white  transition-all">EXPERIENCE</span>
              <ArrowRight className="w-3.5 h-3.5 text-sky-400 group-hover:translate-x-1 group-hover:text-sky-300 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
