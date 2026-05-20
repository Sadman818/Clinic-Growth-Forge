import { useState } from "react";
import { Link } from "wouter";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ArrowRight, ChevronRight, TrendingUp, Users, Clock, Zap } from "lucide-react";

function formatCurrency(val: number): string {
  if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`;
  return `$${val.toFixed(0)}`;
}

export default function ROICalculator() {
  const [monthlyVisitors, setMonthlyVisitors] = useState(500);
  const [currentConversion, setCurrentConversion] = useState(2);
  const [avgAppointmentValue, setAvgAppointmentValue] = useState(150);
  const [ltv, setLtv] = useState(4);

  const currentBookings = Math.floor(monthlyVisitors * (currentConversion / 100));
  const improvedConversion = Math.min(currentConversion * 3.5, 15);
  const improvedBookings = Math.floor(monthlyVisitors * (improvedConversion / 100));
  const additionalBookings = improvedBookings - currentBookings;
  const additionalMonthlyRevenue = additionalBookings * avgAppointmentValue;
  const additionalAnnualRevenue = additionalMonthlyRevenue * 12;
  const additionalLTVRevenue = additionalBookings * avgAppointmentValue * ltv * 12;

  const sliders = [
    {
      label: "Monthly Website Visitors",
      value: monthlyVisitors,
      min: 100,
      max: 10000,
      step: 100,
      format: (v: number) => v.toLocaleString(),
      onChange: setMonthlyVisitors,
    },
    {
      label: "Current Appointment Conversion Rate",
      value: currentConversion,
      min: 0.5,
      max: 10,
      step: 0.5,
      format: (v: number) => `${v}%`,
      onChange: setCurrentConversion,
    },
    {
      label: "Average Appointment Value",
      value: avgAppointmentValue,
      min: 50,
      max: 1000,
      step: 25,
      format: (v: number) => `$${v}`,
      onChange: setAvgAppointmentValue,
    },
    {
      label: "Average Patient Visits Per Year",
      value: ltv,
      min: 1,
      max: 12,
      step: 1,
      format: (v: number) => `${v}x`,
      onChange: setLtv,
    },
  ];

  return (
    <div className="bg-[#070A13] min-h-screen">

      {/* ── HERO ───────────────────────────────────── */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 50% at 50% 30%, rgba(31,117,255,0.09) 0%, transparent 70%)" }}
        />
        <div className="max-w-3xl mx-auto text-center relative">
          <AnimatedSection>
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-5">Infrastructure Intelligence</p>
            <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-6">
              How Much Is Your Current Infrastructure <span className="text-[#1F75FF]">Costing You?</span>
            </h1>
            <p className="text-[#F7F5DE]/55 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Most clinics are converting less than 2% of website visitors into appointments. The gap between where you are and where modern infrastructure can take you is the opportunity. Use this tool to estimate it.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── OPPORTUNITY CONTEXT ────────────────────── */}
      <section className="pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Users, value: "<2%", label: "Average clinic website conversion rate" },
              { icon: TrendingUp, value: "8–12%", label: "Conversion rate with optimised infrastructure" },
              { icon: Clock, value: "6h+", label: "Average inquiry response time without automation" },
              { icon: Zap, value: "<2m", label: "AI-assisted inquiry response time" },
            ].map((s, i) => (
              <AnimatedSection key={s.label} delay={i * 0.06}>
                <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-5 text-center">
                  <div className="w-9 h-9 rounded-lg bg-[#1F75FF]/10 border border-[#1F75FF]/20 flex items-center justify-center mx-auto mb-4">
                    <s.icon size={15} className="text-[#1F75FF]" />
                  </div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#F7F5DE] mb-1">{s.value}</p>
                  <p className="text-[10px] text-[#F7F5DE]/35 leading-snug">{s.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CALCULATOR ─────────────────────────────── */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Inputs */}
            <AnimatedSection>
              <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[#F7F5DE] mb-2">Your Current Situation</h2>
                <p className="text-xs text-[#F7F5DE]/35 mb-8 leading-relaxed">
                  Adjust the inputs to reflect your clinic. The calculator uses conservative estimates — actual infrastructure improvements depend on implementation quality.
                </p>

                <div className="space-y-8">
                  {sliders.map((slider) => (
                    <div key={slider.label}>
                      <div className="flex justify-between items-center mb-3">
                        <label className="text-xs font-semibold text-[#F7F5DE]/60">{slider.label}</label>
                        <span className="font-display text-lg font-bold text-[#1F75FF]">{slider.format(slider.value)}</span>
                      </div>
                      <input
                        type="range"
                        min={slider.min}
                        max={slider.max}
                        step={slider.step}
                        value={slider.value}
                        onChange={(e) => slider.onChange(Number(e.target.value))}
                        className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-[#1F75FF]"
                        style={{
                          background: `linear-gradient(to right, #1F75FF ${((slider.value - slider.min) / (slider.max - slider.min)) * 100}%, rgba(255,255,255,0.1) ${((slider.value - slider.min) / (slider.max - slider.min)) * 100}%)`,
                        }}
                      />
                      <div className="flex justify-between mt-1.5">
                        <span className="text-[10px] text-[#F7F5DE]/20">{slider.format(slider.min)}</span>
                        <span className="text-[10px] text-[#F7F5DE]/20">{slider.format(slider.max)}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/6">
                  <p className="text-[10px] text-[#F7F5DE]/25 italic leading-relaxed">
                    Infrastructure improvements "may" improve these figures. Estimates are illustrative. BlueWeb does not guarantee specific revenue outcomes. Actual results depend on clinic-specific factors including market, services, and existing digital presence.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Results */}
            <AnimatedSection delay={0.1}>
              <div className="space-y-4">

                {/* Current state */}
                <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-6">
                  <p className="text-xs font-bold tracking-widest text-[#F7F5DE]/35 uppercase mb-4">Current State</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] text-[#F7F5DE]/30 mb-1">Monthly Bookings from Web</p>
                      <p className="font-display text-3xl font-bold text-[#F7F5DE]">{currentBookings}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#F7F5DE]/30 mb-1">Monthly Revenue (Web)</p>
                      <p className="font-display text-3xl font-bold text-[#F7F5DE]">{formatCurrency(currentBookings * avgAppointmentValue)}</p>
                    </div>
                  </div>
                </div>

                {/* With infrastructure */}
                <div className="bg-[#0D1322] border border-[#1F75FF]/25 rounded-2xl p-6 shadow-[0_0_40px_rgba(31,117,255,0.08)]">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-xs font-bold tracking-widest text-[#1F75FF] uppercase">With Infrastructure</p>
                    <span className="text-[10px] text-[#F7F5DE]/30 italic">Estimated potential</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-5">
                    <div>
                      <p className="text-[10px] text-[#F7F5DE]/30 mb-1">Potential Monthly Bookings</p>
                      <p className="font-display text-3xl font-bold text-[#1F75FF]">{improvedBookings}</p>
                      <p className="text-[10px] text-emerald-400 mt-0.5">+{additionalBookings} additional</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#F7F5DE]/30 mb-1">Potential Monthly Revenue</p>
                      <p className="font-display text-3xl font-bold text-[#1F75FF]">{formatCurrency(improvedBookings * avgAppointmentValue)}</p>
                      <p className="text-[10px] text-emerald-400 mt-0.5">+{formatCurrency(additionalMonthlyRevenue)}/mo</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] text-[#F7F5DE]/30 mb-1">Additional Annual Revenue</p>
                        <p className="font-display text-2xl font-bold text-[#F7F5DE]">{formatCurrency(additionalAnnualRevenue)}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-[#F7F5DE]/30 mb-1">LTV Opportunity (1yr)</p>
                        <p className="font-display text-2xl font-bold text-[#F7F5DE]">{formatCurrency(additionalLTVRevenue)}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Conversion assumption */}
                <div className="bg-[#070A13] border border-white/6 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs text-[#F7F5DE]/30">Conversion Assumption</p>
                    <span className="text-xs font-bold text-[#F7F5DE]/60">{currentConversion}% → {improvedConversion.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-white/6 rounded-full h-1.5">
                    <div
                      className="h-1.5 rounded-full bg-gradient-to-r from-[#1F75FF] to-blue-400 transition-all duration-500"
                      style={{ width: `${Math.min((improvedConversion / 15) * 100, 100)}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-[#F7F5DE]/20 mt-2 italic">Based on BlueWeb infrastructure case study averages. Not a guarantee of outcome.</p>
                </div>

                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 w-full bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] font-semibold py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.5)] hover:scale-[1.01] active:scale-100"
                >
                  Book Your Free Infrastructure Audit
                  <ArrowRight size={14} />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── WHERE THE LEAKAGE HAPPENS ──────────────── */}
      <section className="py-24 px-6 bg-[#0D1322] border-y border-white/6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-14 text-center">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Booking Friction Explained</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4 max-w-2xl mx-auto">
              Where Your Appointments Are Being Lost Right Now
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                stage: "Discovery",
                issue: "Local Search Invisibility",
                desc: "Patients searching for your services in your area can't find you. Your Google Business Profile is incomplete. Your service pages don't target local intent.",
                leak: "Potential patients never reach your website.",
              },
              {
                stage: "First Impression",
                issue: "Trust Gap at Landing",
                desc: "Patients form trust judgments within 3 seconds. Without visible credentials, outcomes, and authority signals, a significant portion of visitors leave immediately.",
                leak: "High-intent visitors bounce before engaging.",
              },
              {
                stage: "Mobile Experience",
                issue: "Mobile Conversion Friction",
                desc: "73% of clinic searches happen on mobile. CTAs too small for thumbs. Booking flows requiring multiple steps. Load times exceeding 3 seconds. All of it costs appointments.",
                leak: "Most of your traffic converts at a fraction of its potential.",
              },
              {
                stage: "Inquiry",
                issue: "Unanswered or Delayed Response",
                desc: "78% of patients book with the first clinic to respond. A 6-hour response window after hours means competitors with automation capture those patients first.",
                leak: "Warm leads go cold. Competitors with AI capture them.",
              },
              {
                stage: "Follow-Up",
                issue: "No Systematic Re-Engagement",
                desc: "Patients who didn't book on their first visit receive no follow-up. Studies suggest 60% of these could be converted with 2–3 targeted touchpoints within 48 hours.",
                leak: "Warm leads quietly expire. No recovery mechanism exists.",
              },
              {
                stage: "Operations",
                issue: "No Pipeline Visibility",
                desc: "Without data on where patients are in the journey, what channels convert, and where drop-off happens — operational improvements are impossible to target precisely.",
                leak: "Infrastructure inefficiencies persist undetected.",
              },
            ].map((item, i) => (
              <AnimatedSection key={item.stage} delay={i * 0.06}>
                <div className="bg-[#070A13] border border-white/8 rounded-2xl p-6 h-full flex flex-col">
                  <span className="text-[10px] font-bold tracking-widest text-[#1F75FF]/60 uppercase mb-3">{item.stage}</span>
                  <h3 className="font-display text-base font-bold text-[#F7F5DE] mb-3 leading-snug">{item.issue}</h3>
                  <p className="text-[#F7F5DE]/45 text-sm leading-relaxed mb-5 flex-1">{item.desc}</p>
                  <div className="pt-4 border-t border-white/6">
                    <p className="text-[10px] text-red-400/70 italic">{item.leak}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── INFRASTRUCTURE ROI ─────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="mb-14 text-center">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Infrastructure vs. Ongoing Spend</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4">
              A System That Keeps Working
            </h2>
            <p className="text-[#F7F5DE]/45 text-sm max-w-md mx-auto leading-relaxed">
              Unlike advertising spend that stops the moment you stop paying, infrastructure compounds over time.
            </p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-7">
                <p className="text-xs font-bold tracking-widest text-[#F7F5DE]/35 uppercase mb-5">Traditional Agency Spend</p>
                <div className="space-y-3 text-sm">
                  {[
                    { item: "Social media management", cost: "$800–1,500/mo" },
                    { item: "Google/Meta ad spend", cost: "$1,000–3,000/mo" },
                    { item: "Email campaigns", cost: "$300–600/mo" },
                    { item: "Generic SEO retainer", cost: "$500–1,500/mo" },
                  ].map((r) => (
                    <div key={r.item} className="flex justify-between py-2 border-b border-white/6 last:border-0">
                      <span className="text-[#F7F5DE]/50">{r.item}</span>
                      <span className="text-[#F7F5DE]/70 font-medium">{r.cost}</span>
                    </div>
                  ))}
                  <div className="pt-3">
                    <p className="text-xs text-[#F7F5DE]/25 italic">Results stop when spending stops. No infrastructure built. No compounding effect.</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#0D1322] border border-[#1F75FF]/25 rounded-2xl p-7">
                <p className="text-xs font-bold tracking-widest text-[#1F75FF] uppercase mb-5">BlueWeb Infrastructure</p>
                <div className="space-y-3 text-sm">
                  {[
                    { item: "Complete website & trust architecture", cost: "One-time" },
                    { item: "AI inquiry system", cost: "One-time build" },
                    { item: "CRM & automation sequences", cost: "One-time build" },
                    { item: "Local SEO infrastructure", cost: "Compounds over time" },
                  ].map((r) => (
                    <div key={r.item} className="flex justify-between py-2 border-b border-white/6 last:border-0">
                      <span className="text-[#F7F5DE]/70">{r.item}</span>
                      <span className="text-[#1F75FF] font-medium text-xs">{r.cost}</span>
                    </div>
                  ))}
                  <div className="pt-3">
                    <p className="text-xs text-emerald-400/60 italic">Infrastructure keeps working after the project ends. Compounds over 12–36 months.</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────── */}
      <section className="py-20 px-6 border-t border-white/6">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-5">
              See Your Real Numbers
            </h2>
            <p className="text-[#F7F5DE]/50 text-sm leading-relaxed mb-8">
              A free 30-minute audit turns the calculator estimate into a specific, actionable infrastructure plan for your clinic.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] font-semibold px-8 py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_32px_rgba(31,117,255,0.55)] hover:scale-[1.02] active:scale-100"
              >
                Book Your Free Infrastructure Audit
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/case-study/femmederma"
                className="inline-flex items-center justify-center gap-2 border border-white/12 text-[#F7F5DE] font-semibold px-8 py-4 rounded-[14px] text-sm transition-all hover:border-white/22 hover:bg-white/4"
              >
                See a Real Case Study
                <ChevronRight size={14} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
}
