import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface Message {
  id: number;
  from: "bot" | "user";
  text: string;
  links?: { label: string; href: string }[];
}

const QUICK_REPLIES = [
  "What does BlueWeb do?",
  "How much does it cost?",
  "How fast is delivery?",
  "Do I get full ownership?",
  "What clinics do you work with?",
];

function getReply(input: string): { text: string; links?: { label: string; href: string }[] } {
  const q = input.toLowerCase();

  if (q.includes("what") && (q.includes("do") || q.includes("does") || q.includes("is"))) {
    return {
      text: "BlueWeb builds Premium Appointment Growth Infrastructure for modern clinics — not websites. We architect the full operational system: booking flows, CRM pipelines, AI inquiry handling, trust architecture, automation sequences, and local SEO. Everything engineered to convert patient interest into confirmed appointments.",
      links: [{ label: "See our services →", href: "/services" }],
    };
  }
  if (q.includes("cost") || q.includes("price") || q.includes("pricing") || q.includes("much")) {
    return {
      text: "Our infrastructure tiers start at $749 for the Launch System™ and $1,890 for the Appointment Engine™. Custom Infrastructure OS™ is priced by scope. All pricing is transparent — no hidden fees, no monthly lock-ins.",
      links: [{ label: "View all tiers →", href: "/services" }, { label: "Calculate your ROI →", href: "/roi-calculator" }],
    };
  }
  if (q.includes("fast") || q.includes("long") || q.includes("time") || q.includes("deliver") || q.includes("week")) {
    return {
      text: "The Launch System™ delivers in 3–4 weeks. The Appointment Engine™ in 6–7 weeks. Custom builds are scoped per project. We move fast — but never at the expense of infrastructure quality.",
    };
  }
  if (q.includes("own") || q.includes("ownership") || q.includes("mine") || q.includes("keep")) {
    return {
      text: "Everything is yours. The website, code, domain, automation configurations, CRM data — all of it transfers to your ownership at project completion. We don't hold anything hostage to retainer fees.",
    };
  }
  if (q.includes("clinic") || q.includes("who") || q.includes("client") || q.includes("work with")) {
    return {
      text: "We specialise exclusively in healthcare and aesthetic clinics — med spas, skin clinics, dental practices, aesthetic centres, hair clinics, cosmetic surgeons, and IVF clinics. Our frameworks are purpose-built for clinic patient acquisition dynamics.",
      links: [{ label: "See case study →", href: "/case-study/femmederma" }],
    };
  }
  if (q.includes("ai") || q.includes("chatbot") || q.includes("automat") || q.includes("bot")) {
    return {
      text: "Our AI Inquiry Assistant handles patient inquiries 24/7 — qualifying leads, answering treatment questions, and routing high-intent patients toward booking. Response time: under 30 seconds. It doesn't replace your staff, it handles the volume so your team focuses on what matters.",
    };
  }
  if (q.includes("crm") || q.includes("lead") || q.includes("pipeline") || q.includes("track")) {
    return {
      text: "The CRM we build is purpose-built for clinic operations. All patient inquiries — from every channel — centralise into a single dashboard with lead status, follow-up queues, appointment pipeline, and conversion tracking. Full operational visibility in one place.",
    };
  }
  if (q.includes("seo") || q.includes("google") || q.includes("search") || q.includes("rank") || q.includes("find")) {
    return {
      text: "We build local SEO infrastructure — not generic keyword stuffing. Service-specific pages, Google Business optimisation, schema markup, and location architecture — all designed to appear in front of patients searching for your treatments in your city, at the moment of booking intent.",
    };
  }
  if (q.includes("mobile") || q.includes("phone") || q.includes("responsive")) {
    return {
      text: "73% of patients search for clinics on mobile. Our infrastructure is architected mobile-first — thumb-zone CTAs, sub-2-second load perception, WhatsApp-native booking flows, and simplified contact paths. Mobile UX is not a feature. It's a foundation.",
    };
  }
  if (q.includes("audit") || q.includes("free") || q.includes("start") || q.includes("begin") || q.includes("get started")) {
    return {
      text: "The free infrastructure audit is a 30-minute working session — not a sales pitch. We audit your current digital system, identify the highest-impact gaps, and give you a clear operational picture. No commitment required.",
      links: [{ label: "Book your free audit →", href: "/contact" }],
    };
  }
  if (q.includes("book") || q.includes("contact") || q.includes("call") || q.includes("talk") || q.includes("speak")) {
    return {
      text: "You can book a free 30-minute strategy call through the contact page. We review your clinic's digital infrastructure and tell you exactly what's working, what's not, and what we'd build for you.",
      links: [{ label: "Book a call →", href: "/contact" }],
    };
  }
  if (q.includes("case study") || q.includes("portfolio") || q.includes("example") || q.includes("femmederma")) {
    return {
      text: "Our flagship case study documents the FemmeDerma Aesthetics & Laser Centre infrastructure build in Khulna — a complete transformation covering 6 operational systems across 10 authority documents.",
      links: [{ label: "Read full case study →", href: "/case-study/femmederma" }],
    };
  }
  if (q.includes("hello") || q.includes("hi") || q.includes("hey") || q.includes("help")) {
    return {
      text: "Hello — I'm the BlueWeb infrastructure assistant. I can answer questions about our services, pricing, delivery timelines, infrastructure systems, or help you determine which package fits your clinic. What would you like to know?",
    };
  }
  return {
    text: "That's a great question. The best way to get a precise answer for your clinic's specific situation is through a free 30-minute strategy call — we'll be able to give you a clear, operational answer rather than a generic one.",
    links: [{ label: "Book a free call →", href: "/contact" }, { label: "Browse FAQ →", href: "/faq" }],
  };
}

let idCounter = 10;

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      from: "bot",
      text: "Hello — I'm BlueWeb's infrastructure assistant. Ask me anything about our clinic growth systems, pricing, timelines, or how we work.",
      links: [],
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, typing]);

  function sendMessage(text: string) {
    if (!text.trim()) return;
    const userMsg: Message = { id: ++idCounter, from: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const reply = getReply(text);
      setTyping(false);
      setMessages((m) => [...m, { id: ++idCounter, from: "bot", ...reply }]);
    }, 900 + Math.random() * 600);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <>
      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen(!open)}
        animate={{ scale: open ? 0.9 : 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#1F75FF] rounded-full shadow-[0_8px_32px_rgba(31,117,255,0.5)] flex items-center justify-center"
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={22} className="text-white" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle size={22} className="text-white" />
            </motion.div>
          )}
        </AnimatePresence>
        {!open && (
          <motion.div
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            className="absolute inset-0 rounded-full border-2 border-[#1F75FF]"
          />
        )}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[380px] max-h-[600px] flex flex-col bg-[#070A13] border border-white/10 rounded-2xl shadow-[0_32px_80px_rgba(0,0,0,0.7)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/8 bg-[#0D1322]">
              <div className="w-9 h-9 rounded-xl bg-[#1F75FF]/20 border border-[#1F75FF]/30 flex items-center justify-center">
                <MessageCircle size={15} className="text-[#1F75FF]" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#F7F5DE]">BlueWeb Assistant</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="text-[10px] text-[#F7F5DE]/35">Infrastructure Intelligence · Always online</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="ml-auto text-[#F7F5DE]/25 hover:text-[#F7F5DE]/60 transition-colors">
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] ${msg.from === "user" ? "" : ""}`}>
                    <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.from === "user"
                        ? "bg-[#1F75FF] text-white rounded-br-md"
                        : "bg-[#0D1322] border border-white/8 text-[#F7F5DE]/80 rounded-bl-md"
                    }`}>
                      {msg.text}
                    </div>
                    {msg.links && msg.links.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {msg.links.map((l) => (
                          <Link
                            key={l.href}
                            href={l.href}
                            onClick={() => setOpen(false)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1F75FF] bg-[#1F75FF]/10 border border-[#1F75FF]/20 px-3 py-1.5 rounded-full hover:bg-[#1F75FF]/15 transition-all"
                          >
                            {l.label} <ArrowRight size={10} />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-[#0D1322] border border-white/8 px-4 py-3 rounded-2xl rounded-bl-md">
                    <div className="flex gap-1.5 items-center h-4">
                      {[0, 1, 2].map((i) => (
                        <motion.div key={i} animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
                          className="w-1.5 h-1.5 rounded-full bg-[#F7F5DE]/30" />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2">
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_REPLIES.slice(0, 3).map((qr) => (
                    <button key={qr} onClick={() => sendMessage(qr)}
                      className="text-[10px] font-medium text-[#F7F5DE]/50 bg-white/4 border border-white/8 px-3 py-1.5 rounded-full hover:bg-white/8 hover:text-[#F7F5DE]/80 transition-all">
                      {qr}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <form onSubmit={handleSubmit} className="px-4 py-3 border-t border-white/8 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about pricing, services, timelines..."
                className="flex-1 bg-white/4 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/20 focus:outline-none focus:border-[#1F75FF]/40 transition-all"
              />
              <button type="submit" disabled={!input.trim()}
                className="w-10 h-10 bg-[#1F75FF] hover:bg-[#1a63d9] disabled:opacity-40 rounded-xl flex items-center justify-center shrink-0 transition-all">
                <Send size={14} className="text-white" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
