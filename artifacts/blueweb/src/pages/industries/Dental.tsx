import { Link } from "wouter";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ArrowRight, Check, XCircle, CheckCircle2 } from "lucide-react";

const problems = [
  { icon: "📅", title: "High Appointment No-Show Rates", desc: "Dental no-show rates average 15–30% without systematic reminders. Each missed appointment costs you a treatment slot you can never recover." },
  { icon: "🔍", title: "Invisible to Local Search", desc: "Patients searching 'dentist near me' don't see you. Without structured local SEO, you're competing on word-of-mouth alone." },
  { icon: "😰", title: "Fear and Anxiety Barrier", desc: "Dental anxiety affects 36% of patients. Without trust architecture addressing it head-on, anxious patients choose competitors with better-communicated care standards." },
  { icon: "💳", title: "Payment Complexity Friction", desc: "Patients who don't understand your payment options abandon before booking. Transparent pricing infrastructure removes the biggest pre-booking barrier." },
  { icon: "📱", title: "Website Not Mobile-Optimised", desc: "63% of dental searches happen on mobile. A slow, desktop-only site means most of your potential new patients have a terrible first impression." },
  { icon: "🔄", title: "Recall System Missing", desc: "6-month recall patients aren't contacted systematically. Automated recall sequences are the highest-ROI retention mechanism in dental." },
];

const solutions = [
  { name: "Local SEO Infrastructure", desc: "Treatment-specific pages, schema markup, and Google Business optimisation that surfaces you when patients search for exactly your services in your area." },
  { name: "Dental Anxiety Trust System", desc: "Doctor profiles, sedation options, patient stories, and clinical credibility placed strategically to reduce the anxiety barrier before the first booking." },
  { name: "Online Booking System", desc: "A friction-free booking flow where patients choose treatment type, preferred time, and dentist — all without a phone call." },
  { name: "Recall Automation", desc: "6-month recall sequences sent via WhatsApp and email automatically. The most profitable patient acquisition strategy you're likely not doing." },
  { name: "Payment Transparency Layer", desc: "Clear treatment pricing, payment plan summaries, and insurance note integration — removing the #1 pre-booking objection." },
  { name: "No-Show Prevention System", desc: "48h + 24h automated reminders with one-tap confirmation links that reduce missed appointments by 30–40%." },
];

const stats = [
  { value: "63%", label: "Of dental searches happen on mobile" },
  { value: "15–30%", label: "Industry average no-show rate without reminders" },
  { value: "4.7×", label: "ROI on automated recall systems vs manual outreach" },
  { value: "36%", label: "Of patients experience dental anxiety affecting booking" },
];

export default function Dental() {
  return (
    <div className="bg-[#070A13] min-h-screen">

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 20%, rgba(16,185,129,0.07) 0%, transparent 70%)" }} />
        <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase bg-emerald-400/10 border border-emerald-400/20 px-3 py-1.5 rounded-full">Industry</span>
              <span className="text-[10px] font-bold tracking-widest text-[#F7F5DE]/25 uppercase">Dental Clinics & Practices</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-6">
              Infrastructure Built for<br />
              <span className="text-emerald-400">Dental Practice Growth.</span>
            </h1>
            <p className="text-[#F7F5DE]/50 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              Dental clinics lose bookings to local SEO gaps, no-show epidemics, and anxiety-barrier friction. BlueWeb engineers the infrastructure that removes all three.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold px-7 py-3.5 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.5)] hover:scale-[1.02]">
                Book Dental Practice Audit <ArrowRight size={14} />
              </Link>
              <Link href="/diagnostic" className="inline-flex items-center justify-center gap-2 border border-white/12 text-[#F7F5DE]/65 hover:text-[#F7F5DE] font-medium px-7 py-3.5 rounded-[14px] text-sm transition-all hover:border-white/22 hover:bg-white/4">
                Run Diagnostic
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 px-6 bg-[#0D1322] border-y border-white/6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <AnimatedSection key={s.label} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -3, borderColor: "rgba(16,185,129,0.3)" }}
                  className="bg-[#070A13] border border-white/8 rounded-xl p-5 text-center transition-all duration-300"
                >
                  <p className="font-display text-2xl sm:text-3xl font-bold mb-1.5 text-emerald-400">{s.value}</p>
                  <p className="text-[11px] text-[#F7F5DE]/35 leading-snug">{s.label}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="py-24 px-6 bg-[#070A13]">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest text-emerald-400 uppercase mb-4">The Infrastructure Gap</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight mb-4">
              Why Dental Clinics Struggle to Fill Their Appointment Books
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {problems.map((p, i) => (
              <AnimatedSection key={p.title} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -4, borderColor: "rgba(255,255,255,0.14)" }}
                  className="bg-[#0D1322] border border-white/8 rounded-xl p-5 h-full cursor-default transition-all duration-300"
                >
                  <span className="text-2xl mb-3 block">{p.icon}</span>
                  <p className="text-sm font-bold text-[#F7F5DE] mb-2">{p.title}</p>
                  <p className="text-xs text-[#F7F5DE]/45 leading-relaxed">{p.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-24 px-6 bg-[#0D1322] border-y border-white/6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">BlueWeb Infrastructure</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight mb-4">
              Infrastructure Systems for Dental Practice Growth
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {solutions.map((s, i) => (
              <AnimatedSection key={s.name} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -4, borderColor: "rgba(16,185,129,0.25)" }}
                  className="bg-[#070A13] border border-white/8 rounded-xl p-5 h-full cursor-default transition-all duration-300 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-400/10 border border-emerald-400/15 flex items-center justify-center mb-4 group-hover:bg-emerald-400/20 transition-all">
                    <Check size={14} className="text-emerald-400" />
                  </div>
                  <p className="text-sm font-bold text-[#F7F5DE] mb-2">{s.name}</p>
                  <p className="text-xs text-[#F7F5DE]/45 leading-relaxed">{s.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After */}
      <section className="py-24 px-6 bg-[#070A13]">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-[#F7F5DE] tracking-tight mb-4">
              Dental Clinic: Before vs After BlueWeb Infrastructure
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { before: "Patients can only book by calling during hours", after: "Online booking open 24/7 from any page" },
                { before: "No-show rate 20–35% with no mitigation", after: "Automated reminders cut no-shows by 34%" },
                { before: "Invisible in Google for key treatments", after: "Local SEO targets high-intent search queries" },
                { before: "Anxiety barrier not addressed on website", after: "Trust architecture reduces appointment fear" },
                { before: "Recall patients contacted manually or not at all", after: "Automated recall sequences generate returning visits" },
                { before: "Payment/pricing confusion deters booking", after: "Transparent pricing removes pre-booking hesitation" },
              ].map((row, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="bg-[#0D1322] border border-white/8 rounded-xl p-4"
                >
                  <div className="flex items-start gap-2.5 mb-2.5">
                    <XCircle size={13} className="text-red-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-[#F7F5DE]/40">{row.before}</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-[#F7F5DE]/75 font-medium">{row.after}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 px-6 bg-[#0D1322] border-t border-white/6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(16,185,129,0.06) 0%, transparent 70%)" }} />
        <AnimatedSection className="relative max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest text-emerald-400 uppercase mb-5">Dental Infrastructure</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] mb-5 tracking-tight leading-tight">
            Fill Your Appointment Book. Reduce No-Shows. Build a Recall Engine That Runs Itself.
          </h2>
          <p className="text-[#F7F5DE]/45 text-sm leading-relaxed mb-8 max-w-lg mx-auto">
            Book a free 30-minute infrastructure audit for your dental practice.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold px-8 py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.5)] hover:scale-[1.02]">
              Book Free Dental Audit <ArrowRight size={14} />
            </Link>
            <Link href="/roi-calculator" className="inline-flex items-center justify-center gap-2 border border-white/12 text-[#F7F5DE]/60 hover:text-[#F7F5DE] font-medium px-8 py-4 rounded-[14px] text-sm transition-all hover:border-white/22 hover:bg-white/4">
              Calculate Your ROI
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
