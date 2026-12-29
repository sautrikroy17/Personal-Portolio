import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";

const contributionLinks = [
  {
    title: "RayTrace",
    role: "Software Engineering Intern",
    evidence: "144 merged pull requests",
    href: "#engineering-lab",
  },
  {
    title: "Grafana Scenes",
    role: "Open-source contributor",
    evidence: "Shipped in v9.5.0",
    href: "https://github.com/grafana/scenes/releases/tag/v9.5.0",
  },
];

// Motion animation variants for smooth sequential reveal
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Hero() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 245, damping: 33 });
  const y = useSpring(pointerY, { stiffness: 245, damping: 33 });
  const { scrollY } = useScroll();
  const depth = useTransform(scrollY, [0, 900], [0, 64]);
  const reduced = useReducedMotion();

  function move(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 30);
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 20);
  }

  return (
    <section
      id="top"
      onPointerMove={move}
      onPointerLeave={() => { pointerX.set(0); pointerY.set(0); }}
      className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden pt-20 sm:pt-28 pb-6 sm:pb-8 select-none bg-black text-white"
    >
      {/* =========================================================================
          ATMOSPHERIC WORKSPACE BACKGROUND
          Smoothly blended dark background on the left for maximum hero card contrast;
          100% luminous, crystal-clear workspace scene on the right
          ========================================================================= */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div className="workspace-depth" style={reduced ? undefined : { y: depth }}>
        <motion.img
          src="/hero-workspace.webp"
          alt=""
          style={reduced ? undefined : { x, y }}
          fetchPriority="high"
          decoding="async"
          className="workspace-image w-full h-full object-cover object-center opacity-100"
        />

        </motion.div>
        <div className="workspace-light" aria-hidden="true" />
        {/* Mobile atmospheric contrast overlay: ensures crisp text readability while preserving the desk & monitor glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/90 sm:hidden pointer-events-none z-[1]" />

        {/* Seamless bottom edge blend into About section */}
        <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-black via-black/85 to-transparent pointer-events-none z-10" />
      </div>

      {/* =========================================================================
          MAIN HERO CONTENT (Left Column)
          Positioned directly over the deep dark velvety left half for 10/10 contrast
          ========================================================================= */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-10 lg:px-12 flex-1 flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="hero-intro max-w-xl lg:max-w-2xl flex flex-col items-start text-left space-y-4 sm:space-y-6"
        >
          {/* Open, Minimalist & Unboxed Status Line */}
          <motion.div variants={itemVariants} className="pt-1">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-xs sm:text-[13px] font-mono font-bold tracking-[0.16em] text-white uppercase">
                SOFTWARE ENGINEER · B.TECH CSE
              </span>
              <div className="inline-flex items-center gap-1.5 ml-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.75)] shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-mono font-semibold tracking-wider text-cyan-400 uppercase ">
                  SUMMER 2027 INTERNSHIPS
                </span>
              </div>
              <div className="hidden sm:block h-[1px] w-12 bg-gradient-to-r from-cyan-400/50 to-transparent ml-1" />
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.div variants={itemVariants}>
            <h1 className="text-3xl min-[400px]:text-4xl sm:text-6xl md:text-7xl lg:text-[78px] font-extrabold tracking-[-0.035em] text-white leading-[1.08]">
              Sautrik{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400  font-display">
                Roy
              </span>
            </h1>
          </motion.div>

          {/* Sub-headline description */}
          <motion.div variants={itemVariants}>
            <p className="text-sm sm:text-base md:text-lg text-zinc-300 font-normal leading-relaxed max-w-xl ">
              I work on AI agent infrastructure, observability and web applications. Currently interning at RayTrace and contributing to open source.
            </p>
          </motion.div>

          {/* Call-to-Action Buttons */}
          <motion.div variants={itemVariants} className="hero-actions flex flex-row items-center gap-2.5 sm:gap-3.5 pt-1 w-full sm:w-auto">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl font-semibold text-white bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 shadow-[0_0_25px_rgba(37,99,235,0.6)] hover:shadow-[0_0_35px_rgba(37,99,235,0.9)] transition-colors text-xs sm:text-base text-center"
            >
              <span>View My Work</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl font-semibold text-zinc-200 bg-slate-950/70 hover:bg-slate-900/90 border border-white/10 hover:border-white/25  shadow-lg transition-colors text-xs sm:text-base text-center"
            >
              <span>Get in Touch</span>
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400 group-hover:text-white transition-colors" />
            </motion.a>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-contributions" aria-label="Selected engineering contributions">
            {contributionLinks.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="hero-contribution"
                target={item.href.startsWith("https:") ? "_blank" : undefined}
                rel={item.href.startsWith("https:") ? "noreferrer" : undefined}
              >
                <div>
                  <p className="hero-contribution-role">{item.role}</p>
                  <strong>{item.title}</strong>
                  <p className="hero-contribution-evidence">{item.evidence}</p>
                </div>
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* =========================================================================
          BOTTOM META BAR (Scroll to Explore & Location)
          ========================================================================= */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-10 lg:px-12 pt-4 sm:pt-8 flex items-center justify-between text-zinc-300"
      >
        {/* Scroll Indicator (Left) */}
        <a
          href="#about"
          className="group flex items-center gap-2.5 text-[11px] font-semibold tracking-widest uppercase hover:text-white transition-colors cursor-pointer"
        >
          {/* Animated Mouse Icon */}
          <div className="w-4 h-6 rounded-full border border-zinc-300/60 group-hover:border-blue-400 flex items-start justify-center p-1 transition-colors">

              <div
              className="w-1 h-1.5 rounded-full bg-zinc-400 group-hover:bg-blue-400"
            />
          </div>
          <span>SCROLL TO EXPLORE</span>
          <div className="w-8 h-[1px] bg-zinc-300/40 group-hover:bg-blue-400 transition-colors duration-200" />
        </a>

        {/* Location Indicator (Right) */}
        <div className="flex items-center gap-1.5 text-[12px] font-medium text-zinc-300/90">
          <MapPin className="w-3.5 h-3.5 text-blue-400" />
          <span>Chennai, India</span>
        </div>
      </motion.div>
    </section>
  );
}
