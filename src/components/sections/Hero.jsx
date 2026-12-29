import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { mergedCounts, openProof, resumePath } from "../../lib/proof-work";

// Motion animation variants for smooth sequential reveal
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.3,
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
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden pt-20 sm:pt-28 pb-6 sm:pb-8 select-none bg-black text-white"
    >
      {/* =========================================================================
          ATMOSPHERIC WORKSPACE BACKGROUND
          Smoothly blended dark background on the left for maximum hero card contrast;
          100% luminous, crystal-clear workspace scene on the right
          ========================================================================= */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="workspace-depth">
        <img
          src="/hero-workspace.webp"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="workspace-image w-full h-full object-cover object-center opacity-100"
        />

        </div>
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
          initial={reduced ? false : "hidden"}
          animate="visible"
          className="hero-intro max-w-xl lg:max-w-2xl flex flex-col items-start text-left space-y-4 sm:space-y-6"
        >
          {/* Open, Minimalist & Unboxed Status Line */}
          <motion.div variants={itemVariants} className="pt-1">
            <div className="flex flex-col items-start gap-2">
              <span className="text-xs sm:text-sm font-semibold tracking-tight text-zinc-200">
                SWE Intern @ RayTrace · CNCF &amp; Grafana Contributor ({mergedCounts.cncf} merged PRs) · B.Tech CSE ’29
              </span>
              <div className="inline-flex items-center gap-1.5 ml-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                <span className="text-[10px] sm:text-[11px] font-mono font-semibold tracking-wider text-emerald-300 uppercase ">
                  OPEN TO SUMMER 2027 SWE / AI AGENT ROLES
                </span>
              </div>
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
              I build and test software for AI agent infrastructure, observability and web applications.
            </p>
          </motion.div>

          {/* Call-to-Action Buttons */}
          <motion.div variants={itemVariants} className="hero-actions flex flex-row items-center gap-2.5 sm:gap-3.5 pt-1 w-full sm:w-auto">
            <motion.a
              href={resumePath}
              download="Sautrik_Roy_Resume.pdf"
              className="hero-action group flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl font-semibold text-white bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 shadow-[0_0_25px_rgba(37,99,235,0.6)] hover:shadow-[0_0_35px_rgba(37,99,235,0.9)] transition-colors text-xs sm:text-base text-center"
            >
              <span>Download Résumé</span>
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </motion.a>

            <motion.button
              type="button"
              onClick={() => openProof("overview")}
              className="hero-action group flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl font-semibold text-zinc-200 bg-slate-950/70 hover:bg-slate-900/90 border border-white/10 hover:border-white/25  shadow-lg transition-colors text-xs sm:text-base text-center"
            >
              <span>See Merged Work</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-400 group-hover:text-white transition-colors" />
            </motion.button>
          </motion.div>

        </motion.div>
      </div>

      {/* =========================================================================
          BOTTOM META BAR (Scroll to Explore & Location)
          ========================================================================= */}
      <motion.div
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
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
