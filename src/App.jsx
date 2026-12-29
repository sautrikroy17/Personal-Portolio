import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import "./motion-polish.css";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";
import CommandPalette from "./components/ui/CommandPalette";
import InteractiveGrid from "./components/ui/InteractiveGrid";
import ScrollProgressRing from "./components/ui/ScrollProgressRing";
import Footer from "./components/layout/Footer";

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("motion-entered");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );
    document
      .querySelectorAll("[data-reveal], main section:not(#top) h2")
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen font-sans text-slate-100 selection:bg-cyan-500/30 bg-slate-950 flex flex-col overflow-x-hidden">
        <CommandPalette />
        <ScrollProgressRing />

        {/* Static premium gradient background — GPU composited, zero JS */}
        <div className="fixed inset-0 z-0 pointer-events-none w-full h-full overflow-hidden">
          <div className="absolute inset-0 bg-zinc-950" />
          {/* CSS-only animated orbs — no JS, no Framer, GPU only */}
          <div className="orb orb-blue" />
          <div className="orb orb-cyan" />
        </div>

        <InteractiveGrid />

        <div className="relative z-10 w-full flex-1">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Experience />
            <Contact />
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
