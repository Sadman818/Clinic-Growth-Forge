import { useState } from "react";
import { Link } from "wouter";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ChevronDown, ArrowRight } from "lucide-react";

const faqs = [
  {
    category: "Pricing & Investment",
    items: [
      {
        q: "What does a BlueWeb infrastructure system cost?",
        a: "Our infrastructure tiers start at $749 for the Starter System™ and $1,890 for the Growth Infrastructure™. Custom Infrastructure™ is priced based on scope, number of locations, and integration complexity. All pricing is transparent — no hidden fees, no surprise add-ons. A strategy call will determine which tier fits your clinic's current stage.",
      },
      {
        q: "How does payment work?",
        a: "Projects are structured with a deposit to initiate work and milestone-based payments tied to delivery stages. We don't require full payment upfront — the payment schedule is aligned with tangible deliverables, so you're paying for work completed, not work promised.",
      },
      {
        q: "Is this a monthly subscription or a one-time investment?",
        a: "The core infrastructure build is a one-time investment. Optional ongoing monitoring, performance optimisation, and maintenance support is available as a separate monthly arrangement. Your infrastructure is yours — we don't hold it hostage to monthly fees.",
      },
      {
        q: "Do you offer payment plans?",
        a: "Yes. For larger infrastructure builds, milestone-based payment plans can be structured to align with project delivery phases. This is discussed and agreed upon during the strategy call before any work begins.",
      },
    ],
  },
  {
    category: "Timelines & Delivery",
    items: [
      {
        q: "How long does an infrastructure build take?",
        a: "The Starter System™ typically delivers in 3–4 weeks. The Growth Infrastructure™ delivers in 6–7 weeks. Custom Infrastructure™ timelines are determined by scope. These timelines assume prompt client feedback and asset provision — delays in content or approvals extend delivery accordingly.",
      },
      {
        q: "What do you need from us to get started?",
        a: "To begin efficiently, we need: clinic branding assets (logo, colour palette if available), treatment list and descriptions, team/practitioner photos and credentials, any existing booking system or CRM details, and preferred communication channels. The more complete your brief, the faster and smoother the build.",
      },
      {
        q: "What if we need to make changes after delivery?",
        a: "Each project includes a structured revision window post-delivery. Minor content updates, text changes, and design tweaks within scope are covered. Significant scope additions — new pages, new automation workflows, additional integrations — are scoped as separate work.",
      },
    ],
  },
  {
    category: "Booking & CRM Systems",
    items: [
      {
        q: "Do you integrate with existing booking software?",
        a: "Yes. We integrate with the most commonly used clinic booking and practice management platforms. During the strategy call, we'll assess your current setup and determine the best integration approach. If your current system is limiting your operational efficiency, we'll also advise on alternatives.",
      },
      {
        q: "What does the CRM system look like?",
        a: "The CRM we build is purpose-built for clinic operations — not a generic sales tool. It centralises all patient inquiries from every channel (website, WhatsApp, Instagram), tracks lead status, assigns follow-up tasks, and provides a real-time dashboard of your appointment pipeline. Your team sees everything in one place.",
      },
      {
        q: "How does the WhatsApp booking integration work?",
        a: "The WhatsApp integration creates a direct, frictionless path from your website to a booking conversation. Patients click a single button — optimised for thumb-zone placement on mobile — and open a pre-filled WhatsApp message directed to your clinic. This reduces booking friction significantly for mobile-first patients.",
      },
    ],
  },
  {
    category: "AI & Automation",
    items: [
      {
        q: "What does the AI inquiry assistant actually do?",
        a: "The AI assistant handles the initial response to patient inquiries 24/7 — answering common questions about treatments, pricing ranges, availability, and booking processes. It qualifies leads, captures contact information, and routes high-intent patients toward booking while notifying your team. It doesn't replace your staff — it handles the high-volume, low-complexity interactions so your team can focus on what matters.",
      },
      {
        q: "Will the automation feel robotic to patients?",
        a: "No. The automation sequences are written and configured to feel natural, helpful, and aligned with your clinic's tone. Patients typically experience them as responsive, attentive communication — not as automated messages. The goal is to make your clinic feel more available and attentive, not less human.",
      },
      {
        q: "What happens after the automated follow-up sequences?",
        a: "Follow-up sequences are designed to either convert the patient to a booking or route them back to your team for personal attention. Leads that don't respond to automation are flagged in the CRM for manual follow-up — nothing falls through the gap.",
      },
    ],
  },
  {
    category: "SEO & Visibility",
    items: [
      {
        q: "What kind of SEO results can we expect?",
        a: "We build local SEO infrastructure — not generic rankings. The goal is to appear in front of patients in your geographic area searching for your specific treatments at the moment of intent. Results vary by market competitiveness and existing presence, but local SEO infrastructure typically begins to compound within 3–6 months of implementation. We do not guarantee specific ranking positions.",
      },
      {
        q: "Do you manage ongoing SEO?",
        a: "The initial build establishes the technical infrastructure, local schema, and page architecture. Ongoing SEO management — content publication, link building, Google Business optimisation — is available as a separate engagement. We'll advise on what ongoing effort is most impactful for your specific market.",
      },
      {
        q: "Will you optimise our Google Business Profile?",
        a: "Yes. Google Business Profile optimisation is a core component of our local SEO infrastructure — completing all fields, implementing service categories correctly, advising on photo optimisation, and setting up the review response framework. A fully optimised GBP is often the highest-ROI local visibility improvement for clinic operators.",
      },
    ],
  },
  {
    category: "Hosting & Ownership",
    items: [
      {
        q: "Who owns the website and infrastructure we build?",
        a: "You do. Fully. The website, the content, the domain, the automation configurations — all of it transfers to your ownership at project completion. We do not retain IP rights or lock you into proprietary platforms that you can't leave. Your infrastructure is yours.",
      },
      {
        q: "Where is the website hosted?",
        a: "We configure hosting on high-performance infrastructure appropriate for your clinic's traffic level and geographic location. Hosting is set up in your name, under your control. We advise on platform selection based on your technical comfort level and operational requirements.",
      },
      {
        q: "What ongoing support is available after launch?",
        a: "Post-launch support options range from a self-managed handover (with documentation) to an ongoing maintenance arrangement covering updates, monitoring, and performance reporting. Support scope and pricing are discussed and agreed upon before launch.",
      },
    ],
  },
  {
    category: "Onboarding & Strategy",
    items: [
      {
        q: "What happens on the first strategy call?",
        a: "The strategy call is a 30-minute working session — not a sales pitch. We audit your current digital infrastructure, identify the highest-impact gaps, and discuss what an appropriate system would look like for your clinic's stage and goals. You leave with a clear operational picture regardless of whether we work together.",
      },
      {
        q: "How involved do we need to be during the build?",
        a: "We structure the process to require your involvement at three key stages: the initial brief and asset collection, mid-build review, and final approval. Outside of these touchpoints, we work independently. You'll never be asked to manage the project — that's our responsibility.",
      },
      {
        q: "Do you work with clinics outside of [country]?",
        a: "Yes. We work with clinic operators across multiple markets. Infrastructure systems are built to function in any geographic context, and local SEO can be configured for any city or region. International projects are handled with the same process and timeline standards as domestic engagements.",
      },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border border-white/8 rounded-2xl bg-[#0D1322] overflow-hidden cursor-pointer group hover:border-white/14 transition-all duration-200"
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
        <p className="text-sm font-semibold text-[#F7F5DE] leading-snug">{q}</p>
        <ChevronDown
          size={16}
          className={`text-[#F7F5DE]/40 shrink-0 transition-transform duration-200 mt-0.5 ${open ? "rotate-180" : ""}`}
        />
      </div>
      {open && (
        <div className="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1">
          <div className="border-t border-white/6 pt-4">
            <p className="text-sm text-[#F7F5DE]/55 leading-relaxed">{a}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = activeCategory
    ? faqs.filter((f) => f.category === activeCategory)
    : faqs;

  return (
    <div className="bg-[#070A13] min-h-screen">

      {/* ── HERO ───────────────────────────────────── */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-5">Frequently Asked Questions</p>
            <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-5">
              Everything You Need to Know
            </h1>
            <p className="text-[#F7F5DE]/50 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Clear answers to the questions clinic operators ask before investing in infrastructure. No vague promises, no marketing fluff.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CATEGORY FILTER ────────────────────────── */}
      <div className="px-6 pb-10">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => setActiveCategory(null)}
                className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
                  activeCategory === null
                    ? "bg-[#1F75FF] border-[#1F75FF] text-[#F7F5DE]"
                    : "border-white/12 text-[#F7F5DE]/55 hover:border-white/22 hover:text-[#F7F5DE]"
                }`}
              >
                All Questions
              </button>
              {faqs.map((f) => (
                <button
                  key={f.category}
                  onClick={() => setActiveCategory(activeCategory === f.category ? null : f.category)}
                  className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
                    activeCategory === f.category
                      ? "bg-[#1F75FF] border-[#1F75FF] text-[#F7F5DE]"
                      : "border-white/12 text-[#F7F5DE]/55 hover:border-white/22 hover:text-[#F7F5DE]"
                  }`}
                >
                  {f.category}
                </button>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* ── FAQ LIST ───────────────────────────────── */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          {filtered.map((section, si) => (
            <AnimatedSection key={section.category} delay={si * 0.04}>
              <div>
                <h2 className="text-xs font-bold tracking-widest text-[#1F75FF] uppercase mb-5 pb-4 border-b border-white/6">
                  {section.category}
                </h2>
                <div className="space-y-3">
                  {section.items.map((item) => (
                    <FAQItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── STILL HAVE QUESTIONS ───────────────────── */}
      <section className="py-20 px-6 border-t border-white/6">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-5">
              Still Have Questions?
            </h2>
            <p className="text-[#F7F5DE]/50 text-sm leading-relaxed mb-8">
              The strategy call is free. 30 minutes. We'll answer everything specific to your clinic's situation — and you'll leave with a clear operational picture either way.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] font-semibold px-7 py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_28px_rgba(31,117,255,0.5)] hover:scale-[1.02] active:scale-100"
              >
                Book a Free Strategy Call
                <ArrowRight size={14} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
}
