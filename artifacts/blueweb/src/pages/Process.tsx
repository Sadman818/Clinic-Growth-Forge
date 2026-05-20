import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Search, Map, Hammer, Rocket } from "lucide-react";
import { Link } from "wouter";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Audit",
    headline: "Understand before we touch anything.",
    description:
      "We review your current website, booking flow, and missed patient touchpoints. This isn't a sales call — it's a diagnostic. Free, zero obligation, and useful whether you work with us or not.",
    detail: "Typically 30 minutes.",
  },
  {
    number: "02",
    icon: Map,
    title: "Strategy",
    headline: "A clear action plan, not a proposal deck.",
    description:
      "We map out exactly what to build and why. No bloated agency presentations, no upsells. You get a precise plan for what your clinic needs — mobile, booking flow, trust signals — and we agree on scope before anything starts.",
    detail: "Delivered within 24 hours.",
  },
  {
    number: "03",
    icon: Hammer,
    title: "Build",
    headline: "Fast execution without cutting corners.",
    description:
      "Our team builds your system with precision. Premium design, clean code, real booking infrastructure — delivered in days, not weeks. You're kept in the loop without micromanaging us.",
    detail: "3–14 days depending on scope.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch",
    headline: "Go live with a system that works.",
    description:
      "You launch with confidence. We stay available during the critical first days to handle any edge cases. No disappearing act — we're accountable for results, not just delivery.",
    detail: "Launch day support included.",
  },
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div className="bg-[#0A0A0F] min-h-screen">
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <AnimatedSection className="mb-24 text-center">
          <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">How It Works</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4">
            Simple. Fast.<br />No chaos.
          </h1>
          <p className="text-[#F7F5DE]/55 text-base max-w-sm leading-relaxed mx-auto">
            Four steps. Clear expectations. Results you can see in your booking calendar.
          </p>
        </AnimatedSection>

        {/* Desktop: horizontal stepper */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-0 mb-20" ref={ref}>
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                transition={{ duration: 0.6, delay: index * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
                className="relative"
                data-testid={`card-process-step-${index + 1}`}
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="absolute top-8 left-1/2 w-full h-px bg-gradient-to-r from-[#2563EB]/40 to-white/8 z-0" />
                )}

                <div className="relative z-10 pr-8 pt-0">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-[#0F172A] border border-white/10 flex items-center justify-center text-[#2563EB] shrink-0">
                      <Icon size={22} />
                    </div>
                    <span className="font-display text-[11px] font-bold tracking-widest text-[#2563EB]/60 uppercase">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#F7F5DE] mb-2">{step.title}</h3>
                  <p className="text-sm font-medium text-[#CBD5E1] mb-3 leading-snug">{step.headline}</p>
                  <p className="text-sm text-[#CBD5E1]/60 leading-relaxed mb-4">{step.description}</p>
                  <span className="inline-block text-xs text-[#2563EB]/70 bg-[#2563EB]/8 border border-[#2563EB]/20 rounded-full px-3 py-1">
                    {step.detail}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile: vertical stepper */}
        <div className="lg:hidden space-y-0 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <AnimatedSection key={step.number} delay={index * 0.1}>
                <div className="relative flex gap-6 pb-12" data-testid={`card-process-step-mobile-${index + 1}`}>
                  {/* Vertical line */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-6 top-14 bottom-0 w-px bg-gradient-to-b from-[#2563EB]/30 to-transparent" />
                  )}

                  <div className="w-12 h-12 rounded-xl bg-[#0F172A] border border-white/10 flex items-center justify-center text-[#2563EB] shrink-0 z-10">
                    <Icon size={18} />
                  </div>

                  <div className="pt-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-bold tracking-widest text-[#2563EB]/60 uppercase">{step.number}</span>
                      <span className="text-[10px] text-[#CBD5E1]/30">·</span>
                      <h3 className="font-display text-lg font-bold text-[#F7F5DE]">{step.title}</h3>
                    </div>
                    <p className="text-sm font-medium text-[#CBD5E1] mb-2 leading-snug">{step.headline}</p>
                    <p className="text-sm text-[#CBD5E1]/60 leading-relaxed mb-3">{step.description}</p>
                    <span className="inline-block text-xs text-[#2563EB]/70 bg-[#2563EB]/8 border border-[#2563EB]/20 rounded-full px-3 py-1">
                      {step.detail}
                    </span>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        <AnimatedSection delay={0.4}>
          <div className="bg-[#0F172A] border border-white/8 rounded-2xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F7F5DE] mb-2">Ready to start your audit?</h3>
              <p className="text-[#CBD5E1] text-sm">Free, no commitment. Just a straight conversation about your clinic.</p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 bg-[#2563EB] text-[#F7F5DE] px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-[#1d4ed8] transition-all hover:shadow-[0_0_25px_rgba(37,99,235,0.5)] hover:scale-105"
              data-testid="link-process-cta"
            >
              Book a Free Audit
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
