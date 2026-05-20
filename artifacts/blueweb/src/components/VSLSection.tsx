import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Link } from "wouter";
import { Play, Pause, RotateCcw, ArrowRight } from "lucide-react";

const slides = [
  {
    id: "problem",
    duration: 3500,
    eyebrow: "THE REALITY",
    headline: "Your Clinic Gets Traffic.",
    subline: "It Doesn't Convert.",
    body: "Patients find your clinic. They arrive on your website. Then they leave — without booking. The gap between patient interest and confirmed appointment is where most clinics silently lose revenue.",
    stat: { value: "73%", label: "of clinic searches happen on mobile" },
    color: "#ef4444",
  },
  {
    id: "why",
    duration: 3500,
    eyebrow: "THE ROOT CAUSE",
    headline: "This Isn't a Traffic Problem.",
    subline: "It's an Infrastructure Problem.",
    body: "Weak booking flows. No automated follow-up. No trust architecture. Disconnected inquiry channels. Every gap between your clinical quality and your digital infrastructure is an appointment lost.",
    stat: { value: "6h+", label: "average inquiry response time without automation" },
    color: "#f59e0b",
  },
  {
    id: "solution",
    duration: 3500,
    eyebrow: "THE BLUEWEB APPROACH",
    headline: "We Build Infrastructure.",
    subline: "Not Websites.",
    body: "Booking systems. CRM pipelines. AI inquiry handling. Trust architecture. Automated follow-up. Local SEO. Real-time dashboards. Everything engineered around one outcome: more confirmed appointments.",
    stat: { value: "3–6wk", label: "from kickoff to live infrastructure" },
    color: "#1F75FF",
  },
  {
    id: "results",
    duration: 3500,
    eyebrow: "WHAT CHANGES",
    headline: "The Operational Difference",
    subline: "Is Measurable. Immediately.",
    body: "Patients who couldn't find you — now see you. Inquiries that went unanswered — now receive instant responses. Leads that went cold — now follow up automatically. The infrastructure works. Continuously.",
    stat: { value: "∞", label: "system compounds without additional spend" },
    color: "#10b981",
  },
  {
    id: "cta",
    duration: 4000,
    eyebrow: "YOUR NEXT STEP",
    headline: "Start With a Free",
    subline: "Infrastructure Audit.",
    body: "30 minutes. We identify exactly where your clinic's digital presence is losing patients and what it would take to fix it — with no commitment required.",
    stat: { value: "Free", label: "30-minute infrastructure audit" },
    color: "#1F75FF",
    isCTA: true,
  },
];

export function VSLSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true });

  function clearTimers() {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (progressRef.current) clearInterval(progressRef.current);
  }

  function startSlide(index: number) {
    clearTimers();
    setProgress(0);
    setCurrentSlide(index);

    const slide = slides[index];
    const TICK = 50;
    const steps = slide.duration / TICK;
    let tick = 0;

    progressRef.current = setInterval(() => {
      tick++;
      setProgress((tick / steps) * 100);
      if (tick >= steps) {
        clearInterval(progressRef.current!);
        if (index < slides.length - 1) {
          startSlide(index + 1);
        } else {
          setPlaying(false);
          setCompleted(true);
        }
      }
    }, TICK);
  }

  function play() {
    setPlaying(true);
    setCompleted(false);
    startSlide(currentSlide === slides.length - 1 ? 0 : currentSlide);
  }

  function pause() {
    setPlaying(false);
    clearTimers();
  }

  function restart() {
    setPlaying(true);
    setCompleted(false);
    startSlide(0);
  }

  useEffect(() => () => clearTimers(), []);

  const slide = slides[currentSlide];

  return (
    <section ref={sectionRef} className="py-28 px-6 bg-[#070A13] relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(31,117,255,0.07) 0%, transparent 70%)" }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">The BlueWeb Story</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4">
              Why Modern Clinics Choose Infrastructure Over Websites
            </h2>
            <p className="text-[#F7F5DE]/40 text-sm max-w-md mx-auto leading-relaxed">
              Watch the 18-second story of why clinic infrastructure matters — and what it delivers.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Main VSL Display */}
          <div className="lg:col-span-7">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}>
              <div
                className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.7)]"
                style={{ minHeight: "400px" }}
              >
                {/* Cinematic glow */}
                <div
                  className="absolute inset-0 pointer-events-none transition-all duration-1000"
                  style={{ background: `radial-gradient(ellipse 70% 60% at 50% 30%, ${slide.color}12 0%, transparent 70%)` }}
                />

                {/* Dark bg with grid */}
                <div className="absolute inset-0 bg-[#040811]" />
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />

                {/* Progress bar */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/8 z-20">
                  <motion.div
                    className="h-full transition-colors duration-1000"
                    style={{ width: `${progress}%`, background: slide.color }}
                  />
                </div>

                {/* Slide dots */}
                <div className="absolute top-4 left-0 right-0 flex justify-center gap-2 z-20">
                  {slides.map((s, i) => (
                    <button
                      key={s.id}
                      onClick={() => { setPlaying(false); clearTimers(); setCurrentSlide(i); setProgress(0); }}
                      className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                      style={{ background: i === currentSlide ? slide.color : "rgba(255,255,255,0.2)", transform: i === currentSlide ? "scale(1.4)" : "scale(1)" }}
                    />
                  ))}
                </div>

                {/* Slide content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="relative z-10 flex flex-col justify-center min-h-[400px] p-10 sm:p-14"
                  >
                    <motion.p
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-[10px] font-bold tracking-widest uppercase mb-5"
                      style={{ color: slide.color }}
                    >
                      {slide.eyebrow}
                    </motion.p>
                    <motion.h3
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 }}
                      className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#F7F5DE] leading-tight tracking-tight mb-2"
                    >
                      {slide.headline}
                    </motion.h3>
                    <motion.p
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6"
                      style={{ color: slide.color }}
                    >
                      {slide.subline}
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="text-[#F7F5DE]/55 text-base leading-relaxed max-w-lg mb-8"
                    >
                      {slide.body}
                    </motion.p>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="flex items-center gap-4"
                    >
                      <div className="bg-white/4 border border-white/8 rounded-xl px-5 py-3.5">
                        <p className="font-display text-2xl font-bold" style={{ color: slide.color }}>{slide.stat.value}</p>
                        <p className="text-[10px] text-[#F7F5DE]/35 mt-0.5">{slide.stat.label}</p>
                      </div>
                      {slide.isCTA && (
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold px-6 py-3.5 rounded-[14px] text-sm transition-all hover:shadow-[0_0_24px_rgba(31,117,255,0.5)]"
                        >
                          Book Free Audit <ArrowRight size={14} />
                        </Link>
                      )}
                    </motion.div>
                  </motion.div>
                </AnimatePresence>

                {/* Controls overlay */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 z-20">
                  {completed ? (
                    <button
                      onClick={restart}
                      className="flex items-center gap-2 bg-white/10 border border-white/15 text-[#F7F5DE]/70 hover:text-[#F7F5DE] px-5 py-2.5 rounded-full text-xs font-semibold transition-all hover:bg-white/15"
                    >
                      <RotateCcw size={12} /> Replay
                    </button>
                  ) : playing ? (
                    <button
                      onClick={pause}
                      className="flex items-center gap-2 bg-white/10 border border-white/15 text-[#F7F5DE]/70 hover:text-[#F7F5DE] px-5 py-2.5 rounded-full text-xs font-semibold transition-all hover:bg-white/15"
                    >
                      <Pause size={12} /> Pause
                    </button>
                  ) : (
                    <button
                      onClick={play}
                      className="flex items-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white px-6 py-2.5 rounded-full text-xs font-bold transition-all hover:shadow-[0_0_16px_rgba(31,117,255,0.5)]"
                    >
                      <Play size={12} fill="white" /> {currentSlide === 0 ? "Play Story" : "Continue"}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Side panel — slide index */}
          <div className="lg:col-span-5 space-y-3">
            {slides.map((s, i) => {
              const isActive = i === currentSlide;
              return (
                <motion.button
                  key={s.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.15 + i * 0.07 }}
                  onClick={() => { setPlaying(false); clearTimers(); setCurrentSlide(i); setProgress(0); }}
                  className={`w-full flex items-start gap-4 p-4 rounded-xl border text-left transition-all duration-300 ${
                    isActive ? "border-white/14 bg-white/4" : "border-white/5 hover:border-white/10 hover:bg-white/2"
                  }`}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300"
                    style={{ background: isActive ? `${s.color}20` : "rgba(255,255,255,0.04)", border: `1px solid ${isActive ? s.color + "30" : "rgba(255,255,255,0.08)"}` }}
                  >
                    <span className="text-[10px] font-bold" style={{ color: isActive ? s.color : "rgba(255,255,255,0.25)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold tracking-widest uppercase mb-1" style={{ color: isActive ? s.color : "rgba(255,255,255,0.2)" }}>{s.eyebrow}</p>
                    <p className="text-sm font-semibold text-[#F7F5DE]" style={{ opacity: isActive ? 1 : 0.45 }}>{s.headline} {s.subline}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
