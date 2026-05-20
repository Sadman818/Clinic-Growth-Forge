import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SiInstagram, SiWhatsapp } from "react-icons/si";
import { Send, CheckCircle2, Clock, ArrowRight } from "lucide-react";
import { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const contactSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  clinicName: z.string().min(2, "Clinic name is required"),
  clinicUrl: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  service: z.enum(["starter", "growth", "custom", "unsure"]),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { fullName: "", clinicName: "", clinicUrl: "", service: "unsure", message: "" },
  });

  function onSubmit(_data: ContactFormData) {
    setTimeout(() => setSubmitted(true), 800);
  }

  return (
    <div className="bg-[#070A13] min-h-screen">
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">

        <AnimatedSection className="mb-20 text-center">
          <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Get in Touch</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4">
            Let's Build Your<br />
            <span className="text-[#1F75FF]">Growth Infrastructure</span>
          </h1>
          <p className="text-[#F7F5DE]/55 text-lg max-w-xl leading-relaxed mx-auto">
            Book a free 30-minute audit or send us a message. We'll review your clinic's digital infrastructure and tell you exactly what's leaking and what to fix.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* Left */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatedSection direction="left">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-widest text-[#F7F5DE]/30 uppercase mb-5">Reach Us Directly</p>
                {[
                  {
                    id: "instagram",
                    label: "Instagram",
                    handle: "@iamsadmaan",
                    href: "https://instagram.com/iamsadmaan",
                    Icon: SiInstagram,
                    hover: "hover:border-pink-500/30 hover:bg-pink-500/6",
                  },
                  {
                    id: "whatsapp",
                    label: "WhatsApp",
                    handle: "+880 181 335 5909",
                    href: "https://wa.me/8801813355909",
                    Icon: SiWhatsapp,
                    hover: "hover:border-green-500/30 hover:bg-green-500/6",
                  },
                ].map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 p-4 rounded-xl border border-white/8 bg-[#0D1322] text-[#F7F5DE]/60 transition-all duration-200 group ${channel.hover}`}
                    data-testid={`link-contact-${channel.id}`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center transition-all">
                      <channel.Icon size={16} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#F7F5DE]">{channel.label}</p>
                      <p className="text-xs text-[#F7F5DE]/40">{channel.handle}</p>
                    </div>
                    <ArrowRight size={14} className="ml-auto opacity-0 group-hover:opacity-60 transition-opacity" />
                  </a>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.1}>
              <div className="bg-[#0D1322] rounded-xl border border-white/8 p-5">
                <div className="flex items-center gap-3 mb-3">
                  <Clock size={14} className="text-[#1F75FF]" />
                  <p className="text-xs font-semibold tracking-widest text-[#F7F5DE]/40 uppercase">Response Time</p>
                </div>
                <p className="text-sm text-[#F7F5DE]/55 leading-relaxed">
                  We typically respond within a few hours. For urgent enquiries, WhatsApp is fastest.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.2}>
              <div className="bg-[#0D1322] rounded-xl border border-[#1F75FF]/20 p-5">
                <p className="text-xs font-bold text-[#1F75FF] uppercase tracking-widest mb-3">Free Audit Includes</p>
                <ul className="space-y-2">
                  {[
                    "Full website infrastructure review",
                    "Booking flow friction analysis",
                    "Conversion opportunity report",
                    "Recommended infrastructure roadmap",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-[#F7F5DE]/50">
                      <span className="text-[#1F75FF] mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>

          {/* Right — form */}
          <AnimatedSection className="lg:col-span-3" direction="right" delay={0.1}>
            <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                  <CheckCircle2 size={48} className="text-[#1F75FF]" />
                  <h3 className="font-display text-2xl font-bold text-[#F7F5DE]">Message sent.</h3>
                  <p className="text-[#F7F5DE]/50 text-sm max-w-xs leading-relaxed">
                    We'll review your details and get back to you within a few hours with clear next steps.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" data-testid="form-contact">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F7F5DE]/40 tracking-wide" htmlFor="fullName">
                        Full Name <span className="text-[#1F75FF]">*</span>
                      </label>
                      <input
                        id="fullName"
                        {...register("fullName")}
                        placeholder="Dr. Sarah Chen"
                        className="w-full bg-white/4 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/20 focus:outline-none focus:border-[#1F75FF]/50 focus:ring-1 focus:ring-[#1F75FF]/20 transition-all"
                        data-testid="input-contact-fullname"
                      />
                      {errors.fullName && <p className="text-xs text-red-400">{errors.fullName.message}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[#F7F5DE]/40 tracking-wide" htmlFor="clinicName">
                        Clinic Name <span className="text-[#1F75FF]">*</span>
                      </label>
                      <input
                        id="clinicName"
                        {...register("clinicName")}
                        placeholder="FemmeDerma Clinic"
                        className="w-full bg-white/4 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/20 focus:outline-none focus:border-[#1F75FF]/50 focus:ring-1 focus:ring-[#1F75FF]/20 transition-all"
                        data-testid="input-contact-clinicname"
                      />
                      {errors.clinicName && <p className="text-xs text-red-400">{errors.clinicName.message}</p>}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F7F5DE]/40 tracking-wide" htmlFor="clinicUrl">
                      Clinic Website URL
                    </label>
                    <input
                      id="clinicUrl"
                      {...register("clinicUrl")}
                      placeholder="https://yourclinic.com"
                      className="w-full bg-white/4 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/20 focus:outline-none focus:border-[#1F75FF]/50 focus:ring-1 focus:ring-[#1F75FF]/20 transition-all"
                      data-testid="input-contact-clinicurl"
                    />
                    {errors.clinicUrl && <p className="text-xs text-red-400">{errors.clinicUrl.message}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F7F5DE]/40 tracking-wide">
                      Which plan interests you? <span className="text-[#1F75FF]">*</span>
                    </label>
                    <select
                      {...register("service")}
                      className="w-full bg-white/4 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F7F5DE] focus:outline-none focus:border-[#1F75FF]/50 focus:ring-1 focus:ring-[#1F75FF]/20 transition-all appearance-none"
                      data-testid="select-contact-service"
                    >
                      <option value="unsure" className="bg-[#0D1322]">Not sure yet</option>
                      <option value="starter" className="bg-[#0D1322]">Starter System™ — from $749</option>
                      <option value="growth" className="bg-[#0D1322]">Growth Infrastructure™ — from $1,890</option>
                      <option value="custom" className="bg-[#0D1322]">Custom Infrastructure™</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#F7F5DE]/40 tracking-wide" htmlFor="message">
                      Tell us about your clinic <span className="text-[#1F75FF]">*</span>
                    </label>
                    <textarea
                      id="message"
                      {...register("message")}
                      rows={4}
                      placeholder="Tell us about your clinic, your current digital setup, and what you're looking to improve..."
                      className="w-full bg-white/4 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/20 focus:outline-none focus:border-[#1F75FF]/50 focus:ring-1 focus:ring-[#1F75FF]/20 transition-all resize-none"
                      data-testid="textarea-contact-message"
                    />
                    {errors.message && <p className="text-xs text-red-400">{errors.message.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center justify-center gap-2 w-full bg-[#1F75FF] hover:bg-[#1a63d9] disabled:opacity-60 text-[#F7F5DE] font-semibold py-4 rounded-[14px] text-sm transition-all hover:shadow-[0_0_25px_rgba(31,117,255,0.5)] hover:scale-[1.01] active:scale-100"
                    data-testid="btn-contact-submit"
                  >
                    {isSubmitting ? "Sending..." : (
                      <>
                        Book My Free Infrastructure Audit
                        <Send size={14} />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-[#F7F5DE]/25">
                    Free, 30-minute strategy call · No commitment required
                  </p>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
