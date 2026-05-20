import { useState } from "react";
import { Plus, Save, Trash2, Check, ExternalLink, Eye, EyeOff } from "lucide-react";

interface Project {
  id: string;
  name: string;
  tag: string;
  description: string;
  link: string;
  status: "live" | "soon" | "hidden";
  accent: string;
}

const defaultProjects: Project[] = [
  {
    id: "femmederma",
    name: "FemmeDerma Aesthetics & Laser Centre",
    tag: "Skin Clinic · Full System Build",
    description: "Premium aesthetics clinic website with trust architecture, mobile-first booking flow, and WhatsApp integration. Patient acquisition improved from week one of launch.",
    link: "https://thefemmederma.lovable.app/",
    status: "live",
    accent: "#e879f9",
  },
  {
    id: "medspa",
    name: "MedSpa Studio",
    tag: "Med Spa · In Progress",
    description: "Appointment-focused redesign for a premium aesthetic med spa. Reducing booking friction and communicating trust through premium design.",
    link: "",
    status: "soon",
    accent: "#38bdf8",
  },
  {
    id: "smilepro",
    name: "SmilePro Dental",
    tag: "Dental Clinic · Planned",
    description: "Full booking system and trust redesign for a modern dental practice. WhatsApp flow and patient-first conversion architecture.",
    link: "",
    status: "soon",
    accent: "#34d399",
  },
];

function getStored(): Project[] {
  try {
    const s = localStorage.getItem("bw_portfolio");
    return s ? JSON.parse(s) : defaultProjects;
  } catch { return defaultProjects; }
}

const statusColors: Record<string, string> = {
  live: "text-emerald-400 bg-emerald-400/10 border-emerald-400/25",
  soon: "text-amber-400 bg-amber-400/10 border-amber-400/25",
  hidden: "text-[#F7F5DE]/30 bg-white/4 border-white/10",
};

export default function AdminPortfolio() {
  const [projects, setProjects] = useState<Project[]>(getStored);
  const [saved, setSaved] = useState(false);

  function update(id: string, changes: Partial<Project>) {
    setProjects((prev) => prev.map((p) => p.id === id ? { ...p, ...changes } : p));
  }

  function remove(id: string) {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }

  function addProject() {
    const newProj: Project = {
      id: `project-${Date.now()}`,
      name: "New Project",
      tag: "Clinic · Build Type",
      description: "Project description here.",
      link: "",
      status: "soon",
      accent: "#1F75FF",
    };
    setProjects((prev) => [...prev, newProj]);
  }

  function save() {
    localStorage.setItem("bw_portfolio", JSON.stringify(projects));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#F7F5DE]">Portfolio Manager</h1>
          <p className="text-sm text-[#F7F5DE]/40">Manage project case studies and visibility</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={addProject}
            className="flex items-center gap-2 px-4 py-2.5 rounded-[14px] text-sm font-semibold border border-white/12 text-[#F7F5DE]/70 hover:border-white/20 hover:text-[#F7F5DE] transition-all"
          >
            <Plus size={14} /> Add Project
          </button>
          <button
            onClick={save}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-[14px] text-sm font-semibold transition-all ${
              saved
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                : "bg-[#1F75FF] text-[#F7F5DE] hover:bg-[#1a63d9]"
            }`}
          >
            {saved ? <><Check size={14} /> Saved</> : <><Save size={14} /> Save</>}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="bg-[#0D1322] border border-white/8 rounded-2xl p-6">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-5">
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] text-[#F7F5DE]/30 uppercase tracking-wider">Project Name</label>
                    <input
                      value={project.name}
                      onChange={(e) => update(project.id, { name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#F7F5DE] focus:outline-none focus:border-[#1F75FF]/40 mt-1 font-semibold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-[#F7F5DE]/30 uppercase tracking-wider">Tag / Type</label>
                    <input
                      value={project.tag}
                      onChange={(e) => update(project.id, { tag: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#F7F5DE] focus:outline-none focus:border-[#1F75FF]/40 mt-1"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] text-[#F7F5DE]/30 uppercase tracking-wider">Description</label>
                  <textarea
                    value={project.description}
                    onChange={(e) => update(project.id, { description: e.target.value })}
                    rows={2}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#F7F5DE] focus:outline-none focus:border-[#1F75FF]/40 mt-1 resize-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] text-[#F7F5DE]/30 uppercase tracking-wider">Live URL (leave blank if coming soon)</label>
                    <input
                      value={project.link}
                      onChange={(e) => update(project.id, { link: e.target.value })}
                      placeholder="https://..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#F7F5DE] focus:outline-none focus:border-[#1F75FF]/40 mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-[#F7F5DE]/30 uppercase tracking-wider">Accent Color</label>
                    <div className="flex items-center gap-2 mt-1">
                      <input
                        type="color"
                        value={project.accent}
                        onChange={(e) => update(project.id, { accent: e.target.value })}
                        className="w-10 h-10 rounded-lg border border-white/10 bg-transparent cursor-pointer"
                      />
                      <input
                        value={project.accent}
                        onChange={(e) => update(project.id, { accent: e.target.value })}
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-[#F7F5DE] focus:outline-none focus:border-[#1F75FF]/40 font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right controls */}
              <div className="flex flex-row lg:flex-col items-center lg:items-end gap-3 shrink-0">
                <select
                  value={project.status}
                  onChange={(e) => update(project.id, { status: e.target.value as "live" | "soon" | "hidden" })}
                  className={`text-xs font-bold px-3 py-1.5 rounded-full border appearance-none cursor-pointer bg-transparent ${statusColors[project.status]}`}
                >
                  <option value="live">● Live</option>
                  <option value="soon">● Coming Soon</option>
                  <option value="hidden">● Hidden</option>
                </select>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F7F5DE]/30 hover:text-[#F7F5DE]/60 transition-colors"
                  >
                    <ExternalLink size={15} />
                  </a>
                )}
                <button
                  onClick={() => remove(project.id)}
                  className="text-[#F7F5DE]/15 hover:text-red-400/60 transition-colors"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
