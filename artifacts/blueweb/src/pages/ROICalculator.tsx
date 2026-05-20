import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import {
  ArrowRight,
  TrendingUp,
  Users,
  Clock,
  Zap,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  BarChart3,
  Building2,
  Check,
  ChevronRight,
} from "lucide-react";

function useCountUp(target: number, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setVal(Math.round(start));
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return val;
}

function AnimatedMetric({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false });
  const [triggered, setTriggered] = useState(false);
  const [target, setTarget] = useState(0);

  useEffect(() => {
    if (inView && !triggered) {
      setTriggered(true);
      setTarget(value);
    } else if (triggered) {
      setTarget(value);
    }
  }, [inView, value]);

  const count = useCountUp(target);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

function fmt(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}k`;
  return `$${n.toFixed(0)}`;
}

const PROBLEMS = [
  { id: "no_crm", label: "No CRM System", penalty: 2 },
  { id: "no_automation", label: "No Automation", penalty: 2 },
  { id: "weak_mobile", label: "Weak Mobile UX", penalty: 2 },
  { id: "slow_booking", label: "Slow Booking Process", penalty: 2 },
  { id: "no_followup", label: "No Follow-Up System", penalty: 2 },
  { id: "weak_seo", label: "Weak SEO Structure", penalty: 1 },
  { id: "weak_trust", label: "Weak Trust Signals", penalty: 1 },
  { id: "slow_response", label: "Slow Response Time", penalty: 2 },
];

function calcInfraScore(problems: string[]) {
  let penalty = problems.reduce((acc, id) => {
    const p = PROBLEMS.find((x) => x.id === id);
    return acc + (p?.penalty ?? 0);
  }, 0);
  return Math.max(0, 100 - penalty * 8);
}

function getPackage(score: number, leakage: number) {
  if (score < 45 || leakage > 30000) return { name: "Infrastructure OS™", price: "Custom", color: "#a855f7" };
  if (score < 70 || leakage > 10000) return { name: "Appointment Engine™", price: "$1,890", color: "#1F75FF" };
  return { name: "Launch System™", price: "$749", color: "#10b981" };
}

const AUDIT_STEPS = ["Basic Info", "Business Info", "Infrastructure"];

export default function ROICalculator() {
  const [monthlyVisitors, setMonthlyVisitors] = useState(1200);
  const [monthlyLeads, setMonthlyLeads] = useState(40);
  const [missedLeads, setMissedLeads] = useState(20);
  const [conversionRate, setConversionRate] = useState(2);
  const [avgValue, setAvgValue] = useState(200);
  const [ltv, setLtv] = useState(5);
  const [staffHours, setStaffHours] = useState(10);
  const [hourlyCost, setHourlyCost] = useState(15);
  const [responseDelay, setResponseDelay] = useState(4);
  const [problems, setProblems] = useState<string[]>(["no_crm", "slow_response", "no_followup"]);

  const [auditStep, setAuditStep] = useState(0);
  const [auditDone, setAuditDone] = useState(false);
  const [form, setForm] = useState({
    name: "", clinic: "", email: "", phone: "",
    website: "", industry: "", monthlyLeadsStr: "", biggestProblem: "",
    bookingSystem: "", crm: "", frustration: "", automation: "", followup: "",
  });

  function toggleProblem(id: string) {
    setProblems((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);
  }

  const improvedConversion = Math.min(conversionRate * 3.5, 15);
  const currentBookings = Math.floor(monthlyLeads * (conversionRate / 100));
  const improvedBookings = Math.floor(monthlyLeads * (improvedConversion / 100));
  const additionalBookings = improvedBookings - currentBookings;
  const missedLeadValue = missedLeads * avgValue;
  const potentialMonthly = additionalBookings * avgValue;
  const potentialAnnual = potentialMonthly * 12;
  const ltvOpportunity = additionalBookings * avgValue * ltv;
  const laborSavings = staffHours * hourlyCost * 4;
  const bookingFriction = Math.round(Math.min(100, (responseDelay * 8) + (conversionRate < 2 ? 30 : 0) + (problems.includes("slow_booking") ? 20 : 0)));
  const totalLeakage = missedLeadValue + (currentBookings * avgValue * 0.3) + (staffHours * hourlyCost * 4 * 0.5);
  const infraScore = calcInfraScore(problems);
  const trustScore = Math.max(10, 100 - (problems.filter(p => ["weak_trust", "weak_seo", "weak_mobile"].includes(p)).length * 25));
  const pkg = getPackage(infraScore, totalLeakage);

  const metrics = [
    { label: "Opportunity Leakage", value: fmt(totalLeakage), raw: totalLeakage, color: "#ef4444", icon: AlertTriangle, sub: "Monthly missed revenue" },
    { label: "Lead Value", value: fmt(missedLeadValue), raw: missedLeadValue, color: "#f59e0b", icon: TrendingUp, sub: "From unhandled leads" },
    { label: "LTV Opportunity", value: fmt(ltvOpportunity), raw: ltvOpportunity, color: "#1F75FF", icon: Users, sub: "Lifetime value uplift" },
    { label: "Labor Savings", value: fmt(laborSavings), raw: laborSavings, color: "#10b981", icon: Clock, sub: "Monthly automation gain" },
  ];

  const scores = [
    { label: "Infrastructure Score", value: infraScore, color: infraScore > 65 ? "#10b981" : infraScore > 40 ? "#f59e0b" : "#ef4444" },
    { label: "Trust Score", value: trustScore, color: trustScore > 65 ? "#10b981" : "#f59e0b" },
    { label: "Booking Friction", value: 100 - bookingFriction, color: bookingFriction < 30 ? "#10b981" : bookingFriction < 60 ? "#f59e0b" : "#ef4444" },
  ];

  function updateForm(key: string, val: string) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  function handleAuditSubmit() {
    setAuditDone(true);
  }

  return (
    <div className="bg-[#070A13] min-h-screen">

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 30%, rgba(31,117,255,0.08) 0%, transparent 70%)" }} />
        <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

        <AnimatedSection className="text-center mb-14 relative">
          <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-5">Infrastructure Intelligence</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-5">
            How Much Is Your Current<br />
            <span className="text-[#1F75FF]">Infrastructure Costing You?</span>
          </h1>
          <p className="text-[#F7F5DE]/50 text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-8">
            Analyze booking friction, operational inefficiencies, and patient experience gaps through BlueWeb's infrastructure intelligence platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#calculator" className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold px-7 py-3.5 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.5)]">
              Calculate Infrastructure ROI <ArrowRight size={14} />
            </a>
            <a href="#audit" className="inline-flex items-center justify-center gap-2 border border-white/12 text-[#F7F5DE]/70 hover:text-[#F7F5DE] font-medium px-7 py-3.5 rounded-[14px] text-sm transition-all hover:border-white/22 hover:bg-white/4">
              Get Free Audit
            </a>
          </div>
        </AnimatedSection>

        {/* Industry benchmarks */}
        <AnimatedSection delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { stat: "<2%", label: "Average clinic conversion rate", icon: TrendingUp },
              { stat: "8–12%", label: "Achievable with infrastructure", icon: BarChart3 },
              { stat: "6h+", label: "Typical inquiry response delay", icon: Clock },
              { stat: "<2m", label: "Target with AI inquiry handling", icon: Zap },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.stat} className="bg-[#0D1322] border border-white/8 rounded-xl p-5 text-center">
                  <div className="w-9 h-9 rounded-lg bg-[#1F75FF]/10 border border-[#1F75FF]/15 flex items-center justify-center mx-auto mb-3">
                    <Icon size={15} className="text-[#1F75FF]" />
                  </div>
                  <p className="font-display text-2xl font-bold text-[#F7F5DE] mb-1">{s.stat}</p>
                  <p className="text-[10px] text-[#F7F5DE]/35 leading-snug">{s.label}</p>
                </div>
              );
            })}
          </div>
        </AnimatedSection>
      </section>

      {/* ── THE HIDDEN PROBLEM ───────────────────────── */}
      <section className="py-20 px-6 bg-[#0D1322] border-y border-white/6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">The Hidden Problem</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight mb-4">
              Your Clinic Already Gets the Traffic.<br />The Infrastructure Loses the Appointment.
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: "📱", title: "Weak Mobile UX", desc: "73% of patients search on mobile. If your site isn't mobile-first, you're invisible to most of your market." },
              { icon: "⏱", title: "Slow Response Time", desc: "Leads that receive a response within 5 minutes are 21x more likely to convert than those who wait hours." },
              { icon: "🔗", title: "No Automation", desc: "Manual follow-up means leads go cold. Automated sequences recover 40–60% of warm inquiries." },
              { icon: "📋", title: "No CRM Pipeline", desc: "Without a lead tracking system, inquiries fall through gaps. You never know what happened to interested patients." },
              { icon: "🔒", title: "Weak Trust Architecture", desc: "Patients evaluate credibility in seconds. Missing credentials, reviews, or results increases bounce rates significantly." },
              { icon: "🔀", title: "Disconnected Systems", desc: "When booking, inquiry, follow-up, and CRM don't connect, every gap is a lost appointment opportunity." },
            ].map((item) => (
              <AnimatedSection key={item.title}>
                <div className="bg-[#070A13] border border-white/8 rounded-xl p-5 h-full">
                  <span className="text-2xl mb-3 block">{item.icon}</span>
                  <p className="font-semibold text-[#F7F5DE] text-sm mb-2">{item.title}</p>
                  <p className="text-xs text-[#F7F5DE]/45 leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROI CALCULATOR ───────────────────────────── */}
      <section id="calculator" className="py-24 px-6 bg-[#070A13]">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Infrastructure ROI Calculator</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight mb-4">
              Diagnose Your Opportunity Leakage
            </h2>
            <p className="text-[#F7F5DE]/45 text-sm max-w-md mx-auto">Adjust the inputs to reflect your clinic's current state. The dashboard updates in real time.</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* LEFT — Inputs */}
            <div className="lg:col-span-2 space-y-5">
              {/* Sliders */}
              <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-6 space-y-5">
                <p className="text-xs font-bold tracking-widest text-[#F7F5DE]/30 uppercase">Clinic Metrics</p>
                {[
                  { label: "Monthly Website Visitors", value: monthlyVisitors, min: 100, max: 10000, step: 100, fmt: (v: number) => v.toLocaleString(), set: setMonthlyVisitors },
                  { label: "Monthly Leads / Inquiries", value: monthlyLeads, min: 5, max: 500, step: 5, fmt: (v: number) => `${v}`, set: setMonthlyLeads },
                  { label: "Missed / Unhandled Leads", value: missedLeads, min: 0, max: 200, step: 5, fmt: (v: number) => `${v}`, set: setMissedLeads },
                  { label: "Current Conversion Rate", value: conversionRate, min: 0.5, max: 10, step: 0.5, fmt: (v: number) => `${v}%`, set: setConversionRate },
                  { label: "Avg Appointment Value", value: avgValue, min: 50, max: 2000, step: 25, fmt: (v: number) => `$${v}`, set: setAvgValue },
                  { label: "Patient Lifetime Value (visits/yr)", value: ltv, min: 1, max: 20, step: 1, fmt: (v: number) => `${v}x`, set: setLtv },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-[11px] text-[#F7F5DE]/50">{s.label}</label>
                      <span className="text-[11px] font-bold text-[#1F75FF]">{s.fmt(s.value)}</span>
                    </div>
                    <input
                      type="range"
                      min={s.min}
                      max={s.max}
                      step={s.step}
                      value={s.value}
                      onChange={(e) => s.set(Number(e.target.value))}
                      className="w-full h-1.5 rounded-full appearance-none bg-white/8 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#1F75FF] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-[0_0_8px_rgba(31,117,255,0.5)] accent-[#1F75FF]"
                    />
                  </div>
                ))}
              </div>

              {/* Staff cost */}
              <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-6 space-y-5">
                <p className="text-xs font-bold tracking-widest text-[#F7F5DE]/30 uppercase">Operational Costs</p>
                {[
                  { label: "Staff Hours Spent on Admin/Week", value: staffHours, min: 1, max: 60, step: 1, fmt: (v: number) => `${v}h`, set: setStaffHours },
                  { label: "Hourly Staff Cost", value: hourlyCost, min: 5, max: 100, step: 5, fmt: (v: number) => `$${v}`, set: setHourlyCost },
                  { label: "Avg Inquiry Response Delay (hours)", value: responseDelay, min: 0, max: 48, step: 1, fmt: (v: number) => `${v}h`, set: setResponseDelay },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-[11px] text-[#F7F5DE]/50">{s.label}</label>
                      <span className="text-[11px] font-bold text-[#1F75FF]">{s.fmt(s.value)}</span>
                    </div>
                    <input
                      type="range"
                      min={s.min}
                      max={s.max}
                      step={s.step}
                      value={s.value}
                      onChange={(e) => s.set(Number(e.target.value))}
                      className="w-full h-1.5 rounded-full appearance-none bg-white/8 accent-[#1F75FF]"
                    />
                  </div>
                ))}
              </div>

              {/* System checkboxes */}
              <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-6">
                <p className="text-xs font-bold tracking-widest text-[#F7F5DE]/30 uppercase mb-4">Current System Gaps</p>
                <div className="space-y-2.5">
                  {PROBLEMS.map((p) => {
                    const checked = problems.includes(p.id);
                    return (
                      <button key={p.id} onClick={() => toggleProblem(p.id)}
                        className="w-full flex items-center gap-3 text-left">
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-all ${checked ? "bg-red-500 border-red-500" : "border-white/20"}`}>
                          {checked && <Check size={11} className="text-white" />}
                        </div>
                        <span className="text-sm text-[#F7F5DE]/65">{p.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT — Live Dashboard */}
            <div className="lg:col-span-3 space-y-5">
              {/* Main metrics */}
              <div className="grid grid-cols-2 gap-4">
                {metrics.map((m) => {
                  const Icon = m.icon;
                  return (
                    <AnimatedSection key={m.label}>
                      <div className="bg-[#0D1322] border border-white/8 rounded-xl p-5 hover:border-white/14 transition-all">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${m.color}15` }}>
                            <Icon size={13} style={{ color: m.color }} />
                          </div>
                          <p className="text-[10px] text-[#F7F5DE]/35 font-medium">{m.label}</p>
                        </div>
                        <p className="font-display text-2xl font-bold" style={{ color: m.color }}>{m.value}</p>
                        <p className="text-[10px] text-[#F7F5DE]/30 mt-1">{m.sub}</p>
                      </div>
                    </AnimatedSection>
                  );
                })}
              </div>

              {/* Score gauges */}
              <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-6">
                <p className="text-xs font-bold tracking-widest text-[#F7F5DE]/30 uppercase mb-5">Infrastructure Intelligence Scores</p>
                <div className="space-y-4">
                  {scores.map((s) => (
                    <div key={s.label}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-xs text-[#F7F5DE]/55">{s.label}</span>
                        <span className="text-xs font-bold" style={{ color: s.color }}>{s.value}/100</span>
                      </div>
                      <div className="w-full h-2 bg-white/6 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${s.value}%`, background: s.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Revenue breakdown */}
              <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-6">
                <p className="text-xs font-bold tracking-widest text-[#F7F5DE]/30 uppercase mb-5">Revenue Opportunity Breakdown</p>
                <div className="space-y-3">
                  {[
                    { label: "Current monthly bookings", value: currentBookings, suffix: " bookings", color: "#F7F5DE" },
                    { label: "Bookings with infrastructure", value: improvedBookings, suffix: " bookings", color: "#1F75FF" },
                    { label: "Additional monthly revenue", value: potentialMonthly, prefix: "$", suffix: "", color: "#10b981" },
                    { label: "Additional annual revenue", value: potentialAnnual, prefix: "$", suffix: "", color: "#a855f7" },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
                      <span className="text-xs text-[#F7F5DE]/45">{row.label}</span>
                      <span className="text-sm font-bold" style={{ color: row.color }}>
                        {row.prefix}{row.value >= 1000 ? (row.value / 1000).toFixed(1) + "k" : row.value}{row.suffix}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Package recommendation */}
              <div className="rounded-2xl p-6 border" style={{ background: `${pkg.color}08`, borderColor: `${pkg.color}25` }}>
                <p className="text-[10px] font-bold tracking-widest uppercase mb-3" style={{ color: pkg.color }}>Recommended Package</p>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-display text-xl font-bold text-[#F7F5DE]">{pkg.name}</p>
                    <p className="text-sm text-[#F7F5DE]/40 mt-0.5">Based on your infrastructure score</p>
                  </div>
                  <p className="font-display text-2xl font-bold" style={{ color: pkg.color }}>{pkg.price}</p>
                </div>
                <Link href="/contact"
                  className="flex items-center justify-center gap-2 w-full bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold py-3 rounded-[14px] text-sm transition-all hover:shadow-[0_0_20px_rgba(31,117,255,0.4)]">
                  Book Free Infrastructure Audit <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INFRASTRUCTURE RECOMMENDATIONS ───────────── */}
      <section className="py-20 px-6 bg-[#0D1322] border-y border-white/6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Infrastructure Systems</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight mb-4">
              Recommended Infrastructure Systems
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Booking Infrastructure™", icon: "📅", why: "Reduces friction between patient interest and confirmed appointment. A 3-step booking flow accessible from every page of your site." },
              { name: "CRM Infrastructure™", icon: "🗃", why: "Centralises all patient inquiries from every channel. Gives your team a real-time operational dashboard with no manual data entry." },
              { name: "AI Inquiry Assistant™", icon: "🤖", why: "Handles patient questions 24/7 — qualifying leads, providing treatment info, and routing high-intent patients toward booking. Response time: under 30 seconds." },
              { name: "Trust Architecture™", icon: "🏆", why: "Doctor credentials, treatment results, and social proof delivered in the first 3 seconds. The highest-leverage trust conversion mechanism." },
              { name: "Workflow Automation™", icon: "⚡", why: "Automates admin-heavy tasks: appointment reminders, follow-up sequences, review requests. Saves 8–15 staff hours per week on average." },
              { name: "Follow-Up Infrastructure™", icon: "🔁", why: "3-touchpoint re-engagement sequences for warm leads. Recovers 40–60% of patients who didn't book on first contact." },
            ].map((rec) => (
              <AnimatedSection key={rec.name}>
                <div className="bg-[#070A13] border border-white/8 rounded-xl p-5 h-full hover:border-white/14 transition-all">
                  <span className="text-2xl mb-3 block">{rec.icon}</span>
                  <p className="text-sm font-bold text-[#F7F5DE] mb-2">{rec.name}</p>
                  <p className="text-xs text-[#F7F5DE]/45 leading-relaxed">{rec.why}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── AUDIT LEAD CAPTURE ───────────────────────── */}
      <section id="audit" className="py-24 px-6 bg-[#070A13]">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Lead Magnet</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight mb-4">
              Unlock Your Free Mini Clinic Infrastructure Audit™
            </h2>
            <p className="text-[#F7F5DE]/45 text-sm max-w-lg mx-auto leading-relaxed">
              Get a strategic review of your clinic's booking flow, mobile experience, trust architecture, and operational infrastructure.
            </p>
          </AnimatedSection>

          {/* What you get */}
          <AnimatedSection delay={0.05} className="mb-10">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {["Booking Flow Analysis", "Mobile UX Review", "Trust Architecture Review", "Conversion Friction Analysis", "Infrastructure Score", "Operational Recommendations", "Opportunity Leakage Snapshot"].slice(0, 4).map((item) => (
                <div key={item} className="bg-[#0D1322] border border-white/8 rounded-xl p-4 text-center">
                  <CheckCircle2 size={18} className="text-[#1F75FF] mx-auto mb-2" />
                  <p className="text-xs text-[#F7F5DE]/65 font-medium leading-snug">{item}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            {!auditDone ? (
              <div className="bg-[#0D1322] border border-white/8 rounded-2xl overflow-hidden">
                {/* Step progress */}
                <div className="px-8 pt-7 pb-5 border-b border-white/6">
                  <div className="flex items-center gap-3">
                    {AUDIT_STEPS.map((step, i) => (
                      <div key={step} className="flex items-center gap-3">
                        <div className={`flex items-center gap-2 ${i === auditStep ? "text-[#F7F5DE]" : i < auditStep ? "text-[#1F75FF]" : "text-[#F7F5DE]/25"}`}>
                          <div className={`w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold transition-all ${
                            i < auditStep ? "bg-[#1F75FF] border-[#1F75FF] text-white" :
                            i === auditStep ? "border-[#1F75FF] text-[#1F75FF] bg-[#1F75FF]/10" :
                            "border-white/15"
                          }`}>
                            {i < auditStep ? <Check size={12} /> : i + 1}
                          </div>
                          <span className="text-xs font-medium hidden sm:block">{step}</span>
                        </div>
                        {i < AUDIT_STEPS.length - 1 && (
                          <div className={`flex-1 h-px w-8 ${i < auditStep ? "bg-[#1F75FF]" : "bg-white/10"}`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-8">
                  <AnimatePresence mode="wait">
                    {auditStep === 0 && (
                      <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {[
                            { key: "name", label: "Full Name", placeholder: "Dr. Sarah Khan" },
                            { key: "clinic", label: "Clinic Name", placeholder: "Luminance Aesthetics" },
                            { key: "email", label: "Email", placeholder: "sarah@clinic.com", type: "email" },
                            { key: "phone", label: "Phone / WhatsApp", placeholder: "+1 555 000 0000", type: "tel" },
                          ].map((f) => (
                            <div key={f.key} className="space-y-1.5">
                              <label className="text-xs font-medium text-[#F7F5DE]/40">{f.label}</label>
                              <input
                                type={f.type || "text"}
                                value={(form as any)[f.key]}
                                onChange={(e) => updateForm(f.key, e.target.value)}
                                placeholder={f.placeholder}
                                className="w-full bg-white/4 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/15 focus:outline-none focus:border-[#1F75FF]/40 transition-all"
                              />
                            </div>
                          ))}
                        </div>
                        <button onClick={() => setAuditStep(1)}
                          className="mt-6 flex items-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold px-7 py-3.5 rounded-[14px] text-sm transition-all">
                          Continue <ArrowRight size={14} />
                        </button>
                      </motion.div>
                    )}

                    {auditStep === 1 && (
                      <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {[
                            { key: "website", label: "Clinic Website", placeholder: "https://yourclinic.com" },
                            { key: "industry", label: "Clinic Type", placeholder: "e.g. Aesthetic, Dental, IVF..." },
                            { key: "monthlyLeadsStr", label: "Monthly Leads (approx)", placeholder: "e.g. 30" },
                          ].map((f) => (
                            <div key={f.key} className="space-y-1.5">
                              <label className="text-xs font-medium text-[#F7F5DE]/40">{f.label}</label>
                              <input
                                value={(form as any)[f.key]}
                                onChange={(e) => updateForm(f.key, e.target.value)}
                                placeholder={f.placeholder}
                                className="w-full bg-white/4 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/15 focus:outline-none focus:border-[#1F75FF]/40 transition-all"
                              />
                            </div>
                          ))}
                          <div className="sm:col-span-2 space-y-1.5">
                            <label className="text-xs font-medium text-[#F7F5DE]/40">Biggest Operational Problem</label>
                            <textarea
                              value={form.biggestProblem}
                              onChange={(e) => updateForm("biggestProblem", e.target.value)}
                              placeholder="e.g. Leads come in but we don't follow up fast enough..."
                              rows={3}
                              className="w-full bg-white/4 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/15 focus:outline-none focus:border-[#1F75FF]/40 transition-all resize-none"
                            />
                          </div>
                        </div>
                        <div className="flex gap-3 mt-6">
                          <button onClick={() => setAuditStep(0)} className="px-5 py-3 border border-white/10 text-[#F7F5DE]/40 text-sm rounded-[14px] hover:border-white/20 transition-all">← Back</button>
                          <button onClick={() => setAuditStep(2)}
                            className="flex items-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold px-7 py-3.5 rounded-[14px] text-sm transition-all">
                            Continue <ArrowRight size={14} />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {auditStep === 2 && (
                      <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {[
                            { key: "bookingSystem", label: "Current Booking System", placeholder: "e.g. Phone, WhatsApp, Calendly..." },
                            { key: "crm", label: "Current CRM", placeholder: "e.g. Spreadsheet, None, HubSpot..." },
                            { key: "automation", label: "Current Automation Usage", placeholder: "e.g. None, Basic email, etc." },
                            { key: "followup", label: "Follow-Up Process", placeholder: "e.g. Manual call, no follow-up..." },
                          ].map((f) => (
                            <div key={f.key} className="space-y-1.5">
                              <label className="text-xs font-medium text-[#F7F5DE]/40">{f.label}</label>
                              <input
                                value={(form as any)[f.key]}
                                onChange={(e) => updateForm(f.key, e.target.value)}
                                placeholder={f.placeholder}
                                className="w-full bg-white/4 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/15 focus:outline-none focus:border-[#1F75FF]/40 transition-all"
                              />
                            </div>
                          ))}
                          <div className="sm:col-span-2 space-y-1.5">
                            <label className="text-xs font-medium text-[#F7F5DE]/40">Biggest Infrastructure Frustration</label>
                            <textarea
                              value={form.frustration}
                              onChange={(e) => updateForm("frustration", e.target.value)}
                              placeholder="What keeps you up at night operationally?..."
                              rows={3}
                              className="w-full bg-white/4 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/15 focus:outline-none focus:border-[#1F75FF]/40 transition-all resize-none"
                            />
                          </div>
                        </div>
                        <div className="flex gap-3 mt-6">
                          <button onClick={() => setAuditStep(1)} className="px-5 py-3 border border-white/10 text-[#F7F5DE]/40 text-sm rounded-[14px] hover:border-white/20 transition-all">← Back</button>
                          <button onClick={handleAuditSubmit}
                            className="flex items-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold px-7 py-3.5 rounded-[14px] text-sm transition-all hover:shadow-[0_0_20px_rgba(31,117,255,0.4)]">
                            Generate My Audit <ArrowRight size={14} />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              // ── SAMPLE AUDIT PREVIEW ──────────────────
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <div className="bg-[#0D1322] border border-[#1F75FF]/20 rounded-2xl overflow-hidden">
                  <div className="px-7 py-5 border-b border-white/6 bg-[#1F75FF]/5 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold tracking-widest text-[#1F75FF] uppercase">Mini Clinic Infrastructure Audit™</p>
                      <p className="text-sm font-semibold text-[#F7F5DE] mt-0.5">{form.clinic || "Your Clinic"} — Preliminary Report</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-1 rounded-full">Generated</span>
                  </div>
                  <div className="p-7 space-y-6">
                    {/* Score row */}
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { label: "Infrastructure Score", value: infraScore, color: infraScore > 65 ? "#10b981" : infraScore > 40 ? "#f59e0b" : "#ef4444" },
                        { label: "Trust Score", value: trustScore, color: "#1F75FF" },
                        { label: "Booking Friction", value: 100 - bookingFriction, color: bookingFriction < 40 ? "#10b981" : "#ef4444" },
                      ].map((s) => (
                        <div key={s.label} className="bg-white/4 border border-white/8 rounded-xl p-4 text-center">
                          <p className="font-display text-2xl font-bold mb-1" style={{ color: s.color }}>{s.value}</p>
                          <p className="text-[10px] text-[#F7F5DE]/35">{s.label}</p>
                        </div>
                      ))}
                    </div>
                    {/* Recommendations */}
                    <div>
                      <p className="text-xs font-bold tracking-widest text-[#F7F5DE]/30 uppercase mb-3">Key Infrastructure Recommendations</p>
                      <div className="space-y-2.5">
                        {problems.slice(0, 4).map((id) => {
                          const p = PROBLEMS.find((x) => x.id === id);
                          return p ? (
                            <div key={id} className="flex items-center gap-3 bg-white/3 border border-white/6 rounded-xl p-3">
                              <XCircle size={14} className="text-red-400 shrink-0" />
                              <span className="text-xs text-[#F7F5DE]/65">{p.label} detected — infrastructure remediation recommended</span>
                            </div>
                          ) : null;
                        })}
                        <div className="flex items-center gap-3 bg-[#1F75FF]/5 border border-[#1F75FF]/15 rounded-xl p-3">
                          <BarChart3 size={14} className="text-[#1F75FF] shrink-0" />
                          <span className="text-xs text-[#F7F5DE]/65">Estimated monthly opportunity leakage: <strong className="text-[#F7F5DE]">{fmt(totalLeakage)}</strong></span>
                        </div>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-white/6">
                      <p className="text-xs text-[#F7F5DE]/35 mb-4">The full audit includes a 30-minute working session with a BlueWeb infrastructure specialist.</p>
                      <Link href="/contact"
                        className="flex items-center justify-center gap-2 w-full bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold py-3.5 rounded-[14px] text-sm transition-all hover:shadow-[0_0_20px_rgba(31,117,255,0.4)]">
                        Book Your Full Infrastructure Audit <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatedSection>
        </div>
      </section>

      {/* ── WHY CLINICS NEED INFRASTRUCTURE ──────────── */}
      <section className="py-20 px-6 bg-[#0D1322] border-y border-white/6">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-5">The Infrastructure Case</p>
              <h2 className="font-display text-3xl font-bold text-[#F7F5DE] tracking-tight mb-5">
                Modern Clinics Need Systems, Not Just a Website.
              </h2>
              <p className="text-[#F7F5DE]/50 text-sm leading-relaxed mb-6">
                A website shows you exist. Infrastructure proves you operate professionally, respond rapidly, and make it easy for patients to choose you — and keep coming back. The clinics growing fastest in 2025 are the ones that treat their digital operation as an infrastructure problem, not a design problem.
              </p>
              <div className="space-y-3">
                {["Operational visibility across all inquiry channels", "Booking systems that work while you sleep", "Patient experience that converts trust into appointments", "Automation that eliminates manual admin at scale"].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#1F75FF]/15 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={10} className="text-[#1F75FF]" />
                    </div>
                    <p className="text-sm text-[#F7F5DE]/65">{point}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label: "Website vs Infrastructure", a: "Shows you exist", b: "Converts visits to appointments" },
                { label: "Manual vs Automated", a: "Staff spend hours on follow-up", b: "System does it in seconds" },
                { label: "Single channel vs Connected", a: "Leads from one platform only", b: "All channels centralised in CRM" },
                { label: "Reactive vs Proactive", a: "Wait for patients to call", b: "System re-engages warm leads" },
              ].map((row) => (
                <div key={row.label} className="bg-[#070A13] border border-white/8 rounded-xl p-4">
                  <p className="text-[10px] font-bold text-[#F7F5DE]/25 uppercase tracking-widest mb-3">{row.label}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-start gap-2">
                      <XCircle size={13} className="text-red-400 shrink-0 mt-0.5" />
                      <p className="text-xs text-[#F7F5DE]/45">{row.a}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                      <p className="text-xs text-[#F7F5DE]/75">{row.b}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────── */}
      <section className="relative py-28 px-6 bg-[#070A13] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(31,117,255,0.1) 0%, transparent 70%)" }} />
        <AnimatedSection className="relative max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-5">Ready to Modernise</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F7F5DE] mb-5 tracking-tight leading-tight">
            Modernize The Infrastructure Behind Your Patient Experience.
          </h2>
          <p className="text-[#F7F5DE]/50 mb-10 text-base leading-relaxed">
            Book a free audit call. We'll identify exactly what's leaking and map the infrastructure needed to fix it.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] font-semibold px-8 py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_35px_rgba(31,117,255,0.6)] hover:scale-[1.02]">
              Book Infrastructure Audit →
            </Link>
            <Link href="/roi-calculator"
              className="inline-flex items-center justify-center gap-2 border border-white/12 text-[#F7F5DE] font-medium px-8 py-4 rounded-[14px] text-sm transition-all hover:border-white/22 hover:bg-white/4">
              Request ROI Strategy Call
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
