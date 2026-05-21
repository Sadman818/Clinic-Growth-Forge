import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Check } from "lucide-react";

const SESSION_KEY = "bw_popup_shown";

export function LeadPopup() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"form" | "success">("form");
  const [form, setForm] = useState({ name: "", clinic: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;
    // Show after scrolling 45% of the page
    function onScroll() {
      const scrolled = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      if (scrolled > 0.45) {
        setOpen(true);
        sessionStorage.setItem(SESSION_KEY, "1");
        window.removeEventListener("scroll", onScroll);
      }
    }
    // Also show after 18s if no scroll trigger
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem(SESSION_KEY)) {
        setOpen(true);
        sessionStorage.setItem(SESSION_KEY, "1");
      }
    }, 18000);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  function close() {
    setOpen(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setStep("success");
  }

  function update(k: string, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="fixed inset-x-4 bottom-4 sm:inset-auto sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-[101] w-full sm:max-w-[460px]"
          >
            <div className="bg-[#0D1322] border border-white/10 rounded-2xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)]">
              {/* Blue glow top */}
              <div className="h-1 w-full bg-gradient-to-r from-[#1F75FF] via-[#38bdf8] to-[#1F75FF]" />

              <div className="px-7 pt-6 pb-7">
                <button
                  onClick={close}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/6 hover:bg-white/10 flex items-center justify-center text-[#F7F5DE]/40 hover:text-[#F7F5DE] transition-all"
                >
                  <X size={14} />
                </button>

                <AnimatePresence mode="wait">
                  {step === "form" ? (
                    <motion.div key="form" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                      <div className="mb-5">
                        <p className="text-[10px] font-bold tracking-widest text-[#1F75FF] uppercase mb-2">Free Clinic Infrastructure Audit™</p>
                        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F7F5DE] leading-tight mb-2">
                          Is Your Clinic Losing Appointments It's Already Earned?
                        </h2>
                        <p className="text-sm text-[#F7F5DE]/45 leading-relaxed">
                          Get a free 30-minute infrastructure review — booking flow, mobile UX, trust architecture, and conversion analysis.
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-5">
                        {["Booking Flow Analysis", "Mobile UX Review", "Opportunity Score"].map((item) => (
                          <div key={item} className="flex items-center gap-1.5">
                            <Check size={11} className="text-[#1F75FF]" />
                            <span className="text-[11px] text-[#F7F5DE]/50">{item}</span>
                          </div>
                        ))}
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[10px] font-medium text-[#F7F5DE]/35 tracking-wide">Full Name *</label>
                            <input
                              value={form.name}
                              onChange={(e) => update("name", e.target.value)}
                              placeholder="Dr. Sarah Khan"
                              required
                              className="w-full bg-white/4 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/15 focus:outline-none focus:border-[#1F75FF]/45 transition-all"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-medium text-[#F7F5DE]/35 tracking-wide">Clinic Name</label>
                            <input
                              value={form.clinic}
                              onChange={(e) => update("clinic", e.target.value)}
                              placeholder="Your Clinic"
                              className="w-full bg-white/4 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/15 focus:outline-none focus:border-[#1F75FF]/45 transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-medium text-[#F7F5DE]/35 tracking-wide">Email Address *</label>
                          <input
                            type="email"
                            value={form.email}
                            onChange={(e) => update("email", e.target.value)}
                            placeholder="you@yourclinic.com"
                            required
                            className="w-full bg-white/4 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/15 focus:outline-none focus:border-[#1F75FF]/45 transition-all"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-medium text-[#F7F5DE]/35 tracking-wide">WhatsApp / Phone</label>
                          <input
                            type="tel"
                            value={form.phone}
                            onChange={(e) => update("phone", e.target.value)}
                            placeholder="+1 555 000 0000"
                            className="w-full bg-white/4 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/15 focus:outline-none focus:border-[#1F75FF]/45 transition-all"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={loading || !form.name || !form.email}
                          className="flex items-center justify-center gap-2 w-full bg-[#1F75FF] hover:bg-[#1a63d9] disabled:opacity-50 text-white font-semibold py-3.5 rounded-[14px] text-sm transition-all hover:shadow-[0_0_24px_rgba(31,117,255,0.45)] mt-1"
                        >
                          {loading ? (
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          ) : (
                            <>Get My Free Audit <ArrowRight size={13} /></>
                          )}
                        </button>
                        <p className="text-[10px] text-[#F7F5DE]/20 text-center">No commitment. No spam. 30-minute working session.</p>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 250, damping: 20 }}
                        className="w-14 h-14 rounded-2xl bg-[#1F75FF]/15 border border-[#1F75FF]/25 flex items-center justify-center mx-auto mb-4"
                      >
                        <Check size={24} className="text-[#1F75FF]" />
                      </motion.div>
                      <h3 className="font-display text-xl font-bold text-[#F7F5DE] mb-2">You're on the list.</h3>
                      <p className="text-sm text-[#F7F5DE]/45 leading-relaxed mb-5">
                        We'll reach out within 24 hours to schedule your free infrastructure audit session.
                      </p>
                      <button
                        onClick={close}
                        className="text-xs text-[#F7F5DE]/30 hover:text-[#F7F5DE]/60 transition-colors"
                      >
                        Close this window
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
