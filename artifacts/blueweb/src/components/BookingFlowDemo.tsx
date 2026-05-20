import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Smartphone, MessageCircle, Calendar, Database, Bell, CheckCircle2, ChevronRight } from "lucide-react";

const steps = [
  {
    id: "landing",
    icon: Smartphone,
    label: "Landing",
    title: "Patient Discovers Your Clinic",
    desc: "A potential patient searches for an aesthetic treatment in your city. Your SEO-optimised clinic appears in local search results. They land on a mobile-first, trust-architected website that communicates clinical authority within 3 seconds.",
    color: "#1F75FF",
    detail: "Mobile-optimised · Local SEO · Trust Architecture",
    metric: { value: "3s", label: "Time to establish trust" },
  },
  {
    id: "inquiry",
    icon: MessageCircle,
    label: "Inquiry",
    title: "Patient Makes an Inquiry",
    desc: "They tap the WhatsApp CTA — thumb-zone optimised — and send a message. Alternatively, they use the embedded contact form. Either way, their inquiry is captured in the CRM instantly, triggering an immediate automated response.",
    color: "#10b981",
    detail: "WhatsApp CTAs · Contact Form · Instant CRM Capture",
    metric: { value: "<30s", label: "AI response time" },
  },
  {
    id: "booking",
    icon: Calendar,
    label: "Booking",
    title: "Appointment Confirmed",
    desc: "The AI assistant qualifies the lead, answers treatment questions, and guides the patient toward booking. A 3-step booking flow removes all friction. Appointment is confirmed and logged — no phone call required.",
    color: "#a855f7",
    detail: "AI Qualification · 3-Step Flow · Auto-confirmation",
    metric: { value: "3 steps", label: "To confirmed booking" },
  },
  {
    id: "crm",
    icon: Database,
    label: "CRM",
    title: "Lead Enters Pipeline",
    desc: "The patient record is created in the CRM: contact details, treatment interest, inquiry channel, and booking status — all visible on the real-time dashboard. Your team has full operational visibility without manual data entry.",
    color: "#f59e0b",
    detail: "Pipeline Visibility · Auto-tagging · Staff Dashboard",
    metric: { value: "0", label: "Manual data entry steps" },
  },
  {
    id: "reminder",
    icon: Bell,
    label: "Reminder",
    title: "Automated Reminders Sent",
    desc: "24 hours before the appointment, an automated WhatsApp reminder is sent to the patient — reducing no-shows. If the appointment isn't confirmed, a follow-up sequence triggers automatically to re-engage the lead.",
    color: "#ec4899",
    detail: "24h Reminder · No-show Reduction · Re-engagement",
    metric: { value: "↓40%", label: "No-show rate reduction" },
  },
  {
    id: "appointment",
    icon: CheckCircle2,
    label: "Appointment",
    title: "Patient Arrives. Infrastructure Repeats.",
    desc: "The patient attends their appointment. Post-appointment, automated review requests and re-booking prompts run. The LTV loop begins. Every future interaction is captured — systematically growing the patient relationship.",
    color: "#1F75FF",
    detail: "Review Automation · Re-booking Prompts · LTV Loop",
    metric: { value: "∞", label: "System compounds" },
  },
];

export function BookingFlowDemo() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setActive((a) => {
        if (a >= steps.length - 1) { setPlaying(false); return a; }
        return a + 1;
      });
    }, 2200);
    return () => clearInterval(id);
  }, [playing]);

  const current = steps[active];
  const Icon = current.icon;

  return (
    <section className="py-28 px-6 bg-[#0D1322] border-y border-white/6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Interactive Booking Flow Demo</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4">
            Watch How a Patient Moves Through Your New Infrastructure
          </h2>
          <p className="text-[#F7F5DE]/45 text-sm max-w-md mx-auto leading-relaxed">
            From discovery to confirmed appointment — fully automated, systematically operated.
          </p>
        </div>

        {/* Step timeline */}
        <div className="flex items-center justify-center gap-0 mb-12 overflow-x-auto pb-2">
          {steps.map((step, i) => {
            const StepIcon = step.icon;
            const isActive = i === active;
            const isPast = i < active;
            return (
              <div key={step.id} className="flex items-center shrink-0">
                <button
                  onClick={() => { setPlaying(false); setActive(i); }}
                  className="flex flex-col items-center gap-2 group"
                >
                  <motion.div
                    animate={{
                      scale: isActive ? 1.15 : 1,
                      boxShadow: isActive ? `0 0 20px ${step.color}50` : "none",
                    }}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl border flex items-center justify-center transition-colors duration-300"
                    style={{
                      background: isActive ? `${step.color}20` : isPast ? `${step.color}10` : "rgba(255,255,255,0.04)",
                      borderColor: isActive ? `${step.color}60` : isPast ? `${step.color}30` : "rgba(255,255,255,0.1)",
                    }}
                  >
                    <StepIcon size={16} style={{ color: isActive || isPast ? step.color : "rgba(255,255,255,0.25)" }} />
                  </motion.div>
                  <span className="text-[10px] font-semibold hidden sm:block" style={{ color: isActive ? step.color : "rgba(255,255,255,0.3)" }}>
                    {step.label}
                  </span>
                </button>
                {i < steps.length - 1 && (
                  <div className="w-8 sm:w-12 h-px mx-1" style={{ background: i < active ? current.color : "rgba(255,255,255,0.08)" }} />
                )}
              </div>
            );
          })}
        </div>

        {/* Main display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Detail panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="bg-[#070A13] border border-white/8 rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: `${current.color}15`, border: `1px solid ${current.color}25` }}
                  >
                    <Icon size={19} style={{ color: current.color }} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: current.color }}>
                      Step {active + 1} of {steps.length}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#F7F5DE]">{current.title}</h3>
                  </div>
                </div>
                <p className="text-[#F7F5DE]/55 text-sm leading-relaxed mb-5">{current.desc}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {current.detail.split(" · ").map((tag) => (
                    <span key={tag} className="text-[10px] font-medium px-2.5 py-1 rounded-full border" style={{ color: `${current.color}90`, background: `${current.color}10`, borderColor: `${current.color}20` }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="bg-white/4 border border-white/6 rounded-xl p-4 flex items-center gap-4">
                  <p className="font-display text-2xl font-bold" style={{ color: current.color }}>{current.metric.value}</p>
                  <p className="text-xs text-[#F7F5DE]/40">{current.metric.label}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Visual flow card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`visual-${active}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4 }}
            >
              <div className="bg-[#070A13] border border-white/8 rounded-2xl p-6 space-y-3">
                <p className="text-[10px] font-bold tracking-widest text-[#F7F5DE]/20 uppercase">Patient Journey — Live View</p>
                {steps.map((s, i) => {
                  const SIcon = s.icon;
                  const isCurrentStep = i === active;
                  const isPastStep = i < active;
                  return (
                    <motion.div
                      key={s.id}
                      animate={{ opacity: isCurrentStep ? 1 : isPastStep ? 0.6 : 0.25 }}
                      className="flex items-center gap-3 py-2.5 px-3.5 rounded-xl border transition-all duration-300"
                      style={{
                        background: isCurrentStep ? `${s.color}10` : "transparent",
                        borderColor: isCurrentStep ? `${s.color}30` : "transparent",
                      }}
                    >
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: isCurrentStep ? `${s.color}20` : "rgba(255,255,255,0.04)" }}>
                        <SIcon size={14} style={{ color: isPastStep || isCurrentStep ? s.color : "rgba(255,255,255,0.2)" }} />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-[#F7F5DE]" style={{ color: isCurrentStep ? "#F7F5DE" : undefined }}>{s.label}</p>
                        <p className="text-[10px] text-[#F7F5DE]/30">{s.detail.split(" · ")[0]}</p>
                      </div>
                      {isPastStep && <CheckCircle2 size={13} className="shrink-0" style={{ color: s.color }} />}
                      {isCurrentStep && (
                        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}
                          className="w-2 h-2 rounded-full shrink-0" style={{ background: s.color }} />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <button
            onClick={() => { setActive(0); setPlaying(true); }}
            className="inline-flex items-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold px-6 py-3 rounded-[14px] text-sm transition-all hover:shadow-[0_0_20px_rgba(31,117,255,0.4)]"
          >
            {playing ? "Playing..." : "▶ Play Full Journey"}
          </button>
          <div className="flex items-center gap-2">
            <button onClick={() => { setPlaying(false); setActive((a) => Math.max(0, a - 1)); }}
              disabled={active === 0}
              className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center text-[#F7F5DE]/40 hover:text-[#F7F5DE] hover:border-white/20 disabled:opacity-30 transition-all">
              ←
            </button>
            <button onClick={() => { setPlaying(false); setActive((a) => Math.min(steps.length - 1, a + 1)); }}
              disabled={active === steps.length - 1}
              className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center text-[#F7F5DE]/40 hover:text-[#F7F5DE] hover:border-white/20 disabled:opacity-30 transition-all">
              →
            </button>
          </div>
          <Link href="/contact" className="inline-flex items-center gap-2 border border-white/12 text-[#F7F5DE]/60 hover:text-[#F7F5DE] font-medium px-6 py-3 rounded-[14px] text-sm transition-all hover:border-white/22">
            Build This for My Clinic <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
