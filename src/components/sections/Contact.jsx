import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Send,
  Copy,
  Check,
  MapPin,
  Clock,
  ExternalLink,
  FileText,
  Sparkles,
  ArrowUpRight,
  ShieldAlert,
  Calendar,
  MessageSquare,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/SocialIcons";
import { copyEmailAddress, copyRecruiterSummary } from "../../lib/portfolio-actions";

export default function Contact() {
  const [summaryFeedback, setSummaryFeedback] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // Live ticking IST clock (Chennai, India: UTC+5:30)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setCurrentTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    const message = await copyEmailAddress();
    if (!message.startsWith("Copied ")) return;
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Create mailto link with encoded parameters
    const subject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Hello Sautrik,\n\nMy name is ${formData.name} (${formData.email}).\n\nMessage:\n${formData.message}\n\n---\nSent via sautrikroy.me`
    );
    const mailtoUrl = `mailto:sautrikroy2006@gmail.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen pt-12 md:pt-16 pb-16 md:pb-24 overflow-hidden bg-black text-white"
    >
      {/* =========================================================================
          ATMOSPHERIC WORKSPACE BACKGROUND
          Late-night developer studio desk with open laptop, warm desk lamp, steaming coffee & notebooks
          ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <picture>
          <source srcSet="/contact-workspace.webp" type="image/webp" />
          <img
            src="/contact-workspace.jpg"
            width="1920"
            height="1071"
            alt="Late Night Developer Desk Studio"
            className="section-backdrop w-full h-full object-cover object-[center_top] opacity-75 md:opacity-[0.69]"
            loading="lazy"
          />
        </picture>

        {/* Mobile atmospheric contrast overlay: ensures crisp text readability while preserving the desk & monitor glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-black/90 sm:hidden pointer-events-none z-[1]" />

        {/* Seamless top blend with Experience section */}
        <div className="absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-black via-black/85 to-transparent z-10 pointer-events-none" />

        {/* Left vignette for maximum typography readability */}
        <div className="absolute inset-y-0 left-0 w-full sm:w-2/3 lg:w-[50%] bg-gradient-to-r from-black via-black/90 md:via-black/95 to-transparent z-10 pointer-events-none" />

        {/* Bottom fade into Footer */}
        <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-black via-black/90 to-transparent z-10 pointer-events-none" />

        {/* Subtle ambient cyan glow */}
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* =========================================================================
            SECTION HEADER
            ========================================================================= */}
        <div className="mb-12 md:mb-16">
          {/* Tag Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30  mb-4 shadow-[0_0_20px_rgba(34,211,238,0.098)]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3eea6]" />
            <span className="text-[11px] font-mono font-medium tracking-wider text-cyan-300 uppercase">
              SUMMER 2027 SOFTWARE ENGINEERING INTERNSHIPS
            </span>
          </div>

          {/* Section Title & Number */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="group inline-flex items-center gap-2.5 mb-2 cursor-default transition-all duration-300">
                <span className="font-mono text-xs sm:text-sm font-bold tracking-widest text-sky-400  group-hover:text-sky-300  transition-all duration-300">
                  05
                </span>
                <span className="font-mono text-xs sm:text-sm font-medium tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors duration-300">
                  /
                </span>
                <span className="font-mono text-xs sm:text-sm font-bold tracking-widest text-white uppercase group-hover:text-white  transition-all duration-300">
                  CONTACT
                </span>
                <div className="w-10 sm:w-12 h-[1px] bg-zinc-700/80 ml-1 origin-left group-hover:scale-x-[1.33] group-hover:bg-sky-400 group-hover:shadow-[0_0_8px_#38bdf8a6] transition-all duration-300" />
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                Get in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 text-glow-blue">
                  touch
                </span>
              </h2>
            </div>

          </div>

          {/* Subtitle */}
          <p className="mt-3 text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
            Email me about internships, open-source work, or a project you’d like to discuss.
          </p>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
            Open for Summer 2027 SWE, Backend, Observability &amp; AI Agent internships (Remote · Chennai · Bengaluru).
          </p>
          <div className="recruiter-summary">
            <button type="button" onClick={async () => setSummaryFeedback(await copyRecruiterSummary())}>
              <Copy size={15} aria-hidden="true" /> Copy 3-line summary
            </button>
            <span role="status" aria-live="polite">{summaryFeedback}</span>
          </div>
        </div>

        {/* =========================================================================
            BENTO GRID (LEFT: DIRECT CHANNELS & STATUS | RIGHT: INTERACTIVE FORM)
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* =======================================================================
              LEFT COLUMN: DIRECT CHANNELS & RESUME (5 COLS)
              ======================================================================= */}
          <div className="lg:col-span-5 space-y-5">
            {/* PRIMARY EMAIL CARD */}
            <div data-reveal className="pointer-surface group relative rounded-2xl bg-zinc-950/80  border border-white/10 hover:border-cyan-500/40 p-6 transition-all duration-300 shadow-xl overflow-hidden">

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-500/10">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-wide">
                      Direct Email
                    </h3>
                    <p className="text-[11px] font-mono text-zinc-400">
                      Primary & Academic Inboxes
                    </p>
                  </div>
                </div>

                {/* Live Copy Feedback Toast Badge */}
                <AnimatePresence>
                  {copiedEmail && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-[10px] font-mono font-bold"
                    >
                      <Check className="w-3 h-3" />
                      COPIED!
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Email Address & Actions */}
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/5 group-hover:border-cyan-500/20 transition-colors">
                  <div className="truncate pr-2">
                    <span className="text-[10px] font-mono uppercase text-zinc-400 block">
                      Primary Inbox
                    </span>
                    <a
                      href="mailto:sautrikroy2006@gmail.com"
                      onClick={handleCopyEmail}
                      className="text-xs sm:text-sm font-mono font-medium text-white hover:text-cyan-300 transition-colors"
                    >
                      sautrikroy2006@gmail.com
                    </a>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-zinc-400 hover:text-cyan-300 transition-all active:scale-90"
                    title="Copy Email to Clipboard"
                    aria-label="Copy Email"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-cyan-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/5">
                  <div className="truncate pr-2">
                    <span className="text-[10px] font-mono uppercase text-zinc-400 block">
                      SRM IST Academic Inbox
                    </span>
                    <a
                      href="mailto:sr9973@srmist.edu.in"
                      onClick={event => { event.preventDefault(); copyEmailAddress("sr9973@srmist.edu.in"); }}
                      className="text-xs sm:text-sm font-mono font-medium text-zinc-300 hover:text-cyan-300 transition-colors"
                    >
                      sr9973@srmist.edu.in
                    </a>
                  </div>
                  <a
                    href="mailto:sr9973@srmist.edu.in"
                      onClick={event => { event.preventDefault(); copyEmailAddress("sr9973@srmist.edu.in"); }}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all"
                    title="Copy academic email"
                    aria-label="Copy Academic Email"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* LOCATION & TIMEZONE BENTO */}
            <div className="rounded-2xl bg-zinc-950/80  border border-white/10 p-5 shadow-xl space-y-4">
              {/* Location & Status */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="text-xs font-mono text-zinc-300">
                    Chennai, Tamil Nadu, India
                  </span>
                </div>
                {/* Availability Status */}
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  AVAILABLE
                </div>
              </div>

              {/* Real-Time Clock */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/5">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-zinc-400" />
                  <span className="text-xs font-mono text-zinc-400">
                    Local Time (IST)
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-white tabular-nums bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                  {currentTime || "12:00:00 AM"} UTC+5:30
                </span>
              </div>
            </div>

            {/* SOCIAL NETWORKS & RESUME ACCESS */}
            <div className="grid grid-cols-2 gap-3">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/sautrik-roy-1779r"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl bg-zinc-950/80  border border-white/10 hover:border-blue-500/40 hover:bg-blue-950/10 transition-all duration-300 flex flex-col justify-between shadow-lg"
              >
                <div className="flex items-center justify-between mb-3">
                  <LinkedinIcon className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-blue-400 transition-colors" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">LinkedIn</div>
                  <div className="text-[10px] font-mono text-zinc-400 truncate">
                    in/sautrik-roy-1779r
                  </div>
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/sautrikroy17"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl bg-zinc-950/80  border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all duration-300 flex flex-col justify-between shadow-lg"
              >
                <div className="flex items-center justify-between mb-3">
                  <GithubIcon className="w-5 h-5 text-zinc-300 group-hover:scale-110 transition-transform" />
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">GitHub</div>
                  <div className="text-[10px] font-mono text-zinc-400 truncate">
                    @sautrikroy17
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* =======================================================================
              RIGHT COLUMN: INTERACTIVE COMMUNICATION FORM (7 COLS)
              ======================================================================= */}
          <div data-reveal className="pointer-surface lg:col-span-7 rounded-2xl bg-zinc-950/85  border border-white/10 hover:border-cyan-500/30 transition-all duration-300 p-6 sm:p-8 shadow-2xl flex flex-col justify-between relative overflow-hidden">

            <div>
              {/* Form Title */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    Write an email
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-zinc-400">
                  Opens your email app
                </span>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.195)]">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-bold text-white">
                    Email draft prepared
                  </h4>
                  <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                    Send the draft from your email app to{" "}
                    <strong className="text-cyan-300">sautrikroy2006@gmail.com</strong>.
                    You can also use the direct email address to start a new message.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="mt-4 px-5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-mono font-medium text-white transition-colors"
                  >
                    Write another email
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Input */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5"
                      >
                        Your Name <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        autoComplete="name"
                        required
                        type="text"
                        placeholder="e.g. Alex Morgan"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-zinc-600 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 focus:border-cyan-400 transition-colors"
                      />
                    </div>

                    {/* Email Input */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5"
                      >
                        Your Email <span className="text-cyan-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        autoComplete="email"
                        required
                        type="email"
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-zinc-600 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 focus:border-cyan-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-[11px] font-mono uppercase text-zinc-400 mb-1.5"
                    >
                      Subject / Role
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      autoComplete="off"
                      type="text"
                      placeholder="Summer 2027 internship"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-zinc-600 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 focus:border-cyan-400 transition-colors"
                    />
                  </div>

                  {/* Message Input */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="message"
                        className="block text-[11px] font-mono uppercase text-zinc-400"
                      >
                        Message <span className="text-cyan-400">*</span>
                      </label>
                      <span className="text-[10px] font-mono text-zinc-400">
                        {formData.message.length} chars
                      </span>
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      autoComplete="off"
                      required
                      rows={4}
                      placeholder="Tell me about the role or project."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-zinc-600 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 focus:border-cyan-400 transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-semibold text-sm shadow-[0_0_25px_rgba(34,211,238,0.163)] hover:shadow-[0_0_35px_rgba(59,130,246,0.293)] transition-all duration-300 hover:scale-[1.01] active:scale-95"
                  >
                    <span>Open email draft</span>
                    <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

        {/* =========================================================================
            BOTTOM METADATA BAR (Back to Top & Section 06 / 06 Pagination)
            ========================================================================= */}
        <div className="mt-12 md:mt-16 pt-7 border-t border-white/5 flex items-center justify-between gap-4 text-zinc-400">
          {/* Back to top indicator */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 sm:gap-3 text-[11px] font-semibold tracking-widest uppercase hover:text-white transition-colors cursor-pointer"
          >
            <div className="w-4 h-6 rounded-full border border-white/25 group-hover:border-sky-400 flex items-start justify-center p-1 transition-colors">

              <div
                className="w-1 h-1.5 rounded-full bg-cyan-400 group-hover:bg-sky-400"
              />
            </div>
            <span className="font-mono tracking-widest uppercase text-[10px] text-zinc-400 group-hover:text-zinc-200">
              BACK TO TOP
            </span>
            <div className="hidden sm:block w-10 h-[1px] bg-zinc-800 group-hover:bg-zinc-600 transition-colors" />
          </a>

          {/* Section Pagination (06 / 06) */}
          <div className="flex items-center gap-3 sm:gap-4 text-xs font-mono">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white whitespace-nowrap">06</span>
              <span className="text-zinc-600">/</span>
              <span className="text-zinc-500 whitespace-nowrap">06</span>
            </div>

            {/* Progress Line - 100% full for the final section */}
            <div className="w-10 sm:w-12 h-[2px] bg-zinc-800 rounded-full overflow-hidden">
              <div className="w-full h-full bg-blue-500 shadow-[0_0_8px_#3b82f6a6]" />
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-1 text-zinc-400">
              <a href="#experience" className="p-1 hover:text-white transition-colors" aria-label="Previous section">
                <ChevronLeft className="w-4 h-4" />
              </a>
              <a href="#top" className="p-1 hover:text-white transition-colors" aria-label="Back to top">
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
