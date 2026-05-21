import { Link } from "wouter";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ArrowRight, ChevronRight } from "lucide-react";

const industries = [
  {
    href: "/industries/med-spa",
    tag: "Med Spa & Aesthetics",
    headline: "Infrastructure for Aesthetic Growth",
    desc: "Booking flows, CRM, membership retention, and Instagram-to-appointment infrastructure for premium aesthetic practices.",
    color: "#a855f7",
    emoji: "💉",
    stats: ["34% no-show reduction", "2.8× mobile inquiry rate", "61% discover via Instagram"],
  },
  {
    href: "/industries/dental",
    tag: "Dental Clinics",
    headline: "Infrastructure for Dental Practice Growth",
    desc: "Recall automation, no-show prevention, local SEO, and anxiety-barrier trust architecture for dental practices of every size.",
    color: "#10b981",
    emoji: "🦷",
    stats: ["4.7× recall ROI", "15–30% no-show reduction", "63% search on mobile"],
  },
  {
    href: "/industries/skin-clinic",
    tag: "Skin Clinic & Dermatology",
    headline: "Infrastructure for Dermatology Growth",
    desc: "Condition-based treatment navigation, post-consultation follow-up sequences, and clinical authority architecture for skin clinics.",
    color: "#38bdf8",
    emoji: "🧴",
    stats: ["40–60% post-consult recovery", "3.1× more bookings", "78% research before booking"],
  },
];

const moreIndustries = [
  { name: "Hair Clinic & Trichology", emoji: "💆", coming: true },
  { name: "IVF & Fertility Clinic", emoji: "🏥", coming: true },
  { name: "Cosmetic Surgery Practice", emoji: "✂️", coming: true },
  { name: "Weight Management Clinic", emoji: "⚕️", coming: true },
];

export default function IndustriesHub() {
  return (
    <div className="bg-[#070A13] min-h-screen">

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 65% 50% at 50% 20%, rgba(31,117,255,0.08) 0%, transparent 65%)" }} />
        <div className="max-w-7xl mx-auto text-center">
          <AnimatedSection>
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-5">Industries We Serve</p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-6">
              Clinic Infrastructure Built<br />for Your Specialty.
            </h1>
            <p className="text-[#F7F5DE]/45 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Every clinic specialty has distinct patient acquisition dynamics. BlueWeb builds infrastructure frameworks engineered specifically for how your patients discover, trust, and book.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Industry cards */}
      <section className="pb-28 px-6">
        <div className="max-w-7xl mx-auto space-y-5">
          {industries.map((ind, i) => (
            <AnimatedSection key={ind.href} delay={i * 0.1}>
              <motion.div
                whileHover={{ borderColor: `${ind.color}30` }}
                className="bg-[#0D1322] border border-white/8 rounded-2xl overflow-hidden group transition-all duration-300"
              >
                <div className="p-7 sm:p-9">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                    <div className="lg:col-span-2">
                      <div className="flex items-center gap-3 mb-5">
                        <span className="text-3xl">{ind.emoji}</span>
                        <span
                          className="text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border"
                          style={{ color: ind.color, background: `${ind.color}12`, borderColor: `${ind.color}25` }}
                        >
                          {ind.tag}
                        </span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F7F5DE] tracking-tight mb-3">{ind.headline}</h2>
                      <p className="text-[#F7F5DE]/50 text-sm leading-relaxed mb-5 max-w-lg">{ind.desc}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {ind.stats.map((s) => (
                          <span key={s} className="text-[10px] font-medium text-[#F7F5DE]/45 bg-white/4 border border-white/8 px-3 py-1.5 rounded-full">
                            {s}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={ind.href}
                        className="inline-flex items-center gap-2 font-semibold text-sm px-6 py-3 rounded-[14px] transition-all hover:scale-[1.02]"
                        style={{ background: `${ind.color}15`, color: ind.color, border: `1px solid ${ind.color}25` }}
                      >
                        Explore {ind.tag} Infrastructure
                        <ChevronRight size={14} />
                      </Link>
                    </div>
                    <div className="hidden lg:flex flex-col gap-3">
                      {["Problem identification", "Infrastructure mapping", "System deployment", "Performance tracking"].map((step, j) => (
                        <motion.div
                          key={step}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 + j * 0.07 }}
                          className="flex items-center gap-3 bg-white/3 border border-white/6 rounded-xl px-4 py-3"
                        >
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0"
                            style={{ background: `${ind.color}20`, color: ind.color }}
                          >
                            {j + 1}
                          </div>
                          <span className="text-xs text-[#F7F5DE]/55">{step}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Coming soon */}
      <section className="py-20 px-6 bg-[#0D1322] border-y border-white/6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <p className="text-xs font-semibold tracking-widest text-[#F7F5DE]/25 uppercase mb-3">Coming Soon</p>
            <h2 className="font-display text-2xl font-bold text-[#F7F5DE] tracking-tight">More Specialties In Development</h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {moreIndustries.map((ind) => (
              <AnimatedSection key={ind.name}>
                <div className="bg-[#070A13] border border-white/6 rounded-xl p-5 text-center opacity-50">
                  <span className="text-2xl mb-2 block">{ind.emoji}</span>
                  <p className="text-xs font-medium text-[#F7F5DE]/40">{ind.name}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 px-6 bg-[#070A13] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 55% 65% at 50% 50%, rgba(31,117,255,0.09) 0%, transparent 70%)" }} />
        <AnimatedSection className="relative max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-5">Your Specialty</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] mb-5 tracking-tight leading-tight">
            Don't See Your Clinic Type? We Still Build For You.
          </h2>
          <p className="text-[#F7F5DE]/45 text-sm leading-relaxed mb-8 max-w-md mx-auto">
            Every clinic we work with starts with a free infrastructure audit tailored to their specific specialty and patient acquisition context.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-white font-semibold px-8 py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.5)] hover:scale-[1.02]">
            Book Free Infrastructure Audit <ArrowRight size={14} />
          </Link>
        </AnimatedSection>
      </section>
    </div>
  );
}
