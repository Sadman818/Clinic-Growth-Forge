import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  ChevronDown,
  Check,
  Star,
  TrendingUp,
  MessageCircle,
  BadgeCheck,
  Monitor,
  Zap,
  ChevronRight,
  BookOpen,
  BarChart3,
  Users,
  Clock,
} from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { BookingFlowDemo } from "@/components/BookingFlowDemo";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { VSLSection } from "@/components/VSLSection";

/* ─── Hero Mockup ─────────────────────────────────────── */
function HeroCard() {
  return (
    <div className="relative w-full max-w-[440px] mx-auto lg:ml-auto">
      {/* Outer glow */}
      <div className="absolute -inset-10 bg-[#1F75FF]/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        {/* Main card — browser frame */}
        <div className="rounded-2xl bg-[#0D1322] border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.7)] overflow-hidden">
          {/* Browser bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-[#070A13] border-b border-white/8">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
            </div>
            <div className="flex-1 bg-white/5 rounded-md h-5 flex items-center px-3 mx-2">
              <span className="text-[9px] text-[#F7F5DE]/25">yourclinic.blueweb.io</span>
            </div>
          </div>

          {/* Dashboard content */}
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] text-[#F7F5DE]/30 uppercase tracking-wider">Overview</p>
                <p className="text-sm font-bold text-[#F7F5DE]">Patient Dashboard</p>
              </div>
              <div className="w-7 h-7 rounded-lg bg-[#1F75FF]/15 border border-[#1F75FF]/25 flex items-center justify-center">
                <Monitor size={12} className="text-[#1F75FF]" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: "Bookings", value: "142", change: "+24%", up: true },
                { label: "Inquiries", value: "38", change: "+12%", up: true },
                { label: "Conv. Rate", value: "68%", change: "+8%", up: true },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/4 rounded-xl p-3 border border-white/6">
                  <p className="text-[9px] text-[#F7F5DE]/30 mb-1">{stat.label}</p>
                  <p className="text-base font-bold text-[#F7F5DE]">{stat.value}</p>
                  <p className="text-[9px] text-emerald-400">{stat.change}</p>
                </div>
              ))}
            </div>

            <div className="bg-white/3 rounded-xl p-3 border border-white/5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] text-[#F7F5DE]/40">Weekly Bookings</p>
                <p className="text-[9px] text-[#1F75FF]">This week</p>
              </div>
              <div className="flex items-end gap-1.5 h-14">
                {[30, 55, 40, 70, 85, 60, 90].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{
                      height: `${h}%`,
                      background: i === 6
                        ? "linear-gradient(to top, #1F75FF, #60a5fa)"
                        : "rgba(31,117,255,0.2)",
                    }}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-2">
                {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                  <p key={i} className="text-[8px] text-[#F7F5DE]/15 flex-1 text-center">{d}</p>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              {[
                { name: "Aisha Rahman", service: "Skin Consult", time: "2h ago", status: "confirmed" },
                { name: "Mia Chen", service: "Laser Treatment", time: "4h ago", status: "confirmed" },
              ].map((b) => (
                <div key={b.name} className="flex items-center justify-between bg-white/3 rounded-lg px-3 py-2 border border-white/5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-[#1F75FF]/15 border border-[#1F75FF]/25 flex items-center justify-center">
                      <span className="text-[8px] font-bold text-[#1F75FF]">{b.name[0]}</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-medium text-[#F7F5DE]">{b.name}</p>
                      <p className="text-[9px] text-[#F7F5DE]/30">{b.service}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-[#F7F5DE]/30">{b.time}</p>
                    <p className="text-[9px] font-medium text-emerald-400">{b.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating badge — bottom left */}
        <motion.div
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-4 -left-5 bg-[#0D1322] border border-[#1F75FF]/35 rounded-xl px-3.5 py-2.5 shadow-[0_0_24px_rgba(31,117,255,0.2)] flex items-center gap-2.5"
        >
          <div className="w-8 h-8 rounded-lg bg-[#1F75FF]/15 border border-[#1F75FF]/25 flex items-center justify-center">
            <TrendingUp size={14} className="text-[#1F75FF]" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-[#F7F5DE]">+247% Conversion</p>
            <p className="text-[9px] text-[#F7F5DE]/35">Avg. Result</p>
          </div>
        </motion.div>

        {/* Floating badge — top right */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute -top-4 -right-3 bg-[#0D1322] border border-white/10 rounded-xl px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.4)] flex items-center gap-2"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-medium text-[#F7F5DE]">Available</span>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ─── FAQ Accordion ───────────────────────────────────── */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border border-white/8 rounded-2xl bg-[#0D1322] overflow-hidden cursor-pointer group"
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center justify-between p-6">
        <p className="text-sm font-semibold text-[#F7F5DE] pr-4">{q}</p>
        <ChevronDown
          size={16}
          className={`text-[#F7F5DE]/40 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </div>
      {open && (
        <div className="px-6 pb-6">
          <p className="text-sm text-[#F7F5DE]/55 leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

/* ─── Main Page ───────────────────────────────────────── */
export default function Home() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const [email, setEmail] = useState("");
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  async function handleLeadSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "Homepage Checklist" }),
      });
    } catch {}
    setLeadSubmitted(true);
  }

  return (
    <div>
      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-[72px]" style={{ background: "#070A13" }}>
        {/* Radial glow background — matching old site */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 60% 40%, rgba(31,117,255,0.12) 0%, transparent 70%)",
          }}
        />
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 w-full py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div ref={heroRef} className="text-center lg:text-left">
              {/* Eyebrow badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
                className="inline-flex items-center gap-2 bg-[#1F75FF]/10 border border-[#1F75FF]/25 rounded-full px-4 py-1.5 mb-7"
              >
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={9} className="text-[#1F75FF] fill-[#1F75FF]" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#F7F5DE]/80 tracking-wide">100% Client Satisfaction</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.25, 0.1, 0.25, 1] }}
                className="font-display text-[2.6rem] sm:text-5xl md:text-6xl lg:text-[68px] font-bold text-[#F7F5DE] leading-[1.08] tracking-tight mb-6"
              >
                Your Clinic Is Losing{" "}
                <span className="text-[#1F75FF]">Appointments</span>{" "}
                It Has Already Earned.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.18, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-[#F7F5DE]/60 text-lg leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0"
              >
                BlueWeb builds the digital infrastructure modern clinics use to convert patient interest into booked appointments — systematically, quietly, and at scale.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex flex-col sm:flex-row gap-3 mb-12 sm:justify-center lg:justify-start"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] font-semibold px-7 py-3.5 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.55)] hover:scale-[1.02] active:scale-100"
                  data-testid="btn-hero-cta-primary"
                >
                  Book Your Infrastructure Audit
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/process"
                  className="inline-flex items-center justify-center gap-2 border border-white/12 text-[#F7F5DE] font-semibold px-7 py-3.5 rounded-[14px] text-sm transition-all hover:border-white/22 hover:bg-white/4"
                  data-testid="btn-hero-cta-secondary"
                >
                  See How It Works
                  <ChevronRight size={14} />
                </Link>
              </motion.div>

              {/* Trust line */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={heroInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-xs text-[#F7F5DE]/30"
              >
                Trusted by med spas, dental clinics, skin clinics, and aesthetic practices.
              </motion.p>
            </div>

            {/* Right */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <HeroCard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ─────────────────────────────── */}
      <section className="border-y border-white/8 bg-[#070A13]">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/6 rounded-2xl overflow-hidden">
            {[
              { value: "100+", label: "Projects Delivered" },
              { value: "80+", label: "Clinic Clients" },
              { value: "5★", label: "Rating" },
              { value: "3–4wk", label: "Avg. Delivery" },
            ].map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.07}>
                <div className="bg-[#070A13] flex flex-col items-center text-center py-8 px-6 gap-1">
                  <span className="font-display text-3xl md:text-4xl font-bold text-[#1F75FF]">{stat.value}</span>
                  <span className="text-xs text-[#F7F5DE]/40">{stat.label}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS STRIP ──────────────────────── */}
      <section className="bg-[#070A13] py-16 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-10">
            <p className="text-xs font-semibold tracking-widest text-[#F7F5DE]/30 uppercase text-center">Trusted by Modern Clinics</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { quote: "Our booking rate increased noticeably within the first month. The system just works.", author: "Aesthetic Clinic Director" },
              { quote: "Before BlueWeb, we had a website. Now we have something patients actually trust and use.", author: "Med Spa Owner" },
              { quote: "Fewer phone calls, more confirmed appointments. The operational difference is real.", author: "Dental Practice Manager" },
            ].map((t, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-6">
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(5)].map((_, si) => (
                      <Star key={si} size={11} className="text-[#1F75FF] fill-[#1F75FF]" />
                    ))}
                  </div>
                  <p className="text-[#F7F5DE]/65 text-sm leading-relaxed mb-4">"{t.quote}"</p>
                  <p className="text-xs text-[#F7F5DE]/30 font-medium">— {t.author}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEMS ────────────────────────────────── */}
      <section className="bg-[#0D1322] py-28 px-6 border-y border-white/6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-12 sm:mb-16 text-center">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">The Real Cost of an Outdated Digital System</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4">
              Most Clinics Are Leaking Revenue Through Infrastructure Gaps They Can't See.
            </h2>
            <p className="text-[#F7F5DE]/50 text-sm max-w-sm leading-relaxed mx-auto">
              It's not always about traffic. It's about what happens after a patient finds you.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Large problem card */}
            <AnimatedSection className="md:col-span-5">
              <div className="h-full bg-[#070A13] border border-white/8 rounded-2xl p-8 hover:border-white/14 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-[#1F75FF]/10 border border-[#1F75FF]/20 flex items-center justify-center text-[#1F75FF] mb-6">
                  <Users size={22} />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F7F5DE] mb-3">Patients arrive. They don't book.</h3>
                <p className="text-[#F7F5DE]/55 leading-relaxed text-sm">
                  Your website receives visitors — but the path from interest to appointment is unclear, slow, or broken. Every point of friction between discovery and booking is a patient who chose someone else.
                </p>
                <div className="mt-8 pt-6 border-t border-white/6">
                  <p className="text-xs text-[#F7F5DE]/25 tracking-wider uppercase">Impact</p>
                  <p className="text-3xl font-display font-bold text-[#F7F5DE] mt-1">73<span className="text-[#1F75FF]">%</span></p>
                  <p className="text-xs text-[#F7F5DE]/30 mt-0.5">of patients search on mobile — is your site ready?</p>
                </div>
              </div>
            </AnimatedSection>

            <div className="md:col-span-7 grid grid-rows-2 gap-5">
              {[
                {
                  icon: MessageCircle,
                  title: "Inquiries fall through the gaps.",
                  desc: "Phone calls missed. Contact forms submitted and never followed up. WhatsApp messages left on read. Every unanswered inquiry represents a patient who was ready — and is now someone else's patient.",
                },
                {
                  icon: BadgeCheck,
                  title: "Your digital presence doesn't reflect your clinical quality.",
                  desc: "A dated website signals a dated practice — even when the care inside is exceptional. Trust is built (or lost) before the first appointment.",
                },
              ].map((p, i) => (
                <AnimatedSection key={p.title} delay={0.1 + i * 0.08}>
                  <div className="h-full bg-[#070A13] border border-white/8 rounded-2xl p-7 hover:border-white/14 transition-all duration-300">
                    <div className="flex items-start gap-5">
                      <div className="w-10 h-10 rounded-xl bg-[#1F75FF]/10 border border-[#1F75FF]/20 flex items-center justify-center text-[#1F75FF] shrink-0 mt-0.5">
                        <p.icon size={18} />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#F7F5DE] mb-2">{p.title}</h3>
                        <p className="text-[#F7F5DE]/55 text-sm leading-relaxed">{p.desc}</p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* More problems row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
            {[
              {
                icon: Clock,
                title: "Your team manages operations manually.",
                desc: "Appointment confirmations, follow-up reminders, patient inquiries — if your front desk is handling these by hand, you're paying for operational overhead that modern systems eliminate automatically.",
              },
              {
                icon: BarChart3,
                title: "You have no visibility into what's working.",
                desc: "Without centralized dashboards and data, decisions about your clinic's growth are made on instinct rather than infrastructure. That's a slow and expensive way to grow.",
              },
            ].map((p, i) => (
              <AnimatedSection key={p.title} delay={0.2 + i * 0.08}>
                <div className="bg-[#070A13] border border-white/8 rounded-2xl p-7 hover:border-white/14 transition-all duration-300 flex items-start gap-5">
                  <div className="w-10 h-10 rounded-xl bg-[#1F75FF]/10 border border-[#1F75FF]/20 flex items-center justify-center text-[#1F75FF] shrink-0 mt-0.5">
                    <p.icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F7F5DE] mb-2">{p.title}</h3>
                    <p className="text-[#F7F5DE]/55 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-10" delay={0.3}>
            <p className="text-[#F7F5DE]/35 text-sm italic text-center">
              These aren't website problems. They're operational problems. And they require operational solutions.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── SOLUTION ────────────────────────────────── */}
      <section className="bg-[#070A13] py-20 sm:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-12 sm:mb-16 text-center">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">The BlueWeb Approach</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4">
              We Don't Build Websites.<br className="hidden sm:block" /> We Build Appointment Growth Infrastructure.
            </h2>
            <p className="text-[#F7F5DE]/50 text-sm max-w-sm leading-relaxed mx-auto">
              Everything we do is engineered to turn patient interest into confirmed, managed appointments.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {[
              {
                icon: BadgeCheck,
                label: "Trust Architecture",
                desc: "Patients make decisions before they call. We engineer the digital signals — design, content structure, social proof, credential presentation — that make a clinic feel safe to book with.",
                span: 7,
                tags: ["Social proof systems", "Trust-led design", "Credential presentation"],
              },
              {
                icon: MessageCircle,
                label: "Booking Infrastructure",
                desc: "A conversion-optimized booking flow that removes friction, works across every device, and integrates directly with WhatsApp, email, and your calendar systems.",
                span: 5,
              },
              {
                icon: Zap,
                label: "Operational Automation",
                desc: "Inquiry management, appointment reminders, follow-up sequences — automated and systematized, so your team handles exceptions rather than routines.",
                span: 5,
              },
              {
                icon: BarChart3,
                label: "Intelligence Systems",
                desc: "Centralized dashboards that give clinic operators a clear view of bookings, inquiries, conversion rates, and system performance — in real time.",
                span: 7,
                tags: ["Real-time dashboards", "Conversion tracking", "Booking pipeline"],
              },
            ].map((s, i) => (
              <AnimatedSection key={s.label} className={`md:col-span-${s.span}`} delay={i * 0.07}>
                <div className="h-full bg-[#0D1322] border border-white/8 rounded-2xl p-8 hover:border-[#1F75FF]/25 hover:shadow-[0_0_30px_rgba(31,117,255,0.07)] transition-all duration-300 group">
                  <div className="w-11 h-11 rounded-xl bg-[#1F75FF]/10 border border-[#1F75FF]/20 flex items-center justify-center text-[#1F75FF] mb-5">
                    <s.icon size={20} />
                  </div>
                  <p className="text-xs font-bold tracking-widest text-[#1F75FF] uppercase mb-2">{s.label}</p>
                  <p className="text-[#F7F5DE]/60 text-sm leading-relaxed mb-5">{s.desc}</p>
                  {s.tags && (
                    <div className="flex gap-2 flex-wrap">
                      {s.tags.map((tag) => (
                        <span key={tag} className="text-[10px] text-[#F7F5DE]/30 border border-white/8 rounded-full px-3 py-1">{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEAD MAGNET ─────────────────────────────── */}
      <section className="relative bg-[#0D1322] py-24 px-6 border-y border-white/8 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(31,117,255,0.08) 0%, transparent 70%)",
        }} />
        <div className="relative max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-[#1F75FF]/10 border border-[#1F75FF]/25 rounded-full px-4 py-1.5 mb-6">
              <BookOpen size={12} className="text-[#1F75FF]" />
              <span className="text-xs font-semibold text-[#1F75FF] tracking-wide">Free Infrastructure Audit™</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#F7F5DE] mb-4 tracking-tight leading-tight">
              Get Your Free Clinic Digital Audit Checklist
            </h2>
            <p className="text-[#F7F5DE]/55 text-base leading-relaxed max-w-xl mx-auto">
              A 47-point infrastructure checklist top clinic operators use to find and fix the exact gaps costing them appointments every month. Instant download — no fluff.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            {leadSubmitted ? (
              <div className="bg-[#070A13] border border-[#1F75FF]/30 rounded-2xl p-10 text-center">
                <div className="w-14 h-14 rounded-full bg-[#1F75FF]/15 border border-[#1F75FF]/30 flex items-center justify-center mx-auto mb-5">
                  <Check size={24} className="text-[#1F75FF]" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F7F5DE] mb-2">You're in.</h3>
                <p className="text-[#F7F5DE]/50 text-sm">
                  Check your inbox — your checklist is on its way.
                </p>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="bg-[#070A13] border border-white/10 rounded-2xl p-8">
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@clinic.com"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-[14px] px-5 py-4 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/25 focus:outline-none focus:border-[#1F75FF]/50 focus:ring-1 focus:ring-[#1F75FF]/20 transition-all"
                    data-testid="input-lead-email"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] font-semibold px-7 py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_25px_rgba(31,117,255,0.5)] whitespace-nowrap hover:scale-[1.02] active:scale-100"
                    data-testid="btn-lead-submit"
                  >
                    Send Me the Checklist
                    <ArrowRight size={14} />
                  </button>
                </div>
                <div className="flex items-center justify-center gap-5 mt-5">
                  {[
                    "47-point checklist",
                    "Instant download",
                    "No spam — ever",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-1.5">
                      <Check size={11} className="text-[#1F75FF]" />
                      <span className="text-xs text-[#F7F5DE]/35">{item}</span>
                    </div>
                  ))}
                </div>
              </form>
            )}
          </AnimatedSection>
        </div>
      </section>

      {/* ── PRICING PREVIEW ─────────────────────────── */}
      <section className="bg-[#070A13] py-20 sm:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-12 sm:mb-16">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Infrastructure Investment</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#F7F5DE] mb-4 tracking-tight">
              Designed for Clinics at<br />Different Stages of Growth.
            </h2>
            <p className="text-[#F7F5DE]/50 max-w-md mx-auto text-base leading-relaxed">
              Three infrastructure tiers. Every plan is built to generate measurable operational improvement.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-10">
            {[
              { name: "Starter System™", price: "$749", note: "starting at", desc: "For clinics modernizing their digital foundation.", popular: false },
              { name: "Growth Infrastructure™", price: "$1,890", note: "starting at", desc: "For clinics building a complete digital operations system.", popular: true },
              { name: "Custom Infrastructure™", price: "Custom", note: "pricing", desc: "For multi-location clinics and advanced operations.", popular: false },
            ].map((plan, i) => (
              <AnimatedSection key={plan.name} delay={i * 0.08}>
                <div className={`relative rounded-2xl p-7 border transition-all h-full flex flex-col ${plan.popular ? "bg-[#0D1322] border-[#1F75FF]/35 shadow-[0_0_40px_rgba(31,117,255,0.12)]" : "bg-[#0D1322] border-white/8 hover:border-white/15"}`}>
                  {plan.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="bg-[#1F75FF] text-[#F7F5DE] text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full">Most Popular</span>
                    </div>
                  )}
                  <p className="text-[10px] text-[#F7F5DE]/30 uppercase tracking-wider mb-1">{plan.note}</p>
                  <p className="font-display text-3xl font-bold text-[#F7F5DE] mb-1">{plan.price}</p>
                  <p className="text-sm font-semibold text-[#F7F5DE] mb-2">{plan.name}</p>
                  <p className="text-xs text-[#F7F5DE]/45 leading-relaxed flex-1 mb-6">{plan.desc}</p>
                  <Link
                    href="/pricing"
                    className={`flex items-center justify-center gap-2 w-full py-3 rounded-[12px] text-xs font-semibold transition-all ${plan.popular ? "bg-[#1F75FF] text-[#F7F5DE] hover:bg-[#1a63d9]" : "bg-white/6 text-[#F7F5DE] border border-white/10 hover:bg-white/10"}`}
                  >
                    View Details <ArrowRight size={12} />
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center" delay={0.25}>
            <Link href="/pricing" className="text-sm text-[#1F75FF] hover:underline">
              View Full Pricing Details →
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────── */}
      <section className="bg-[#0D1322] py-20 sm:py-24 px-6 border-t border-white/6">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-10 sm:mb-14">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Common Questions</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight">
              Frequently Asked
            </h2>
          </AnimatedSection>
          <div className="space-y-3">
            {[
              {
                q: "How long does the build take?",
                a: "Starter System™ typically takes 3–4 weeks. Growth Infrastructure™ takes 6–7 weeks. Timelines depend on client responsiveness and infrastructure complexity. We provide a clear project timeline during onboarding.",
              },
              {
                q: "Do I need to manage the system myself after launch?",
                a: "No. Our monthly maintenance plans cover ongoing support, system updates, and performance monitoring. You run your clinic. We run the infrastructure.",
              },
              {
                q: "Can you work with my existing booking software?",
                a: "In most cases, yes. During the discovery phase we audit your existing tools and determine what to integrate, what to replace, and how to connect everything into a unified system.",
              },
              {
                q: "What makes BlueWeb different from a typical web agency?",
                a: "We work exclusively within the clinic and aesthetic medicine space. We understand patient behavior, appointment economics, and the operational reality of running a clinical practice. We think in systems, not deliverables.",
              },
            ].map((item) => (
              <AnimatedSection key={item.q}>
                <FaqItem q={item.q} a={item.a} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── VSL SECTION ─────────────────────────────── */}
      <VSLSection />

      {/* ── BOOKING FLOW DEMO ────────────────────────── */}
      <BookingFlowDemo />

      {/* ── BEFORE / AFTER SLIDER ────────────────────── */}
      <BeforeAfterSlider />

      {/* ── FINAL CTA ───────────────────────────────── */}
      <section className="relative bg-[#070A13] py-20 sm:py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 50% 70% at 50% 50%, rgba(31,117,255,0.1) 0%, transparent 70%)",
        }} />
        <AnimatedSection className="relative max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-5">Start Today</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#F7F5DE] mb-5 tracking-tight leading-tight">
            Your Next Patient Is Searching Right Now.
          </h2>
          <p className="text-[#F7F5DE]/55 mb-8 sm:mb-10 text-base leading-relaxed">
            Book a free 30-minute infrastructure audit. We'll tell you exactly what's leaking and what to fix.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] font-semibold px-8 py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_35px_rgba(31,117,255,0.6)] hover:scale-[1.02] active:scale-100"
              data-testid="btn-cta-final"
            >
              Book a Free Audit →
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 border border-white/12 text-[#F7F5DE] font-semibold px-8 py-4 rounded-[14px] text-sm transition-all hover:border-white/22 hover:bg-white/4"
            >
              View Our Work
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
