import { Check, Zap, ArrowRight, Star } from "lucide-react";
import { Link } from "wouter";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const plans = [
  {
    id: "starter",
    tag: "STARTER SYSTEM™",
    name: "Starter System™",
    price: "$749",
    priceSuffix: "starting at",
    description: "For clinics modernizing their digital foundation.",
    delivery: "3–4 Weeks",
    recommended: false,
    features: [
      "Premium Website System",
      "Mobile-First Architecture",
      "Booking Flow Integration",
      "WhatsApp & Email Integration",
      "Trust Architecture",
      "Local SEO Foundation",
      "Basic Analytics Setup",
    ],
  },
  {
    id: "growth",
    tag: "GROWTH INFRASTRUCTURE™",
    name: "Growth Infrastructure™",
    price: "$1,890",
    priceSuffix: "starting at",
    description: "For clinics building a complete digital operations system.",
    delivery: "6–7 Weeks",
    recommended: true,
    features: [
      "Everything in Starter System™",
      "AI Inquiry Assistant",
      "Purpose-Built CRM",
      "Automated Workflow Sequences",
      "Real-Time Operational Dashboard",
      "Advanced SEO Infrastructure",
      "Appointment Pipeline Visibility",
      "Conversion Tracking",
      "Ongoing Performance Monitoring",
    ],
  },
  {
    id: "custom",
    tag: "CUSTOM INFRASTRUCTURE™",
    name: "Custom Infrastructure™",
    price: "Custom",
    priceSuffix: "pricing",
    description: "For multi-location clinics and advanced operations.",
    delivery: "Custom Timeline",
    recommended: false,
    features: [
      "Full Custom Infrastructure Design",
      "Multi-Location Support",
      "Custom Integrations",
      "Dedicated Infrastructure Team",
      "Ongoing Operational Partnership",
      "Custom Automation Architecture",
      "Executive-Level Reporting",
    ],
  },
];

const testimonials = [
  {
    quote: "Our booking rate increased noticeably within the first month. The system just works.",
    author: "Aesthetic Clinic Director",
  },
  {
    quote: "Before BlueWeb, we had a website. Now we have something patients actually trust and use.",
    author: "Med Spa Owner",
  },
  {
    quote: "Fewer phone calls, more confirmed appointments. The operational difference is real.",
    author: "Dental Practice Manager",
  },
];

export default function Services() {
  return (
    <div className="bg-[#070A13] min-h-screen">
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">

        <AnimatedSection className="text-center mb-20">
          <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Infrastructure Investment</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-[#F7F5DE] mb-5 tracking-tight">
            Designed for Clinics at<br />Different Stages of Growth.
          </h1>
          <p className="text-[#F7F5DE]/55 text-lg max-w-xl mx-auto leading-relaxed">
            Three infrastructure tiers. Every plan is built to generate measurable operational improvement — not just a better-looking digital presence.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-20">
          {plans.map((plan, index) => (
            <AnimatedSection key={plan.id} delay={index * 0.08}>
              <div
                className={`relative rounded-2xl p-8 h-full flex flex-col border transition-all duration-300 group ${
                  plan.recommended
                    ? "bg-[#0D1322] border-[#1F75FF]/40 shadow-[0_0_50px_rgba(31,117,255,0.15)]"
                    : "bg-[#0D1322] border-white/8 hover:border-white/16"
                }`}
                data-testid={`card-service-${plan.id}`}
              >
                {plan.recommended && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-[#1F75FF] text-[#F7F5DE] text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full shadow-[0_0_20px_rgba(31,117,255,0.6)]">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <span className={`inline-block text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border mb-5 ${
                    plan.recommended
                      ? "text-[#1F75FF] border-[#1F75FF]/30 bg-[#1F75FF]/8"
                      : "text-[#F7F5DE]/40 border-white/10 bg-white/4"
                  }`}>
                    {plan.tag}
                  </span>
                  <p className="text-[#F7F5DE]/55 text-sm leading-relaxed">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <p className="text-[10px] text-[#F7F5DE]/30 uppercase tracking-wider mb-1">{plan.priceSuffix}</p>
                  <div className="font-display text-4xl font-bold text-[#F7F5DE] mb-2">
                    {plan.price}
                  </div>
                  <p className="text-[#F7F5DE]/40 text-sm flex items-center gap-1.5">
                    <Zap size={11} className="text-[#1F75FF]" />
                    {plan.id === "custom" ? "Fully custom timeline" : `Delivered in ${plan.delivery}`}
                  </p>
                </div>

                <ul className="space-y-3 mb-10 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <Check size={14} className="text-[#1F75FF] mt-0.5 shrink-0" />
                      <span className="text-[#F7F5DE]/70">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-[14px] text-sm font-semibold transition-all duration-200 ${
                    plan.recommended
                      ? "bg-[#1F75FF] text-[#F7F5DE] hover:bg-[#1a63d9] shadow-[0_0_20px_rgba(31,117,255,0.3)] hover:shadow-[0_0_30px_rgba(31,117,255,0.5)]"
                      : plan.id === "custom"
                      ? "bg-white/6 text-[#F7F5DE] border border-white/10 hover:bg-white/10 hover:border-[#1F75FF]/30"
                      : "bg-white/6 text-[#F7F5DE] border border-white/10 hover:bg-white/10 hover:border-white/20"
                  }`}
                  data-testid={`link-service-cta-${plan.id}`}
                >
                  {plan.id === "custom" ? "Discuss Custom Build" : "Book a Strategy Call"}
                  <ArrowRight size={14} />
                </Link>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Testimonials */}
        <AnimatedSection className="mb-12">
          <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-10 text-center">What Clinic Operators Say</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-[#0D1322] border border-white/8 rounded-2xl p-6">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, si) => (
                    <Star key={si} size={12} className="text-[#1F75FF] fill-[#1F75FF]" />
                  ))}
                </div>
                <p className="text-[#F7F5DE]/70 text-sm leading-relaxed mb-4">"{t.quote}"</p>
                <p className="text-xs text-[#F7F5DE]/35 font-medium">— {t.author}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="text-center" delay={0.2}>
          <p className="text-[#F7F5DE]/40 text-sm">
            Not sure which is right for your clinic?{" "}
            <Link href="/contact" className="text-[#1F75FF] hover:underline" data-testid="link-services-consult">
              Let's talk.
            </Link>
          </p>
        </AnimatedSection>
      </div>
    </div>
  );
}
