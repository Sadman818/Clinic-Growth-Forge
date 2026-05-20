import { Link } from "wouter";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import {
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Monitor,
  Smartphone,
  Zap,
  Shield,
  BarChart3,
  MessageCircle,
  Users,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Clock,
  Search,
} from "lucide-react";
import femmedermaImg from "@assets/screenshot-1779192744710.png";

const problems = [
  {
    icon: Smartphone,
    title: "No Mobile-Optimised Booking Flow",
    desc: "Over 70% of patient searches occur on mobile. The existing digital touchpoints were not architected for mobile conversion — creating friction at the most critical stage of patient intent.",
  },
  {
    icon: MessageCircle,
    title: "Inquiry Handling Was Entirely Manual",
    desc: "Patient inquiries arrived through disconnected channels — Instagram DMs, WhatsApp, phone — with no centralised system for tracking, responding, or following up. Leads were routinely lost.",
  },
  {
    icon: Shield,
    title: "Weak Trust Architecture at First Impression",
    desc: "The existing presence did not immediately communicate clinical credentials, treatment outcomes, or specialist authority — leading to high bounce rates among high-intent visitors.",
  },
  {
    icon: BarChart3,
    title: "Zero Operational Visibility",
    desc: "No dashboard. No conversion tracking. No pipeline data. Clinical decisions and operational adjustments were made without any data infrastructure to support them.",
  },
  {
    icon: Search,
    title: "Local Search Discoverability Gap",
    desc: "The clinic had no structured local SEO presence. Patients searching for aesthetic and laser treatments in Khulna were not finding FemmeDerma at the moment of highest booking intent.",
  },
  {
    icon: Clock,
    title: "No Automated Follow-Up System",
    desc: "Patients who expressed interest but did not immediately book were never systematically followed up. Without automation, a significant portion of warm leads went cold within 24–48 hours.",
  },
];

const solutions = [
  {
    number: "01",
    title: "Trust Architecture & Premium Website System",
    desc: "A complete redesign built around clinical authority and patient psychology. Doctor credentials, specialist profiles, treatment outcomes, and social proof are positioned above the fold — communicating trust within seconds of arrival.",
    tags: ["Doctor authority display", "Treatment outcome showcases", "Social proof architecture", "Premium visual hierarchy"],
  },
  {
    number: "02",
    title: "Mobile-First Booking Infrastructure",
    desc: "The entire patient journey was rebuilt for mobile-first conversion. Tap-friendly CTAs, simplified contact flows, and WhatsApp-native booking reduce friction from discovery to confirmed appointment.",
    tags: ["Thumb-zone CTA placement", "WhatsApp booking integration", "Simplified contact flow", "3-step booking journey"],
  },
  {
    number: "03",
    title: "AI Inquiry Assistant",
    desc: "An AI assistant handles incoming patient inquiries 24/7 — qualifying leads, answering common treatment questions, and routing high-intent patients directly toward booking. Response time: immediate.",
    tags: ["24/7 inquiry handling", "Lead qualification", "Treatment FAQ automation", "Instant response system"],
  },
  {
    number: "04",
    title: "Centralised CRM & Lead Pipeline",
    desc: "All patient inquiries — regardless of channel — are captured into a single operational dashboard. The clinical team gains full visibility into their appointment pipeline, lead status, and follow-up queue.",
    tags: ["Unified lead inbox", "Appointment pipeline", "Follow-up queue", "Status tracking"],
  },
  {
    number: "05",
    title: "Automated Follow-Up Sequences",
    desc: "Patients who express interest but do not immediately book are enrolled in automated WhatsApp and email follow-up sequences. The sequences are designed around patient psychology — not pushy sales.",
    tags: ["WhatsApp automation", "Email sequences", "Nurture flows", "Re-engagement system"],
  },
  {
    number: "06",
    title: "Local SEO Infrastructure",
    desc: "A structured local SEO foundation was built targeting treatment-specific keywords with Khulna geographic intent. Service pages, schema markup, and Google Business optimisation ensure FemmeDerma appears at the moment of patient search.",
    tags: ["Location-specific pages", "Schema markup", "Google Business optimisation", "Treatment keyword architecture"],
  },
];

const beforeAfter = [
  {
    area: "Homepage First Impression",
    before: "Generic clinic website with stock imagery. No visible credentials. No clear CTA. Trust built slowly, if at all.",
    after: "Dr. authority displayed immediately. Treatment results above the fold. Single clear CTA. Patient trust established in under 3 seconds.",
  },
  {
    area: "Booking Flow",
    before: "No clear booking path. Phone number buried in footer. WhatsApp link absent. Desktop-only forms requiring multiple steps.",
    after: "Persistent booking CTA on every page. WhatsApp integration native to mobile. 3-step flow from landing to confirmed inquiry.",
  },
  {
    area: "Mobile Experience",
    before: "Desktop site displayed on mobile. Pinch-to-zoom required. CTAs too small for thumb interaction. Load time exceeded 4 seconds.",
    after: "Mobile-first architecture. Thumb-zone CTAs throughout. Optimised image delivery. Sub-2-second perceived load on mobile.",
  },
  {
    area: "Inquiry Management",
    before: "Inquiries across 3+ platforms. No unified inbox. Manual follow-up by front desk. Average response: 6–12 hours.",
    after: "Unified CRM dashboard. AI handles initial response instantly. Follow-up sequences trigger automatically. Human attention focused on qualified leads.",
  },
  {
    area: "Operational Visibility",
    before: "No data. No dashboard. Appointment decisions based on anecdotal evidence. Revenue leakage invisible.",
    after: "Real-time pipeline dashboard. Inquiry-to-booking conversion tracking. Lead source analytics. Operational decisions backed by data.",
  },
];

const documents = [
  { id: "01", title: "Executive Infrastructure Summary™", desc: "Overview of the operational challenge, BlueWeb transformation, and before/after framework." },
  { id: "02", title: "Full Infrastructure Transformation Report™", desc: "Deep 12-page operational analysis covering UX, booking, CRM, automation, trust, and SEO systems." },
  { id: "03", title: "Booking Flow Optimization Analysis™", desc: "Focused analysis of the patient booking journey — friction points, CTA architecture, mobile conversion." },
  { id: "04", title: "Mobile UX Transformation Report™", desc: "Audit of mobile patient experience, thumb-zone usability, and mobile conversion architecture." },
  { id: "05", title: "Trust Architecture Analysis™", desc: "Psychological conversion audit — credentials, social proof, authority positioning, visual hierarchy." },
  { id: "06", title: "CRM & Operations Infrastructure™", desc: "Lead management, appointment pipeline, follow-up systems, and operational dashboard architecture." },
  { id: "07", title: "AI Automation Opportunity Report™", desc: "Automation infrastructure — inquiry handling, follow-up sequences, staff workload reduction." },
  { id: "08", title: "Local Visibility Infrastructure Report™", desc: "Local SEO architecture, service discoverability, Google Business optimisation, search structure." },
  { id: "09", title: "Before vs After Visual Breakdown™", desc: "Visual comparison of homepage, booking flow, mobile UX, CTA placement, and operational flows." },
  { id: "10", title: "Opportunity Analysis Report™", desc: "Business opportunity and operational leakage analysis — careful, realistic language throughout." },
];

export default function CaseStudy() {
  return (
    <div className="bg-[#070A13] min-h-screen">

      {/* ── BREADCRUMB ─────────────────────────────── */}
      <div className="pt-24 pb-0 px-6 max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="flex items-center gap-2 text-xs text-[#F7F5DE]/30 mb-12">
            <Link href="/" className="hover:text-[#F7F5DE]/60 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link href="/portfolio" className="hover:text-[#F7F5DE]/60 transition-colors">Portfolio</Link>
            <ChevronRight size={12} />
            <span className="text-[#F7F5DE]/60">FemmeDerma Case Study</span>
          </div>
        </AnimatedSection>
      </div>

      {/* ── HERO ───────────────────────────────────── */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <div>
              <AnimatedSection>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-[10px] font-bold tracking-widest text-[#1F75FF] uppercase bg-[#1F75FF]/10 border border-[#1F75FF]/20 px-3 py-1.5 rounded-full">
                    Case Study
                  </span>
                  <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live Infrastructure
                  </span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#F7F5DE] leading-tight tracking-tight mb-5">
                  FemmeDerma<br />
                  <span className="text-[#1F75FF]">Infrastructure</span><br />
                  Transformation
                </h1>

                <p className="text-[#F7F5DE]/55 text-base sm:text-lg leading-relaxed mb-6 max-w-lg">
                  A full operational modernisation for an aesthetics and laser centre in Khulna — from fragmented digital presence to connected, conversion-optimised appointment infrastructure.
                </p>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { value: "6", label: "Core Systems Built" },
                    { value: "10K+", label: "Happy Clients Served" },
                    { value: "15+", label: "Treatments Listed" },
                  ].map((s) => (
                    <div key={s.label} className="bg-[#0D1322] border border-white/8 rounded-xl p-4 text-center">
                      <p className="font-display text-2xl font-bold text-[#1F75FF] mb-1">{s.value}</p>
                      <p className="text-[10px] text-[#F7F5DE]/35 leading-snug">{s.label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://thefemmederma.lovable.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] font-semibold px-6 py-3.5 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.5)] hover:scale-[1.02] active:scale-100"
                  >
                    View Live Site
                    <ExternalLink size={14} />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 border border-white/12 text-[#F7F5DE] font-semibold px-6 py-3.5 rounded-[14px] text-sm transition-all hover:border-white/22 hover:bg-white/4"
                  >
                    Book Your Audit
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </AnimatedSection>
            </div>

            {/* Screenshot */}
            <AnimatedSection delay={0.15}>
              <div className="relative">
                <div className="absolute -inset-8 bg-[#1F75FF]/8 rounded-full blur-3xl pointer-events-none" />
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                  className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.7)]"
                >
                  {/* Browser chrome */}
                  <div className="flex items-center gap-2 px-4 py-3 bg-[#0D1322] border-b border-white/8">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                    </div>
                    <div className="flex-1 bg-white/5 rounded-md h-5 flex items-center px-3 mx-2">
                      <span className="text-[9px] text-[#F7F5DE]/25">thefemmederma.lovable.app</span>
                    </div>
                  </div>
                  <img
                    src={femmedermaImg}
                    alt="FemmeDerma — BlueWeb Infrastructure"
                    className="w-full block"
                  />
                </motion.div>

                {/* Floating badge */}
                <motion.div
                  animate={{ x: [0, 6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-4 -left-4 sm:-left-6 bg-[#0D1322] border border-[#1F75FF]/30 rounded-xl px-4 py-3 shadow-[0_0_24px_rgba(31,117,255,0.2)] flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#1F75FF]/15 border border-[#1F75FF]/25 flex items-center justify-center">
                    <TrendingUp size={15} className="text-[#1F75FF]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#F7F5DE]">Full System Live</p>
                    <p className="text-[10px] text-[#F7F5DE]/35">6 Infrastructure Modules</p>
                  </div>
                </motion.div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── CLINIC OVERVIEW ────────────────────────── */}
      <section className="py-20 px-6 border-y border-white/6 bg-[#0D1322]">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-14">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Clinic Overview</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight max-w-2xl">
              A Premium Aesthetic Clinic. A Digital Presence That Didn't Match.
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-5 text-[#F7F5DE]/60 text-sm leading-relaxed">
              <p>
                FemmeDerma Aesthetics & Laser Centre is a specialist skin and aesthetics clinic based in Khulna, Bangladesh. The clinic offers a comprehensive range of treatments — laser procedures, skin rejuvenation, aesthetic consultations, and cosmetic interventions — delivered by a qualified medical team with a strong patient track record.
              </p>
              <p>
                The clinical quality was not the problem. The digital infrastructure was. FemmeDerma's existing online presence was fragmented: a basic website with no clear conversion architecture, disconnected communication channels, and no system for capturing, managing, or following up on patient inquiries. Operationally, the clinic was operating well below its potential booking capacity.
              </p>
              <p>
                BlueWeb was engaged to conduct a full infrastructure audit and build a complete appointment growth system — not a website redesign. The mandate was operational: reduce booking friction, centralise inquiry management, establish trust architecture, and build the automated systems that would compound growth over time.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { label: "Clinic Type", value: "Aesthetics & Laser Centre" },
                { label: "Location", value: "Khulna, Bangladesh" },
                { label: "Specialists", value: "4+ Qualified Practitioners" },
                { label: "Treatments", value: "15+ Services Offered" },
                { label: "Infrastructure Tier", value: "Growth Infrastructure™" },
                { label: "Delivery Timeline", value: "6 Weeks" },
              ].map((item) => (
                <div key={item.label} className="flex justify-between items-start py-3 border-b border-white/6 last:border-0">
                  <span className="text-xs text-[#F7F5DE]/35 uppercase tracking-wide">{item.label}</span>
                  <span className="text-xs font-semibold text-[#F7F5DE]/80 text-right max-w-[55%]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── OPERATIONAL PROBLEMS ───────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-14 text-center">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Infrastructure Audit Findings</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4">
              Six Critical Infrastructure Gaps
            </h2>
            <p className="text-[#F7F5DE]/45 text-sm max-w-md mx-auto leading-relaxed">
              The pre-BlueWeb audit identified six systemic infrastructure deficiencies — each independently reducing appointment conversion.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {problems.map((p, i) => (
              <AnimatedSection key={p.title} delay={i * 0.07}>
                <div className="h-full bg-[#0D1322] border border-white/8 rounded-2xl p-6 hover:border-white/14 transition-all duration-300 group">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-5">
                    <AlertCircle size={17} className="text-red-400" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#F7F5DE] mb-3 leading-snug">{p.title}</h3>
                  <p className="text-[#F7F5DE]/50 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── INFRASTRUCTURE SOLUTIONS ───────────────── */}
      <section className="py-24 px-6 bg-[#0D1322] border-y border-white/6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-14">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Infrastructure Built</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight max-w-2xl">
              Six Operational Systems. One Integrated Infrastructure.
            </h2>
          </AnimatedSection>

          <div className="space-y-5">
            {solutions.map((s, i) => (
              <AnimatedSection key={s.number} delay={i * 0.06}>
                <div className="bg-[#070A13] border border-white/8 rounded-2xl p-6 sm:p-8 hover:border-white/14 transition-all duration-300">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    <div className="md:col-span-1">
                      <span className="font-display text-3xl font-bold text-[#1F75FF]/30">{s.number}</span>
                    </div>
                    <div className="md:col-span-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 size={17} className="text-[#1F75FF] mt-0.5 shrink-0" />
                        <h3 className="font-display text-lg font-bold text-[#F7F5DE] leading-snug">{s.title}</h3>
                      </div>
                    </div>
                    <div className="md:col-span-4">
                      <p className="text-[#F7F5DE]/55 text-sm leading-relaxed">{s.desc}</p>
                    </div>
                    <div className="md:col-span-3">
                      <div className="flex flex-wrap gap-2">
                        {s.tags.map((tag) => (
                          <span key={tag} className="text-[10px] font-medium text-[#1F75FF]/70 bg-[#1F75FF]/8 border border-[#1F75FF]/15 rounded-full px-2.5 py-1">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEFORE vs AFTER ────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-14 text-center">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Before vs After Visual Breakdown™</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4">
              Five Critical Areas.<br />Two Completely Different Operations.
            </h2>
          </AnimatedSection>

          <div className="space-y-4">
            {beforeAfter.map((item, i) => (
              <AnimatedSection key={item.area} delay={i * 0.06}>
                <div className="bg-[#0D1322] border border-white/8 rounded-2xl overflow-hidden hover:border-white/14 transition-all duration-300">
                  <div className="px-6 py-4 border-b border-white/6">
                    <p className="text-xs font-bold text-[#F7F5DE]/50 uppercase tracking-widest">{item.area}</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="p-6 border-b md:border-b-0 md:border-r border-white/6">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-5 h-5 rounded-full bg-red-500/15 border border-red-500/25 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                        </div>
                        <span className="text-[10px] font-bold text-red-400/70 uppercase tracking-widest">Before</span>
                      </div>
                      <p className="text-[#F7F5DE]/50 text-sm leading-relaxed">{item.before}</p>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        </div>
                        <span className="text-[10px] font-bold text-emerald-400/70 uppercase tracking-widest">After</span>
                      </div>
                      <p className="text-[#F7F5DE]/70 text-sm leading-relaxed">{item.after}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── OPPORTUNITY ANALYSIS ───────────────────── */}
      <section className="py-24 px-6 bg-[#0D1322] border-y border-white/6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-14">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Opportunity Analysis Report™</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4 max-w-xl">
              Where the Operational Leakage Was Happening
            </h2>
            <p className="text-[#F7F5DE]/45 text-sm leading-relaxed max-w-lg">
              Based on infrastructure audit findings. All estimates use careful, conservative language — actual outcomes depend on clinic-specific factors.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                area: "Mobile Conversion Friction",
                finding: "An estimated majority of patient discovery happened on mobile, yet the existing infrastructure was not architected for mobile conversion. This likely meant significant inquiry abandonment at the point of highest intent.",
                opportunity: "Mobile-first booking flow may substantially reduce abandonment and improve inquiry-to-contact conversion.",
                severity: "high",
              },
              {
                area: "Unanswered Inquiry Window",
                finding: "Without an automated inquiry handling system, the average response time was measured in hours — not minutes. Research suggests that the first clinic to respond to a patient inquiry wins the booking in a significant proportion of cases.",
                opportunity: "AI-assisted instant response could meaningfully reduce the window in which warm leads go cold.",
                severity: "high",
              },
              {
                area: "No Follow-Up Sequences",
                finding: "Patients who expressed interest but didn't immediately book received no systematic follow-up. This represents a potentially recoverable segment of warm leads that could be converted through 2–3 targeted touchpoints.",
                opportunity: "Automated WhatsApp follow-up sequences may recover a meaningful portion of non-converting first-visit inquiries.",
                severity: "medium",
              },
              {
                area: "Trust Gap at First Impression",
                finding: "Without visible doctor credentials, treatment outcomes, and institutional authority on the homepage, high-intent visitors had no rapid basis for trust — likely increasing bounce rates among the patients most ready to book.",
                opportunity: "Trust architecture improvements could reduce pre-inquiry abandonment and improve lead quality.",
                severity: "medium",
              },
              {
                area: "Local Search Invisibility",
                finding: "No structured local SEO presence meant the clinic was largely absent from the search results where Khulna-based patients were looking for aesthetic and laser treatments at the moment of decision.",
                opportunity: "Local SEO infrastructure may generate consistent organic discovery from patients with immediate booking intent.",
                severity: "medium",
              },
              {
                area: "No Operational Dashboard",
                finding: "Without visibility into the appointment pipeline, lead conversion data, or channel performance, operational decisions were made without evidence. This creates compounding inefficiency over time.",
                opportunity: "A real-time operational dashboard may enable data-driven improvements across all infrastructure components.",
                severity: "low",
              },
            ].map((item, i) => (
              <AnimatedSection key={item.area} delay={i * 0.06}>
                <div className="bg-[#070A13] border border-white/8 rounded-2xl p-6 hover:border-white/14 transition-all duration-300 h-full">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-display text-base font-bold text-[#F7F5DE] leading-snug pr-4">{item.area}</h3>
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shrink-0 ${
                      item.severity === "high"
                        ? "text-red-400 bg-red-500/10 border border-red-500/20"
                        : item.severity === "medium"
                        ? "text-amber-400 bg-amber-500/10 border border-amber-500/20"
                        : "text-blue-400 bg-blue-500/10 border border-blue-500/20"
                    }`}>
                      {item.severity === "high" ? "Critical" : item.severity === "medium" ? "Significant" : "Operational"}
                    </span>
                  </div>
                  <p className="text-[#F7F5DE]/45 text-sm leading-relaxed mb-4">{item.finding}</p>
                  <div className="pt-4 border-t border-white/6">
                    <p className="text-[10px] text-[#1F75FF]/60 uppercase tracking-widest mb-1.5">Potential Opportunity</p>
                    <p className="text-sm text-[#F7F5DE]/65 leading-relaxed">{item.opportunity}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── INFRASTRUCTURE MODULES ─────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-14 text-center">
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Strategic Case Study System</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4">
              10 Authority Documents.<br />One Infrastructure Story.
            </h2>
            <p className="text-[#F7F5DE]/45 text-sm max-w-md mx-auto leading-relaxed">
              The FemmeDerma transformation is documented across 10 modular authority assets — each designed for a specific strategic purpose.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {documents.map((doc, i) => (
              <AnimatedSection key={doc.id} delay={i * 0.04}>
                <div className="bg-[#0D1322] border border-white/8 rounded-xl p-5 hover:border-[#1F75FF]/20 hover:bg-[#0D1322] transition-all duration-300 group flex items-start gap-4">
                  <span className="font-display text-sm font-bold text-[#1F75FF]/40 shrink-0 mt-0.5">{doc.id}</span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#F7F5DE] mb-1.5 leading-snug">{doc.title}</h3>
                    <p className="text-xs text-[#F7F5DE]/40 leading-relaxed">{doc.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── INFRASTRUCTURE MODULES VISUAL ──────────── */}
      <section className="py-20 px-6 bg-[#0D1322] border-y border-white/6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <AnimatedSection>
              <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-5">Infrastructure Modules</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-5">
                Every Module Engineered for a Specific Outcome
              </h2>
              <p className="text-[#F7F5DE]/50 text-sm leading-relaxed mb-8">
                FemmeDerma's infrastructure is not a website with features bolted on. Each module is purpose-built — designed to work independently and compound in effectiveness when integrated together.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Monitor, label: "Website System" },
                  { icon: Smartphone, label: "Mobile Booking" },
                  { icon: MessageCircle, label: "AI Inquiry" },
                  { icon: Users, label: "CRM Pipeline" },
                  { icon: Zap, label: "Automation" },
                  { icon: Search, label: "Local SEO" },
                ].map((m) => (
                  <div key={m.label} className="flex items-center gap-3 bg-[#070A13] border border-white/8 rounded-xl p-3.5">
                    <div className="w-8 h-8 rounded-lg bg-[#1F75FF]/10 border border-[#1F75FF]/20 flex items-center justify-center">
                      <m.icon size={14} className="text-[#1F75FF]" />
                    </div>
                    <span className="text-sm font-medium text-[#F7F5DE]/70">{m.label}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.12}>
              <div className="bg-[#070A13] border border-white/8 rounded-2xl p-7 space-y-5">
                <p className="text-xs font-semibold tracking-widest text-[#F7F5DE]/30 uppercase">Operational Dashboard</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Total Inquiries", value: "284", sub: "Since launch" },
                    { label: "Avg Response", value: "<2m", sub: "AI-assisted" },
                    { label: "Mobile Sessions", value: "74%", sub: "Of all traffic" },
                    { label: "Specialists Listed", value: "4+", sub: "With credentials" },
                  ].map((s) => (
                    <div key={s.label} className="bg-white/4 border border-white/6 rounded-xl p-4">
                      <p className="text-[9px] text-[#F7F5DE]/30 uppercase tracking-wider mb-1">{s.label}</p>
                      <p className="font-display text-xl font-bold text-[#F7F5DE] mb-0.5">{s.value}</p>
                      <p className="text-[9px] text-[#F7F5DE]/25">{s.sub}</p>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-white/6">
                  <p className="text-[10px] text-[#F7F5DE]/25 italic">Infrastructure operational. Appointment pipeline running.</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────── */}
      <section className="py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-5">Your Clinic. Next.</p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-5">
              Ready to Build Your Appointment Growth Infrastructure?
            </h2>
            <p className="text-[#F7F5DE]/50 text-base leading-relaxed mb-10 max-w-lg mx-auto">
              A free 30-minute infrastructure audit will show you exactly where your clinic's digital presence is losing patients — and what it would take to fix it.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] font-semibold px-8 py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_32px_rgba(31,117,255,0.55)] hover:scale-[1.02] active:scale-100"
              >
                Book a Free Infrastructure Audit
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 border border-white/12 text-[#F7F5DE] font-semibold px-8 py-4 rounded-[14px] text-sm transition-all hover:border-white/22 hover:bg-white/4"
              >
                View All Portfolio
                <ChevronRight size={14} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
}
