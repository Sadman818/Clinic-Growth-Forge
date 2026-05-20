import { ExternalLink } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import femmedermaImg from "@assets/screenshot-1779192744710.png";

const projects = [
  {
    id: "femmederma",
    name: "FemmeDerma Aesthetics & Laser Centre",
    tag: "Skin & Aesthetics Clinic · Full System Build",
    description:
      "Complete website infrastructure for an aesthetics & laser centre in Khulna. Trust architecture, mobile-first booking flow, WhatsApp integration, and premium design. Patients can discover, trust, and book in minutes.",
    link: "https://thefemmederma.lovable.app/",
    status: "live",
    accent: "#e879f9",
    imgSrc: femmedermaImg,
    results: ["10K+ Happy Clients", "15+ Treatments Listed", "4+ Specialists Showcased"],
  },
  {
    id: "medspa",
    name: "MedSpa Studio",
    tag: "Med Spa · In Progress",
    description:
      "Appointment-focused redesign for a premium aesthetic med spa. Reducing booking friction and communicating trust through premium design and automation.",
    link: null,
    status: "soon",
    accent: "#38bdf8",
    imgSrc: null,
    results: [],
  },
  {
    id: "smilepro",
    name: "SmilePro Dental",
    tag: "Dental Clinic · Planned",
    description:
      "Full booking system and trust redesign for a modern dental practice. WhatsApp flow and patient-first conversion architecture.",
    link: null,
    status: "soon",
    accent: "#34d399",
    imgSrc: null,
    results: [],
  },
];

export default function Portfolio() {
  return (
    <div className="bg-[#070A13] min-h-screen">
      <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto">

        <AnimatedSection className="mb-16 text-center">
          <p className="text-xs font-semibold tracking-widest text-[#1F75FF] uppercase mb-4">Selected Work</p>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-[#F7F5DE] tracking-tight leading-tight mb-4">
            Infrastructure Built<br />for Real Clinics.
          </h1>
          <p className="text-[#F7F5DE]/50 text-base leading-relaxed mx-auto max-w-md">
            Every project in our portfolio represents a clinic that moved from fragmented digital presence to connected, conversion-optimised infrastructure.
          </p>
        </AnimatedSection>

        <div className="space-y-5">
          {/* FemmeDerma — featured large card */}
          {projects.filter((p) => p.id === "femmederma").map((project) => (
            <AnimatedSection key={project.id}>
              <div
                className="group bg-[#0D1322] border border-white/8 rounded-2xl overflow-hidden hover:border-white/14 transition-all duration-300"
                data-testid="card-portfolio-femmederma"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Screenshot */}
                  <div className="relative h-64 lg:h-auto overflow-hidden border-b lg:border-b-0 lg:border-r border-white/6">
                    <img
                      src={project.imgSrc!}
                      alt={project.name}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                    />
                    {/* Live badge */}
                    <div className="absolute top-4 left-4">
                      <span className="flex items-center gap-1.5 text-[10px] font-bold bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-3 py-1.5 rounded-full">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Live Site
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-8 flex flex-col justify-center">
                    <span className="text-[10px] font-semibold tracking-widest text-[#F7F5DE]/35 uppercase mb-3">{project.tag}</span>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-[#F7F5DE] mb-4 leading-tight">{project.name}</h2>
                    <p className="text-[#F7F5DE]/60 text-sm leading-relaxed mb-6">{project.description}</p>

                    {project.results.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.results.map((r) => (
                          <span key={r} className="text-[10px] font-medium text-[#1F75FF]/80 bg-[#1F75FF]/10 border border-[#1F75FF]/20 rounded-full px-3 py-1">
                            {r}
                          </span>
                        ))}
                      </div>
                    )}

                    <a
                      href={project.link!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#F7F5DE] bg-[#1F75FF] hover:bg-[#1a63d9] px-6 py-3 rounded-[14px] transition-all hover:shadow-[0_0_20px_rgba(31,117,255,0.4)] w-fit"
                      data-testid="link-portfolio-femmederma"
                    >
                      View Live Site
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}

          {/* Other projects — smaller cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.filter((p) => p.id !== "femmederma").map((project, index) => (
              <AnimatedSection key={project.id} delay={index * 0.08}>
                <div
                  className="group bg-[#0D1322] border border-white/8 rounded-2xl overflow-hidden hover:border-white/14 transition-all duration-300 flex flex-col"
                  data-testid={`card-portfolio-${project.id}`}
                >
                  {/* Abstract preview */}
                  <div className="h-44 relative overflow-hidden border-b border-white/6">
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `radial-gradient(ellipse at 50% 50%, ${project.accent}18, transparent 70%)`,
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center space-y-3">
                        <div
                          className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center"
                          style={{ background: `${project.accent}20`, border: `1px solid ${project.accent}30` }}
                        >
                          <div className="w-6 h-6 rounded-lg" style={{ background: `${project.accent}60` }} />
                        </div>
                        <div className="h-2 w-20 rounded-full mx-auto" style={{ background: `${project.accent}30` }} />
                      </div>
                    </div>
                    {/* Coming Soon overlay */}
                    <div className="absolute inset-0 bg-[#070A13]/55 flex items-center justify-center backdrop-blur-[1px]">
                      <span className="text-xs font-bold tracking-widest text-[#F7F5DE]/50 uppercase bg-black/40 px-4 py-2 rounded-full border border-white/10">
                        Coming Soon
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-[10px] font-semibold tracking-widest text-[#F7F5DE]/35 uppercase mb-2">{project.tag}</span>
                    <h3 className="font-display text-xl font-bold text-[#F7F5DE] mb-2">{project.name}</h3>
                    <p className="text-sm text-[#F7F5DE]/55 leading-relaxed flex-1">{project.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        <AnimatedSection className="mt-16 text-center" delay={0.2}>
          <p className="text-[#F7F5DE]/35 text-sm">More projects shipping Q3 2025.</p>
          <p className="text-[#F7F5DE]/20 text-xs mt-1">Want yours to be next? <a href="/contact" className="text-[#1F75FF] hover:underline">Book a free audit →</a></p>
        </AnimatedSection>
      </div>
    </div>
  );
}
