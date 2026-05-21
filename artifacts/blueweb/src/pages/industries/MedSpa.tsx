import { Link } from "wouter";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import {
  ArrowRight, Check, XCircle, CheckCircle2, TrendingUp,
  Calendar, MessageCircle, Star, Users, Zap, BarChart3
} from "lucide-react";

const problems = [
  { icon: "💉", title: "Seasonal Demand Spikes", desc: "Pre-summer and pre-wedding seasons flood your inbox — then go quiet. Without infrastructure, you lose bookings during peaks and struggle to fill the troughs." },
  { icon: "🔁", title: "Membership Revenue Leaking", desc: "Membership clients cancel quietly. Without automated re-engagement and usage reminders, recurring revenue erodes without you noticing." },
  { icon: "📱", title: "Instagram-to-Booking Gap", desc: "Your Instagram drives interest but converting DMs to appointments is manual, slow, and inconsistent. Leads fall through daily." },
  { icon: "⭐", title: "Before/After Results Hidden", desc: "Your best work — transformation photos, client reviews, doctor profiles — sits buried or missing. Trust converts. Absence kills it." },
  { icon: "🗓", title: "Complex Treatment Scheduling", desc: "Multi-session treatments (laser, injectables, peels) require coordination. Without a system, scheduling errors erode client trust." },
  { icon: "📞", title: "Consultation No-Shows", desc: "Complimentary consultations get no-show rates of 30–50% without structured confirmation and reminder sequences." },
];

const solutions = [
  { name: "Treatment Showcase System", desc: "Premium galleries organized by concern — anti-aging, contouring, skin texture, body sculpting — with clinical credibility built in." },
  { name: "Multi-Step Booking Flow", desc: "A 3-step treatment selection + appointment flow that captures treatment interest, preferred dates, and contact details in one seamless session." },
  { name: "Instagram Lead Bridge", desc: "WhatsApp CTA integration that converts Instagram traffic into qualified inquiries without manual DM handling." },
  { name: "Consultation Confirmation System", desc: "Automated 48h + 24h reminders with pre-consultation intake links that reduce no-shows by up to 40%." },
  { name: "Membership Retention Infrastructure", desc: "Automated usage nudges, renewal reminders, and loyalty touchpoints that keep your recurring revenue intact." },
  { name: "Trust Architecture", desc: "Doctor credentials, certifications, before/after results, and patient stories — strategically placed to reduce decision friction at every scroll depth." },
];

const stats = [
  { value: "34%", label: "Average no-show reduction with reminder systems" },
  { value: "2.8×", label: "More inquiries from mobile-optimised landing pages" },
  { value: "61%", label: "Of med spa clients discovered the clinic on Instagram" },
  { value: "$285", label: "Average lifetime value uplift per retained member" },
];

export default function MedSpa() {
  return (
    <div className="bg-[#070A13] min-h-screen">

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 20%, rgba(168,85,247,0.08) 0%, transparent 70%)" }} />
        <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[10px] font-bold tracking-widest text-[#a855f7] uppercase bg-[#a855f7]/10 border border-[#a855f7]/20 px-3 py-1.5 rounded-full">Industry</span>
              <span className="text-[10px] font-bold tracking-widest text-[#F7F5DE]/25 uppercase">Med Spa & Aesthetic Centres</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-6">
              Infrastructure Built for<br />
              <span style={{ color: "#a855f7" }}>Med Spa Growth.</span>
            </h1>
            <p className="text-[#F7F5DE]/50 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              Premium aesthetic practices need more than a website. They need booking infrastructure that converts Instagram interest into confirmed appointments — and keeps clients coming back.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold px-7 py-3.5 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.5)] hover:scale-[1.02]">
                Book Med Spa Audit <ArrowRight size={14} />
              </Link>
              <Link href="/package-recommender" className="inline-flex items-center justify-center gap-2 border border-white/12 text-[#F7F5DE]/65 hover:text-[#F7F5DE] font-medium px-7 py-3.5 rounded-[14px] text-sm transition-all hover:border-white/22 hover:bg-white/4">
                Find Your Package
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
                  whileHover={{ y: -3, borderColor: "rgba(168,85,247,0.3)" }}
                  className="bg-[#070A13] border border-white/8 rounded-xl p-5 text-center transition-all duration-300"
                >
                  <p className="font-display text-2xl sm:text-3xl font-bold mb-1.5" style={{ color: "#a855f7" }}>{s.value}</p>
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
            <p className="text-xs font-semibold tracking-widest text-[#a855f7] uppercase mb-4">The Infrastructure Gap</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight mb-4">
              Why Med Spas Lose Bookings They've Already Earned
            </h2>
            <p className="text-[#F7F5DE]/40 text-sm max-w-lg mx-auto leading-relaxed">
              Most aesthetic clinics have excellent clinical results. The gap between quality care and full appointment books is always infrastructure.
            </p>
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
              Systems Built for Aesthetic Practice Growth
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {solutions.map((s, i) => (
              <AnimatedSection key={s.name} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -4, borderColor: "rgba(168,85,247,0.25)" }}
                  className="bg-[#070A13] border border-white/8 rounded-xl p-5 h-full cursor-default transition-all duration-300 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#a855f7]/10 border border-[#a855f7]/15 flex items-center justify-center mb-4 transition-all group-hover:bg-[#a855f7]/20">
                    <Check size={14} className="text-[#a855f7]" />
                  </div>
                  <p className="text-sm font-bold text-[#F7F5DE] mb-2">{s.name}</p>
                  <p className="text-xs text-[#F7F5DE]/45 leading-relaxed">{s.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After comparison */}
      <section className="py-24 px-6 bg-[#070A13]">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-[#F7F5DE] tracking-tight mb-4">
              Med Spa: Before vs After BlueWeb Infrastructure
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { before: "Bookings only via phone call", after: "24/7 online booking from any page" },
                { before: "Instagram DMs handled manually", after: "WhatsApp bridge automates lead capture" },
                { before: "Consultation no-show rate 30–45%", after: "Automated reminders cut no-shows by 34%" },
                { before: "Before/after gallery hidden or absent", after: "Trust architecture with clinical proof" },
                { before: "Membership clients cancel silently", after: "Retention sequences re-engage at-risk clients" },
                { before: "No visibility on lead sources", after: "Real-time dashboard tracks every channel" },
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
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(168,85,247,0.07) 0%, transparent 70%)" }} />
        <AnimatedSection className="relative max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest text-[#a855f7] uppercase mb-5">Med Spa Infrastructure</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] mb-5 tracking-tight leading-tight">
            Your Aesthetic Practice Deserves Infrastructure That Matches Your Clinical Quality.
          </h2>
          <p className="text-[#F7F5DE]/45 text-sm leading-relaxed mb-8 max-w-lg mx-auto">
            Book a free 30-minute infrastructure audit. We'll map exactly what's costing you bookings and what it would take to fix it.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold px-8 py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.5)] hover:scale-[1.02]">
              Book Free Med Spa Audit <ArrowRight size={14} />
            </Link>
            <Link href="/diagnostic" className="inline-flex items-center justify-center gap-2 border border-white/12 text-[#F7F5DE]/60 hover:text-[#F7F5DE] font-medium px-8 py-4 rounded-[14px] text-sm transition-all hover:border-white/22 hover:bg-white/4">
              Run Diagnostic Quiz
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
