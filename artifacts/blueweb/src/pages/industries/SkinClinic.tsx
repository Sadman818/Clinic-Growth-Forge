import { Link } from "wouter";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ArrowRight, Check, XCircle, CheckCircle2 } from "lucide-react";

const problems = [
  { icon: "🔬", title: "Treatment Complexity Confusion", desc: "Skin clinics offer 20–40+ treatments. Without clear categorisation and condition-to-treatment mapping, patients can't find what they need — and bounce." },
  { icon: "🧴", title: "Consultation Conversion Gap", desc: "Patients book a free consultation but never return for the treatment. Without a post-consultation follow-up system, 40–60% of warm leads go cold." },
  { icon: "📸", title: "Results Not Showcased Effectively", desc: "Dermatological results — pigmentation correction, acne clearing, skin texture improvement — are your best marketing. Most clinics bury them or omit them entirely." },
  { icon: "⚡", title: "Slow Response to Online Inquiries", desc: "Skin treatment inquiries are high-intent and time-sensitive. Slow responses train patients to expect poor service before they've even visited." },
  { icon: "🏥", title: "Doctor Authority Not Communicated", desc: "Dermatology requires deep trust. Without prominently communicating dermatologist credentials, qualifications, and clinical philosophy, you lose patients to competition." },
  { icon: "📊", title: "No Package or Program Visibility", desc: "Multi-session treatment packages, membership programs, and homecare product lines go unconverted because the infrastructure to present and sell them doesn't exist." },
];

const solutions = [
  { name: "Condition-to-Treatment Map", desc: "A structured treatment finder by skin concern — acne, pigmentation, anti-aging, redness — guiding patients to the right service in under 60 seconds." },
  { name: "Clinical Results Showcase", desc: "Before/after galleries, patient stories, and outcome statistics — strategically placed with clinical credibility to convert trust into consultations." },
  { name: "Dermatologist Authority Architecture", desc: "Doctor profiles with qualifications, specialisations, published research, and clinical philosophy — the infrastructure of expert authority." },
  { name: "Post-Consultation Follow-Up System", desc: "Automated WhatsApp sequences sent 24h and 72h after consultations — recapturing the 40–60% of warm leads who leave without booking a treatment." },
  { name: "Treatment Package Showcase", desc: "Structured presentation of multi-session packages with expected outcomes, timelines, and before/after evidence for each programme." },
  { name: "Mobile Skin Treatment Experience", desc: "Mobile-first design optimised for skin treatment discovery — large imagery, concern-based navigation, and a frictionless inquiry path from any page." },
];

const stats = [
  { value: "40–60%", label: "Of post-consultation leads go cold without follow-up" },
  { value: "3.1×", label: "More treatment bookings with structured results showcase" },
  { value: "78%", label: "Of skin clinic patients research before booking" },
  { value: "22%", label: "Average uplift in package sales from treatment comparison pages" },
];

export default function SkinClinic() {
  return (
    <div className="bg-[#070A13] min-h-screen">

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 20%, rgba(56,189,248,0.07) 0%, transparent 70%)" }} />
        <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[10px] font-bold tracking-widest text-sky-400 uppercase bg-sky-400/10 border border-sky-400/20 px-3 py-1.5 rounded-full">Industry</span>
              <span className="text-[10px] font-bold tracking-widest text-[#F7F5DE]/25 uppercase">Skin Clinics & Dermatology</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-6">
              Infrastructure Built for<br />
              <span className="text-sky-400">Skin Clinic Growth.</span>
            </h1>
            <p className="text-[#F7F5DE]/50 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              Skin clinics and dermatology centres lose bookings to treatment complexity confusion, post-consultation drop-off, and missing clinical authority signals. BlueWeb fixes the infrastructure behind all three.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold px-7 py-3.5 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.5)] hover:scale-[1.02]">
                Book Skin Clinic Audit <ArrowRight size={14} />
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
                  whileHover={{ y: -3, borderColor: "rgba(56,189,248,0.3)" }}
                  className="bg-[#070A13] border border-white/8 rounded-xl p-5 text-center transition-all duration-300"
                >
                  <p className="font-display text-2xl sm:text-3xl font-bold mb-1.5 text-sky-400">{s.value}</p>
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
            <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase mb-4">The Infrastructure Gap</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight mb-4">
              Why Skin Clinics Lose Patients Despite Excellent Clinical Results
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
              Infrastructure Systems for Dermatology & Skin Clinic Growth
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {solutions.map((s, i) => (
              <AnimatedSection key={s.name} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -4, borderColor: "rgba(56,189,248,0.25)" }}
                  className="bg-[#070A13] border border-white/8 rounded-xl p-5 h-full cursor-default transition-all duration-300 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-sky-400/10 border border-sky-400/15 flex items-center justify-center mb-4 group-hover:bg-sky-400/20 transition-all">
                    <Check size={14} className="text-sky-400" />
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
              Skin Clinic: Before vs After BlueWeb Infrastructure
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { before: "Treatment list overwhelms, no filtering by concern", after: "Condition-based navigation guides patients in under 60s" },
                { before: "Post-consultation follow-up is manual or absent", after: "Automated sequences recover 40–60% of warm leads" },
                { before: "Clinical results visible only on request", after: "Before/after showcase builds trust at every scroll depth" },
                { before: "Doctor credentials buried or absent", after: "Authority architecture builds trust before inquiry" },
                { before: "Package upsell relies on in-person staff", after: "Structured package pages convert online, 24/7" },
                { before: "Instagram traffic has no clear booking path", after: "WhatsApp bridge captures and qualifies leads automatically" },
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
                    <CheckCircle2 size={13} className="text-sky-400 shrink-0 mt-0.5" />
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
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(56,189,248,0.06) 0%, transparent 70%)" }} />
        <AnimatedSection className="relative max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest text-sky-400 uppercase mb-5">Skin Clinic Infrastructure</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] mb-5 tracking-tight leading-tight">
            Your Clinical Results Deserve an Infrastructure That Communicates Them.
          </h2>
          <p className="text-[#F7F5DE]/45 text-sm leading-relaxed mb-8 max-w-lg mx-auto">
            Book a free infrastructure audit for your skin clinic or dermatology practice.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold px-8 py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.5)] hover:scale-[1.02]">
              Book Free Skin Clinic Audit <ArrowRight size={14} />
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
