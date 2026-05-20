import { useState } from "react";
import { Link } from "wouter";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronRight, Check, Zap, BarChart3, Building2 } from "lucide-react";

type Step = 0 | 1 | 2 | 3;

interface Answers {
  size: string;
  problems: string[];
  leadVolume: string;
}

const packages = {
  launch: {
    name: "Launch System™",
    price: "$749",
    color: "#10b981",
    icon: Zap,
    tagline: "For clinics building their digital foundation",
    desc: "A complete, professional infrastructure setup that establishes trust, reduces booking friction, and puts your clinic on the map locally. Everything you need to start converting visitors into inquiries.",
    features: [
      "Premium Website System",
      "Mobile-First Booking Flow",
      "WhatsApp Integration",
      "Trust Architecture",
      "Local SEO Foundation",
      "Basic Analytics Dashboard",
    ],
    fit: ["small", "solo"],
    problems: ["slow_website", "poor_mobile", "no_online_presence"],
    leads: ["under_20"],
  },
  appointment: {
    name: "Appointment Engine™",
    price: "$1,890",
    color: "#1F75FF",
    icon: BarChart3,
    tagline: "For clinics ready to systematize growth",
    desc: "A full appointment conversion system. AI inquiry handling, automated follow-ups, CRM pipeline, and operational dashboards — engineered to capture every lead and convert warm inquiries into confirmed bookings.",
    features: [
      "Everything in Launch System™",
      "AI Inquiry Assistant",
      "Purpose-Built CRM",
      "Automated Follow-Up Sequences",
      "Real-Time Appointment Dashboard",
      "Advanced SEO Infrastructure",
      "Conversion Tracking",
    ],
    fit: ["medium"],
    problems: ["slow_response", "lost_leads", "no_crm", "no_followup"],
    leads: ["20_to_80"],
  },
  infrastructure: {
    name: "Infrastructure OS™",
    price: "Custom",
    color: "#a855f7",
    icon: Building2,
    tagline: "For multi-location or high-volume operations",
    desc: "Enterprise-grade infrastructure architecture. Custom integrations, multi-location support, executive reporting, and a dedicated infrastructure team. Built for clinics operating at scale.",
    features: [
      "Full Custom Infrastructure",
      "Multi-Location Architecture",
      "Custom Integration Layer",
      "Executive Reporting System",
      "Dedicated Infrastructure Team",
      "Advanced Automation Architecture",
      "Ongoing Operational Partnership",
    ],
    fit: ["large", "multi"],
    problems: ["no_visibility", "manual_operations", "complex_needs"],
    leads: ["over_80"],
  },
};

function recommend(answers: Answers): keyof typeof packages {
  const { size, problems, leadVolume } = answers;
  let score = { launch: 0, appointment: 0, infrastructure: 0 };

  if (size === "large" || size === "multi") score.infrastructure += 3;
  else if (size === "medium") score.appointment += 2;
  else score.launch += 2;

  if (leadVolume === "over_80") score.infrastructure += 3;
  else if (leadVolume === "20_to_80") score.appointment += 2;
  else score.launch += 1;

  problems.forEach((p) => {
    if (["no_visibility", "manual_operations", "complex_needs"].includes(p)) score.infrastructure += 1;
    else if (["slow_response", "lost_leads", "no_crm", "no_followup"].includes(p)) score.appointment += 1;
    else score.launch += 1;
  });

  if (score.infrastructure >= score.appointment && score.infrastructure >= score.launch) return "infrastructure";
  if (score.appointment >= score.launch) return "appointment";
  return "launch";
}

const sizeOptions = [
  { id: "solo", label: "Solo Practitioner", desc: "1 doctor, single location" },
  { id: "small", label: "Small Clinic", desc: "2–5 staff, single location" },
  { id: "medium", label: "Growing Clinic", desc: "6–20 staff, 1–2 locations" },
  { id: "large", label: "Established Practice", desc: "20+ staff, multiple locations" },
  { id: "multi", label: "Multi-Location Group", desc: "3+ clinic locations" },
];

const problemOptions = [
  { id: "slow_website", label: "Slow or outdated website" },
  { id: "poor_mobile", label: "Poor mobile experience" },
  { id: "no_online_presence", label: "Hard to find on Google" },
  { id: "slow_response", label: "Slow inquiry response time" },
  { id: "lost_leads", label: "Leads falling through the gaps" },
  { id: "no_crm", label: "No CRM or lead tracking" },
  { id: "no_followup", label: "No automated follow-up" },
  { id: "no_visibility", label: "No data or operational dashboard" },
  { id: "manual_operations", label: "Too much manual admin work" },
  { id: "complex_needs", label: "Complex multi-location needs" },
];

const leadOptions = [
  { id: "under_20", label: "Under 20/month", desc: "Early stage or new clinic" },
  { id: "20_to_80", label: "20–80/month", desc: "Growing, needs systematization" },
  { id: "over_80", label: "80+/month", desc: "High volume, needs full infrastructure" },
];

export default function PackageRecommender() {
  const [step, setStep] = useState<Step>(0);
  const [answers, setAnswers] = useState<Answers>({ size: "", problems: [], leadVolume: "" });
  const [result, setResult] = useState<keyof typeof packages | null>(null);

  function toggleProblem(id: string) {
    setAnswers((a) => ({
      ...a,
      problems: a.problems.includes(id) ? a.problems.filter((p) => p !== id) : [...a.problems, id],
    }));
  }

  function finish() {
    setResult(recommend(answers));
    setStep(3);
  }

  const pkg = result ? packages[result] : null;

  return (
    <div className="bg-[#070A13] min-h-screen">
      <section className="pt-32 pb-10 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedSection>
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-5">Dynamic Package Recommender™</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4">
              Find Your Exact Infrastructure Tier
            </h1>
            <p className="text-[#F7F5DE]/50 text-base leading-relaxed max-w-lg mx-auto">
              Answer 3 questions. Get a precise infrastructure recommendation — tailored to your clinic's stage, problems, and growth potential.
            </p>
          </AnimatedSection>

          {/* Progress */}
          {step < 3 && (
            <AnimatedSection delay={0.1} className="mt-8">
              <div className="flex items-center justify-center gap-2">
                {[0, 1, 2].map((s) => (
                  <div key={s} className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                      s < step ? "bg-[#1F75FF] border-[#1F75FF] text-white" :
                      s === step ? "border-[#1F75FF] text-[#1F75FF] bg-[#1F75FF]/10" :
                      "border-white/15 text-[#F7F5DE]/25"
                    }`}>
                      {s < step ? <Check size={13} /> : s + 1}
                    </div>
                    {s < 2 && <div className={`w-12 h-px ${s < step ? "bg-[#1F75FF]" : "bg-white/10"}`} />}
                  </div>
                ))}
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>

      <section className="pb-28 px-6">
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">

            {/* Step 0 — Clinic Size */}
            {step === 0 && (
              <motion.div key="step0" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-7">
                  <h2 className="font-display text-xl font-bold text-[#F7F5DE] mb-1.5">What best describes your clinic?</h2>
                  <p className="text-sm text-[#F7F5DE]/40 mb-6">Select the option that matches your current operation.</p>
                  <div className="space-y-3">
                    {sizeOptions.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => { setAnswers((a) => ({ ...a, size: opt.id })); setStep(1); }}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-200 text-left group ${
                          answers.size === opt.id
                            ? "border-[#1F75FF]/50 bg-[#1F75FF]/8"
                            : "border-white/8 hover:border-white/18 hover:bg-white/3"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#F7F5DE]">{opt.label}</p>
                          <p className="text-xs text-[#F7F5DE]/40 mt-0.5">{opt.desc}</p>
                        </div>
                        <ChevronRight size={15} className="text-[#F7F5DE]/25 group-hover:text-[#1F75FF] transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 1 — Problems */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-7">
                  <h2 className="font-display text-xl font-bold text-[#F7F5DE] mb-1.5">What operational problems are you experiencing?</h2>
                  <p className="text-sm text-[#F7F5DE]/40 mb-6">Select all that apply — be honest, this improves recommendation accuracy.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                    {problemOptions.map((opt) => {
                      const selected = answers.problems.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          onClick={() => toggleProblem(opt.id)}
                          className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-200 ${
                            selected ? "border-[#1F75FF]/50 bg-[#1F75FF]/8" : "border-white/8 hover:border-white/18 hover:bg-white/3"
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-all ${
                            selected ? "bg-[#1F75FF] border-[#1F75FF]" : "border-white/20"
                          }`}>
                            {selected && <Check size={11} className="text-white" />}
                          </div>
                          <span className="text-sm text-[#F7F5DE]/80">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setStep(0)} className="px-5 py-3 border border-white/10 text-[#F7F5DE]/50 text-sm rounded-[14px] hover:border-white/20 transition-all">← Back</button>
                    <button
                      onClick={() => setStep(2)}
                      disabled={answers.problems.length === 0}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] disabled:opacity-40 text-white font-semibold py-3 rounded-[14px] text-sm transition-all"
                    >
                      Continue <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2 — Lead Volume */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-7">
                  <h2 className="font-display text-xl font-bold text-[#F7F5DE] mb-1.5">How many patient inquiries do you receive monthly?</h2>
                  <p className="text-sm text-[#F7F5DE]/40 mb-6">Across all channels — phone, website, Instagram, WhatsApp.</p>
                  <div className="space-y-3 mb-6">
                    {leadOptions.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => { setAnswers((a) => ({ ...a, leadVolume: opt.id })); }}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-200 text-left group ${
                          answers.leadVolume === opt.id
                            ? "border-[#1F75FF]/50 bg-[#1F75FF]/8"
                            : "border-white/8 hover:border-white/18 hover:bg-white/3"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#F7F5DE]">{opt.label}</p>
                          <p className="text-xs text-[#F7F5DE]/40 mt-0.5">{opt.desc}</p>
                        </div>
                        {answers.leadVolume === opt.id && <Check size={15} className="text-[#1F75FF]" />}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setStep(1)} className="px-5 py-3 border border-white/10 text-[#F7F5DE]/50 text-sm rounded-[14px] hover:border-white/20 transition-all">← Back</button>
                    <button
                      onClick={finish}
                      disabled={!answers.leadVolume}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] disabled:opacity-40 text-white font-semibold py-3 rounded-[14px] text-sm transition-all"
                    >
                      Generate Recommendation <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3 — Result */}
            {step === 3 && pkg && result && (
              <motion.div key="step3" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
                <div className="text-center mb-7">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 border"
                    style={{ background: `${pkg.color}15`, borderColor: `${pkg.color}30` }}>
                    <pkg.icon size={28} style={{ color: pkg.color }} />
                  </motion.div>
                  <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: pkg.color }}>Recommended Infrastructure</p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] mb-2">{pkg.name}</h2>
                  <p className="text-[#F7F5DE]/50 text-sm leading-relaxed max-w-md mx-auto">{pkg.tagline}</p>
                </div>

                <div className="bg-[#0D1322] border rounded-2xl p-7 mb-5" style={{ borderColor: `${pkg.color}25` }}>
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <p className="text-xs text-[#F7F5DE]/30 uppercase tracking-wider mb-1">Investment</p>
                      <p className="font-display text-3xl font-bold text-[#F7F5DE]">{pkg.price}</p>
                    </div>
                    <span className="text-[10px] font-bold tracking-widest px-3 py-1.5 rounded-full border uppercase" style={{ color: pkg.color, background: `${pkg.color}12`, borderColor: `${pkg.color}25` }}>
                      Best Match
                    </span>
                  </div>
                  <p className="text-[#F7F5DE]/55 text-sm leading-relaxed mb-6">{pkg.desc}</p>
                  <div className="space-y-2.5">
                    {pkg.features.map((f) => (
                      <div key={f} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: `${pkg.color}15` }}>
                          <Check size={11} style={{ color: pkg.color }} />
                        </div>
                        <span className="text-sm text-[#F7F5DE]/70">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <Link
                    href="/contact"
                    className="flex items-center justify-center gap-2 w-full bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.5)]"
                  >
                    Book a Free Audit — {pkg.name}
                    <ArrowRight size={14} />
                  </Link>
                  <button
                    onClick={() => { setStep(0); setAnswers({ size: "", problems: [], leadVolume: "" }); setResult(null); }}
                    className="w-full border border-white/10 text-[#F7F5DE]/50 py-3.5 rounded-[14px] text-sm hover:border-white/20 transition-all"
                  >
                    Start Over
                  </button>
                </div>

                {/* Other packages */}
                <div className="mt-8">
                  <p className="text-xs text-[#F7F5DE]/30 text-center mb-4 uppercase tracking-widest">All Infrastructure Tiers</p>
                  <div className="grid grid-cols-3 gap-3">
                    {(Object.keys(packages) as (keyof typeof packages)[]).map((key) => {
                      const p = packages[key];
                      return (
                        <div key={key} className={`p-4 rounded-xl border text-center ${key === result ? "border-[#1F75FF]/30 bg-[#1F75FF]/5" : "border-white/6"}`}>
                          <p className="font-display text-xs font-bold text-[#F7F5DE] mb-0.5">{p.name.split("™")[0]}</p>
                          <p className="text-[10px] text-[#F7F5DE]/30">{p.price}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
