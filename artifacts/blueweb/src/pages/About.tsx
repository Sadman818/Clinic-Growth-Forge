import { Link } from "wouter";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ArrowRight, ChevronRight, Target, Layers, Eye, Clock } from "lucide-react";

export default function About() {
  return (
    <div className="bg-[#070A13] min-h-screen">

      {/* ── HERO ───────────────────────────────────── */}
      <section className="pt-32 pb-24 px-6 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 50% at 50% 30%, rgba(31,117,255,0.09) 0%, transparent 70%)" }}
        />
        <div className="max-w-4xl mx-auto text-center relative">
          <AnimatedSection>
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-5">Our Philosophy</p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-[#F7F5DE] tracking-tight leading-[1.04] mb-7">
              Infrastructure<br />
              <span className="text-[#1F75FF]">First.</span> Always.
            </h1>
            <p className="text-[#F7F5DE]/55 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
              BlueWeb exists because most clinics have great clinical care and broken digital systems. We fix the systems — so the care can speak for itself.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── WHY CLINICS STRUGGLE ───────────────────── */}
      <section className="py-24 px-6 bg-[#0D1322] border-y border-white/6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-14">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">The Real Problem</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight max-w-2xl">
              Why Clinics Struggle Digitally — Even the Good Ones
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="space-y-5 text-[#F7F5DE]/55 text-sm leading-relaxed">
              <p>
                The clinics we work with are rarely struggling because of bad medicine. They're struggling because the operational layer between a patient's interest and their confirmed appointment is broken — and no one has taken the time to fix it properly.
              </p>
              <p>
                Most clinic websites were built to look good. Not to convert. Not to build trust at speed. Not to capture, manage, and follow up on every inquiry that comes through. The result is a quiet, invisible revenue leak — patients who found the clinic, considered it, and left for somewhere easier to engage with.
              </p>
              <p>
                Modern patients move fast. They search on mobile. They form trust opinions within seconds. They expect immediate responses. If your digital infrastructure isn't built around how modern patients actually behave, you're losing appointments you never knew you had.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { stat: "73%", desc: "of patients search for clinics on mobile — where most clinic websites fail them." },
                { stat: "<3s", desc: "Time a patient takes to form a trust judgment about a clinic's digital presence." },
                { stat: "78%", desc: "of patients book with the first clinic that responds to their inquiry." },
                { stat: "60%", desc: "of warm leads could be recovered with systematic 48-hour follow-up sequences." },
              ].map((item, i) => (
                <div key={i} className="bg-[#070A13] border border-white/8 rounded-2xl p-5">
                  <p className="font-display text-3xl font-bold text-[#1F75FF] mb-2">{item.stat}</p>
                  <p className="text-xs text-[#F7F5DE]/45 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MISSION ────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-5">Our Mission</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-6">
                We Build the Infrastructure That Turns Patient Interest Into Confirmed Appointments.
              </h2>
              <div className="space-y-4 text-[#F7F5DE]/55 text-sm leading-relaxed">
                <p>
                  BlueWeb is a Premium Appointment Growth Infrastructure company for modern clinics. We don't build websites. We build operational systems: conversion architecture, trust infrastructure, inquiry automation, CRM pipelines, booking flows, and dashboards — all engineered around a single outcome.
                </p>
                <p>
                  More confirmed appointments. Less operational overhead. Compounding growth.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="space-y-4">
                {[
                  {
                    icon: Target,
                    title: "Outcome-Driven, Not Output-Driven",
                    desc: "We measure success in confirmed bookings and reduced operational friction — not page views, bounce rates, or design awards.",
                  },
                  {
                    icon: Layers,
                    title: "Systems Over Projects",
                    desc: "We build operational systems that work autonomously. When a project ends, the infrastructure continues to compound.",
                  },
                  {
                    icon: Eye,
                    title: "Infrastructure Transparency",
                    desc: "Real-time dashboards and operational visibility are built into every system we deliver. You always know what's working.",
                  },
                  {
                    icon: Clock,
                    title: "Speed Without Compromise",
                    desc: "Clinics can't wait 6 months to see results. Our infrastructure is designed to create operational impact in weeks, not quarters.",
                  },
                ].map((item, i) => (
                  <div key={item.title} className="flex items-start gap-4 bg-[#0D1322] border border-white/8 rounded-2xl p-5">
                    <div className="w-10 h-10 rounded-xl bg-[#1F75FF]/10 border border-[#1F75FF]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <item.icon size={17} className="text-[#1F75FF]" />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#F7F5DE] mb-1.5">{item.title}</h3>
                      <p className="text-xs text-[#F7F5DE]/50 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── INFRASTRUCTURE PHILOSOPHY ──────────────── */}
      <section className="py-24 px-6 bg-[#0D1322] border-y border-white/6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-14 text-center">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Infrastructure Philosophy</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4 max-w-2xl mx-auto">
              Modern Patients Expect Modern Systems
            </h2>
            <p className="text-[#F7F5DE]/45 text-sm max-w-md mx-auto leading-relaxed">
              The standard for patient expectations has shifted permanently. The clinics adapting their infrastructure now are building advantages that compound.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: "Trust Built at Speed",
                desc: "Modern patients form trust opinions in seconds — not minutes. Your digital presence must communicate clinical authority, patient outcomes, and practitioner credibility before a single word is read.",
              },
              {
                title: "Friction-Free Booking",
                desc: "Every additional step between a patient's interest and their confirmed appointment is an opportunity to lose them. Infrastructure is how you eliminate those steps systematically.",
              },
              {
                title: "Systems That Work Without Staff",
                desc: "AI inquiry handling, automated follow-ups, and centralised CRM aren't luxuries — they're the operational baseline for a clinic that wants to grow without proportionally scaling headcount.",
              },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.08}>
                <div className="bg-[#070A13] border border-white/8 rounded-2xl p-7 h-full">
                  <div className="w-2 h-8 bg-[#1F75FF] rounded-full mb-5" />
                  <h3 className="font-display text-lg font-bold text-[#F7F5DE] mb-3 leading-snug">{item.title}</h3>
                  <p className="text-[#F7F5DE]/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY BLUEWEB EXISTS ─────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="mb-10">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Why BlueWeb Exists</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-8">
              Built Specifically for Clinics.
            </h2>
          </AnimatedSection>

          <AnimatedSection>
            <div className="space-y-6 text-[#F7F5DE]/55 text-sm leading-relaxed">
              <p>
                The clinic industry has a specific set of digital challenges that generic web agencies consistently fail to solve. Patient trust works differently. Booking psychology is different. The compliance considerations, the practitioner authority requirements, the mobile-first patient journey — all of it is specific to healthcare environments.
              </p>
              <p>
                BlueWeb was built to solve these challenges specifically — not generically. We don't take on e-commerce clients or SaaS companies. Every framework we've built, every system we deploy, every operational insight we bring is calibrated for the clinic environment.
              </p>
              <p>
                That specialisation is what makes the difference between a digital presence that looks good and one that actually generates appointments.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="mt-12">
            <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-7">
              <p className="font-display text-lg font-bold text-[#F7F5DE] mb-3 leading-snug">
                "We build the infrastructure layer between a clinic's clinical excellence and the patients who need it."
              </p>
              <p className="text-xs text-[#F7F5DE]/35">— BlueWeb, Operational Philosophy</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── LONG-TERM VISION ───────────────────────── */}
      <section className="py-24 px-6 bg-[#0D1322] border-y border-white/6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-14 text-center">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Long-Term Vision</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4 max-w-2xl mx-auto">
              Infrastructure That Compounds Over Time
            </h2>
            <p className="text-[#F7F5DE]/45 text-sm max-w-md mx-auto leading-relaxed">
              We're not building to deliver a project and move on. We're building operational relationships with clinics that want sustained, systematic growth.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { phase: "Phase 1", title: "Foundation", desc: "Premium website, trust architecture, mobile booking flow, and local SEO foundation." },
              { phase: "Phase 2", title: "Automation", desc: "AI inquiry handling, follow-up sequences, CRM integration, and pipeline visibility." },
              { phase: "Phase 3", title: "Optimisation", desc: "Conversion data analysis, A/B testing, booking flow refinement, and operational tuning." },
              { phase: "Phase 4", title: "Scale", desc: "Multi-location infrastructure, advanced automation architecture, and executive reporting systems." },
            ].map((item, i) => (
              <AnimatedSection key={item.phase} delay={i * 0.07}>
                <div className="bg-[#070A13] border border-white/8 rounded-2xl p-6 h-full">
                  <span className="text-[10px] font-bold tracking-widest text-[#1F75FF]/60 uppercase">{item.phase}</span>
                  <h3 className="font-display text-xl font-bold text-[#F7F5DE] mt-2 mb-3">{item.title}</h3>
                  <p className="text-xs text-[#F7F5DE]/45 leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────── */}
      <section className="py-28 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-5">
              Start With a Free Infrastructure Audit
            </h2>
            <p className="text-[#F7F5DE]/50 text-base leading-relaxed mb-10">
              A 30-minute conversation. We identify exactly where your current digital infrastructure is losing appointments — and what it would take to fix it.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] font-semibold px-8 py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_32px_rgba(31,117,255,0.55)] hover:scale-[1.02] active:scale-100"
              >
                Book Your Free Audit
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 border border-white/12 text-[#F7F5DE] font-semibold px-8 py-4 rounded-[14px] text-sm transition-all hover:border-white/22 hover:bg-white/4"
              >
                View Infrastructure Tiers
                <ChevronRight size={14} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
}
