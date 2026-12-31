import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import { craftEase, trackHairlines } from "./lib/craft-motion";
import "./motion-polish.css";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Contact from "./components/sections/Contact";
import CommandPalette from "./components/ui/CommandPalette";
import ScrollProgressRing from "./components/ui/ScrollProgressRing";
import PortfolioUtilities from "./components/ui/PortfolioUtilities";
import ProofDrawer from "./components/ui/ProofDrawer";
import MobileQuickActions from "./components/ui/MobileQuickActions";
import Footer from "./components/layout/Footer";

function App() {
  useEffect(trackHairlines, []);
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
      .querySelectorAll("[data-reveal], [data-reveal-group], main section:not(#top) h2")
      .forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user" transition={{ type: "tween", ease: craftEase }}>
      <div className="relative min-h-screen font-sans text-slate-100 selection:bg-cyan-500/30 bg-slate-950 flex flex-col overflow-x-clip">
        <CommandPalette />
        <ProofDrawer />
        <PortfolioUtilities />
        <ScrollProgressRing />
        <MobileQuickActions />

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
