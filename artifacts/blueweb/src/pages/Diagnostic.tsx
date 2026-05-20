import { useState } from "react";
import { Link } from "wouter";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, AlertTriangle, CheckCircle2, XCircle, BarChart3 } from "lucide-react";

const questions = [
  {
    id: "response_time",
    question: "Does your clinic take more than 1 hour to respond to patient inquiries?",
    context: "This includes WhatsApp, website forms, Instagram DMs, and phone.",
    yes_impact: "high",
    yes_label: "Yes — often several hours or next day",
    no_label: "No — we respond quickly",
  },
  {
    id: "no_crm",
    question: "Do you lack a centralised system for tracking patient leads and inquiries?",
    context: "A CRM means every inquiry is logged, tracked, and followed up on — no matter the channel.",
    yes_impact: "high",
    yes_label: "Yes — we use spreadsheets, WhatsApp, or nothing",
    no_label: "No — we have a CRM system",
  },
  {
    id: "booking_friction",
    question: "Is it difficult for patients to book an appointment on your website without calling?",
    context: "Online booking should be possible in under 60 seconds from any page.",
    yes_impact: "high",
    yes_label: "Yes — patients have to call or visit",
    no_label: "No — online booking works well",
  },
  {
    id: "mobile_ux",
    question: "Does your website feel clunky or slow on a mobile phone?",
    context: "73% of patients search for clinics on mobile. A poor mobile experience = lost bookings.",
    yes_impact: "high",
    yes_label: "Yes — it's not great on mobile",
    no_label: "No — mobile experience is solid",
  },
  {
    id: "no_followup",
    question: "Do patients who don't immediately book receive any automated follow-up?",
    context: "Automated sequences recover 40–60% of warm leads who didn't convert on first contact.",
    yes_impact: "medium",
    yes_label: "No — we don't follow up systematically",
    no_label: "Yes — we have follow-up automation",
    invert: true,
  },
  {
    id: "trust_signals",
    question: "Does your website clearly display doctor credentials, certifications, and patient results?",
    context: "Trust signals reduce bounce rates and increase inquiry rates significantly.",
    yes_impact: "medium",
    yes_label: "No — it's not clearly displayed",
    no_label: "Yes — credentials and results are prominent",
    invert: true,
  },
  {
    id: "local_seo",
    question: "When patients search for your treatments in your city, does your clinic appear?",
    context: "Local SEO is the highest-ROI organic channel for clinic patient acquisition.",
    yes_impact: "medium",
    yes_label: "No — we're hard to find on Google",
    no_label: "Yes — we rank well locally",
    invert: true,
  },
  {
    id: "no_dashboard",
    question: "Do you lack real-time data on how many inquiries you're getting and where from?",
    context: "Without operational visibility, infrastructure improvements become guesswork.",
    yes_impact: "low",
    yes_label: "Yes — no dashboard or analytics",
    no_label: "No — we track this data",
  },
];

type Answer = "yes" | "no" | null;

const impactMap: Record<string, number> = { high: 30, medium: 20, low: 10 };

function calcScore(answers: Record<string, Answer>): number {
  let penalty = 0;
  questions.forEach((q) => {
    const answer = answers[q.id];
    const isProblematic = q.invert ? answer === "no" : answer === "yes";
    if (isProblematic) penalty += impactMap[q.yes_impact] ?? 10;
  });
  return Math.max(0, 100 - penalty);
}

function getScoreLabel(score: number): { label: string; color: string; icon: typeof AlertTriangle } {
  if (score >= 80) return { label: "Strong Foundation", color: "#10b981", icon: CheckCircle2 };
  if (score >= 55) return { label: "Significant Gaps", color: "#f59e0b", icon: AlertTriangle };
  return { label: "Critical Infrastructure Gaps", color: "#ef4444", icon: XCircle };
}

export default function Diagnostic() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [done, setDone] = useState(false);

  function answer(qId: string, val: Answer) {
    const updated = { ...answers, [qId]: val };
    setAnswers(updated);
    if (current < questions.length - 1) {
      setTimeout(() => setCurrent((c) => c + 1), 350);
    } else {
      setTimeout(() => setDone(true), 350);
    }
  }

  const score = calcScore(answers);
  const scoreInfo = getScoreLabel(score);

  const problemCount = questions.filter((q) => {
    const a = answers[q.id];
    return q.invert ? a === "no" : a === "yes";
  }).length;

  const criticalProblems = questions.filter((q) => {
    const a = answers[q.id];
    const isProblematic = q.invert ? a === "no" : a === "yes";
    return isProblematic && q.yes_impact === "high";
  });

  if (!started) {
    return (
      <div className="bg-[#070A13] min-h-screen">
        <section className="pt-32 pb-24 px-6">
          <div className="max-w-2xl mx-auto text-center">
            <AnimatedSection>
              <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-5">Operational Problems Detector™</p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-5">
                Is Your Clinic's Infrastructure Costing You Appointments?
              </h1>
              <p className="text-[#F7F5DE]/50 text-base leading-relaxed mb-10 max-w-lg mx-auto">
                Answer 8 diagnostic questions. Get an infrastructure score and a precise map of where you're losing bookings — right now.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-10">
                {[
                  { value: "8", label: "Diagnostic questions" },
                  { value: "2min", label: "Time required" },
                  { value: "Free", label: "No commitment" },
                ].map((s) => (
                  <div key={s.label} className="bg-[#0D1322] border border-white/8 rounded-xl p-4">
                    <p className="font-display text-xl font-bold text-[#1F75FF] mb-1">{s.value}</p>
                    <p className="text-[10px] text-[#F7F5DE]/35">{s.label}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setStarted(true)}
                className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold px-10 py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.5)] hover:scale-[1.02]"
              >
                Start Infrastructure Diagnostic
                <ArrowRight size={14} />
              </button>
            </AnimatedSection>
          </div>
        </section>
      </div>
    );
  }

  if (done) {
    return (
      <div className="bg-[#070A13] min-h-screen pt-32 pb-24 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>

            {/* Score card */}
            <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-8 mb-6 text-center">
              <p className="text-xs font-bold tracking-widest text-[#F7F5DE]/30 uppercase mb-5">Infrastructure Score</p>
              <div className="relative w-36 h-36 mx-auto mb-5">
                <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
                  <motion.circle
                    cx="60" cy="60" r="50" fill="none"
                    stroke={scoreInfo.color} strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 50}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 50 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 50 * (1 - score / 100) }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.span
                    className="font-display text-3xl font-bold"
                    style={{ color: scoreInfo.color }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    {score}
                  </motion.span>
                  <span className="text-[10px] text-[#F7F5DE]/30">/100</span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <scoreInfo.icon size={16} style={{ color: scoreInfo.color }} />
                <p className="font-display text-lg font-bold text-[#F7F5DE]">{scoreInfo.label}</p>
              </div>
              <p className="text-sm text-[#F7F5DE]/40">{problemCount} of 8 infrastructure gaps detected</p>
            </div>

            {/* Problem breakdown */}
            {criticalProblems.length > 0 && (
              <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-6 mb-5">
                <p className="text-xs font-bold tracking-widest text-red-400 uppercase mb-4">Critical Gaps Identified</p>
                <div className="space-y-3">
                  {criticalProblems.map((q) => (
                    <div key={q.id} className="flex items-start gap-3 bg-red-500/5 border border-red-500/10 rounded-xl p-3.5">
                      <XCircle size={15} className="text-red-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-[#F7F5DE]">{q.question}</p>
                        <p className="text-xs text-[#F7F5DE]/40 mt-0.5">{q.context}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recommendations */}
            <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-6 mb-6">
              <p className="text-xs font-bold tracking-widest text-[#1F75FF] uppercase mb-4">Infrastructure Recommendations</p>
              <div className="space-y-3">
                {[
                  answers.response_time === "yes" && { title: "AI Inquiry Assistant", desc: "Eliminate response delay with 24/7 automated patient inquiry handling." },
                  answers.no_crm === "yes" && { title: "CRM Infrastructure", desc: "Centralise all leads into a single pipeline with status tracking and follow-up queues." },
                  answers.booking_friction === "yes" && { title: "Booking Flow Optimisation", desc: "Build a frictionless 3-step booking journey accessible from every page." },
                  answers.mobile_ux === "yes" && { title: "Mobile-First Rebuild", desc: "Redesign for thumb-zone navigation and sub-2-second mobile load times." },
                  answers.no_followup === "no" && { title: "Automated Follow-Up Sequences", desc: "Recover warm leads with 3-touchpoint WhatsApp and email sequences." },
                  answers.trust_signals === "no" && { title: "Trust Architecture", desc: "Display credentials, outcomes, and social proof in the first 3 seconds of landing." },
                  answers.local_seo === "no" && { title: "Local SEO Infrastructure", desc: "Build a structured local search presence targeting patients at point of intent." },
                  answers.no_dashboard === "yes" && { title: "Operational Dashboard", desc: "Deploy real-time pipeline visibility so every infrastructure decision is data-driven." },
                ].filter(Boolean).slice(0, 4).map((rec: any) => (
                  <div key={rec.title} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#1F75FF]/15 flex items-center justify-center shrink-0 mt-0.5">
                      <BarChart3 size={10} className="text-[#1F75FF]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#F7F5DE]">{rec.title}</p>
                      <p className="text-xs text-[#F7F5DE]/40 mt-0.5">{rec.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.5)]"
              >
                Book a Free Infrastructure Audit
                <ArrowRight size={14} />
              </Link>
              <button
                onClick={() => { setStarted(false); setCurrent(0); setAnswers({}); setDone(false); }}
                className="w-full border border-white/10 text-[#F7F5DE]/40 py-3 rounded-[14px] text-sm hover:border-white/18 transition-all"
              >
                Retake Diagnostic
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  const q = questions[current];
  const progress = ((current) / questions.length) * 100;

  return (
    <div className="bg-[#070A13] min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-xl mx-auto">

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-[#F7F5DE]/30 mb-2">
            <span>Question {current + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="w-full bg-white/6 rounded-full h-1.5">
            <motion.div
              className="h-1.5 rounded-full bg-[#1F75FF]"
              initial={{ width: `${progress}%` }}
              animate={{ width: `${((current + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-7">
              <div className="w-10 h-10 rounded-xl bg-[#1F75FF]/10 border border-[#1F75FF]/20 flex items-center justify-center mb-5">
                <span className="font-display text-sm font-bold text-[#1F75FF]">{String(current + 1).padStart(2, "0")}</span>
              </div>
              <h2 className="font-display text-xl font-bold text-[#F7F5DE] leading-snug mb-3">{q.question}</h2>
              <p className="text-sm text-[#F7F5DE]/40 leading-relaxed mb-7">{q.context}</p>
              <div className="space-y-3">
                <button
                  onClick={() => answer(q.id, "yes")}
                  className="w-full flex items-center gap-4 p-4 rounded-xl border border-white/8 hover:border-red-500/30 hover:bg-red-500/5 text-left transition-all group"
                >
                  <div className="w-6 h-6 rounded-full border border-white/15 group-hover:border-red-500/40 flex items-center justify-center shrink-0 transition-all" />
                  <span className="text-sm text-[#F7F5DE]/70 group-hover:text-[#F7F5DE]">{q.yes_label}</span>
                </button>
                <button
                  onClick={() => answer(q.id, "no")}
                  className="w-full flex items-center gap-4 p-4 rounded-xl border border-white/8 hover:border-emerald-500/30 hover:bg-emerald-500/5 text-left transition-all group"
                >
                  <div className="w-6 h-6 rounded-full border border-white/15 group-hover:border-emerald-500/40 flex items-center justify-center shrink-0 transition-all" />
                  <span className="text-sm text-[#F7F5DE]/70 group-hover:text-[#F7F5DE]">{q.no_label}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {current > 0 && (
          <button
            onClick={() => setCurrent((c) => c - 1)}
            className="mt-4 text-xs text-[#F7F5DE]/25 hover:text-[#F7F5DE]/50 transition-colors"
          >
            ← Previous question
          </button>
        )}
      </div>
    </div>
  );
}
