import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import femmedermaImg from "@assets/screenshot-1779192744710.png";

function BeforeVisual() {
  return (
    <div className="w-full h-full bg-[#111318] flex flex-col">
      {/* Fake browser bar */}
      <div className="flex items-center gap-1.5 px-3 py-2 bg-[#1a1d25] border-b border-white/6 shrink-0">
        <div className="w-2 h-2 rounded-full bg-red-500/50" />
        <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
        <div className="w-2 h-2 rounded-full bg-green-500/50" />
        <div className="flex-1 bg-white/5 rounded h-3.5 mx-2" />
      </div>
      {/* Fake outdated website content */}
      <div className="flex-1 p-4 space-y-3 overflow-hidden">
        <div className="bg-[#2a1a3a] h-16 rounded flex items-center justify-center">
          <p className="text-xs text-purple-300/50 font-mono">CLINIC NAME</p>
        </div>
        <div className="grid grid-cols-3 gap-2 opacity-60">
          {["Home", "About", "Services", "Contact"].slice(0, 3).map((n) => (
            <div key={n} className="bg-white/4 h-5 rounded text-[8px] text-white/30 flex items-center justify-center">{n}</div>
          ))}
        </div>
        <div className="bg-white/3 h-24 rounded border border-white/5 flex items-center justify-center">
          <p className="text-[9px] text-white/20 text-center px-4">Welcome to our clinic.<br />We provide quality services.</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white/3 h-20 rounded border border-white/5" />
          <div className="bg-white/3 h-20 rounded border border-white/5" />
        </div>
        <div className="bg-purple-800/20 border border-purple-500/15 h-8 rounded flex items-center justify-center">
          <p className="text-[9px] text-purple-400/50">CALL US: +880 XXX XXX</p>
        </div>
        <div className="space-y-1.5 opacity-40">
          <div className="bg-white/4 h-2 rounded w-full" />
          <div className="bg-white/4 h-2 rounded w-3/4" />
          <div className="bg-white/4 h-2 rounded w-5/6" />
        </div>
        <div className="flex gap-2">
          <div className="bg-white/5 border border-white/8 h-16 rounded flex-1 flex items-center justify-center">
            <p className="text-[8px] text-white/20">Service 1</p>
          </div>
          <div className="bg-white/5 border border-white/8 h-16 rounded flex-1 flex items-center justify-center">
            <p className="text-[8px] text-white/20">Service 2</p>
          </div>
          <div className="bg-white/5 border border-white/8 h-16 rounded flex-1 flex items-center justify-center">
            <p className="text-[8px] text-white/20">Service 3</p>
          </div>
        </div>
        <div className="bg-white/3 border border-white/5 rounded p-3 space-y-1">
          <div className="bg-white/5 h-5 rounded w-2/3" />
          <div className="bg-white/5 h-3 rounded w-full" />
          <div className="bg-white/5 h-3 rounded w-4/5" />
          <div className="bg-purple-600/30 h-6 rounded mt-2 flex items-center justify-center">
            <p className="text-[8px] text-purple-300/60">Contact Us</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePos = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => { if (dragging) updatePos(e.clientX); }, [dragging, updatePos]);
  const onTouchMove = useCallback((e: React.TouchEvent) => { updatePos(e.touches[0].clientX); }, [updatePos]);

  return (
    <section className="py-28 px-6 bg-[#070A13]">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="text-center mb-14">
          <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Before vs After Visual Breakdown™</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4">
            The Infrastructure Gap — Visualised
          </h2>
          <p className="text-[#F7F5DE]/45 text-sm max-w-md mx-auto leading-relaxed">
            Drag the slider to compare a typical pre-BlueWeb clinic presence vs. the FemmeDerma infrastructure system we delivered.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="relative max-w-4xl mx-auto">
            {/* Labels */}
            <div className="flex justify-between mb-3">
              <span className="text-[10px] font-bold tracking-widest text-red-400/70 uppercase flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-400/60" /> Before
              </span>
              <span className="text-[10px] font-bold tracking-widest text-emerald-400/70 uppercase flex items-center gap-1.5">
                After <div className="w-2 h-2 rounded-full bg-emerald-400/60" />
              </span>
            </div>

            {/* Slider container */}
            <div
              ref={containerRef}
              className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.6)] cursor-col-resize select-none"
              style={{ height: "500px" }}
              onMouseMove={onMouseMove}
              onMouseDown={() => setDragging(true)}
              onMouseUp={() => setDragging(false)}
              onMouseLeave={() => setDragging(false)}
              onTouchMove={onTouchMove}
              onTouchStart={() => setDragging(true)}
              onTouchEnd={() => setDragging(false)}
            >
              {/* After image (full width underneath) */}
              <div className="absolute inset-0">
                <img src={femmedermaImg} alt="After — BlueWeb Infrastructure" className="w-full h-full object-cover object-top" />
                <div className="absolute bottom-4 right-4">
                  <span className="text-[10px] font-bold bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-2.5 py-1 rounded-full">BlueWeb Infrastructure</span>
                </div>
              </div>

              {/* Before (clipped left portion) */}
              <div className="absolute inset-0 overflow-hidden" style={{ width: `${sliderPos}%` }}>
                <div className="absolute inset-0" style={{ width: containerRef.current?.getBoundingClientRect().width || "100%" }}>
                  <BeforeVisual />
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="text-[10px] font-bold bg-red-500/20 border border-red-500/30 text-red-400 px-2.5 py-1 rounded-full">Before BlueWeb</span>
                </div>
              </div>

              {/* Divider handle */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white/80 shadow-[0_0_12px_rgba(255,255,255,0.3)]"
                style={{ left: `${sliderPos}%` }}
              >
                <motion.div
                  animate={{ scale: dragging ? 1.1 : 1 }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.5)] flex items-center justify-center cursor-col-resize"
                >
                  <div className="flex gap-0.5">
                    <div className="w-0.5 h-4 bg-[#070A13]/50 rounded-full" />
                    <div className="w-0.5 h-4 bg-[#070A13]/50 rounded-full" />
                    <div className="w-0.5 h-4 bg-[#070A13]/50 rounded-full" />
                  </div>
                </motion.div>
              </div>
            </div>

            <p className="text-center text-xs text-[#F7F5DE]/20 mt-4">← Drag to compare →</p>
          </div>
        </AnimatedSection>

        {/* Comparison points */}
        <AnimatedSection delay={0.2} className="mt-14">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { before: "No clear CTA", after: "Persistent booking button" },
              { before: "Desktop-only layout", after: "Mobile-first architecture" },
              { before: "Generic imagery", after: "Clinical trust signals" },
              { before: "Static contact form", after: "WhatsApp + AI inquiry" },
            ].map((item, i) => (
              <div key={i} className="bg-[#0D1322] border border-white/8 rounded-xl p-4">
                <div className="flex items-center gap-1.5 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400/60" />
                  <p className="text-[10px] text-red-400/60 font-semibold">Before</p>
                </div>
                <p className="text-xs text-[#F7F5DE]/40 mb-3">{item.before}</p>
                <div className="flex items-center gap-1.5 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" />
                  <p className="text-[10px] text-emerald-400/60 font-semibold">After</p>
                </div>
                <p className="text-xs text-[#F7F5DE]/70 font-medium">{item.after}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
