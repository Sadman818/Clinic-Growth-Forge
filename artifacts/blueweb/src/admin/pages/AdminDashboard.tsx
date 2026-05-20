import { useEffect, useState } from "react";
import { Users, TrendingUp, DollarSign, Inbox, ArrowUpRight, Clock } from "lucide-react";
import { Link } from "wouter";

interface Lead {
  id: number;
  email: string;
  source: string;
  createdAt: string;
  read: boolean;
}

export default function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/leads")
      .then((r) => r.json())
      .then((data) => { setLeads(data.leads ?? []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const stats = [
    {
      label: "Total Leads",
      value: leads.length.toString(),
      sub: `${leads.filter((l) => !l.read).length} unread`,
      icon: Inbox,
      accent: "#1F75FF",
    },
    {
      label: "Active Projects",
      value: "3",
      sub: "1 live, 2 in progress",
      icon: TrendingUp,
      accent: "#34d399",
    },
    {
      label: "Avg. Conversion",
      value: "+247%",
      sub: "across all client sites",
      icon: ArrowUpRight,
      accent: "#a78bfa",
    },
    {
      label: "Est. Monthly Rev.",
      value: "$4,200",
      sub: "2 active retainers",
      icon: DollarSign,
      accent: "#fbbf24",
    },
  ];

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <h1 className="text-2xl font-display font-bold text-[#F7F5DE] mb-1">Dashboard</h1>
        <p className="text-sm text-[#F7F5DE]/40">BlueWeb Agency — Management Overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-[#0D1322] border border-white/8 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: `${stat.accent}18`, border: `1px solid ${stat.accent}30` }}
                >
                  <Icon size={16} style={{ color: stat.accent }} />
                </div>
              </div>
              <p className="text-2xl font-display font-bold text-[#F7F5DE] mb-1">{stat.value}</p>
              <p className="text-xs text-[#F7F5DE]/35 font-medium">{stat.label}</p>
              <p className="text-[10px] text-[#F7F5DE]/25 mt-0.5">{stat.sub}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-[#F7F5DE]">Recent Leads</h2>
            <Link href="/admin/leads" className="text-xs text-[#1F75FF] hover:underline">View all →</Link>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-12 bg-white/4 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : leads.length === 0 ? (
            <div className="py-10 text-center">
              <Inbox size={24} className="text-[#F7F5DE]/20 mx-auto mb-2" />
              <p className="text-sm text-[#F7F5DE]/30">No leads yet</p>
              <p className="text-xs text-[#F7F5DE]/20 mt-1">They'll appear when visitors submit the lead magnet form</p>
            </div>
          ) : (
            <div className="space-y-2">
              {leads.slice(0, 5).map((lead) => (
                <div key={lead.id} className="flex items-center gap-3 bg-white/4 rounded-xl px-4 py-3">
                  <div className="w-7 h-7 rounded-full bg-[#1F75FF]/15 border border-[#1F75FF]/25 flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold text-[#1F75FF]">{lead.email[0].toUpperCase()}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[#F7F5DE] truncate">{lead.email}</p>
                    <p className="text-[10px] text-[#F7F5DE]/30">{lead.source}</p>
                  </div>
                  {!lead.read && (
                    <div className="w-2 h-2 rounded-full bg-[#1F75FF] shrink-0" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-5">
          <h2 className="text-sm font-semibold text-[#F7F5DE] mb-5">Quick Actions</h2>
          <div className="space-y-3">
            {[
              { label: "Edit Pricing Plans", desc: "Update prices, features, toggle visibility", href: "/admin/pricing", color: "#1F75FF" },
              { label: "Manage Portfolio", desc: "Add or update project case studies", href: "/admin/portfolio", color: "#34d399" },
              { label: "Configure Webhooks", desc: "Set up Agency OS integration endpoints", href: "/admin/agency-os", color: "#a78bfa" },
              { label: "View API Docs", desc: "Reference for all BlueWeb API endpoints", href: "/admin/agency-os#docs", color: "#fbbf24" },
            ].map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="flex items-center gap-4 bg-white/4 hover:bg-white/6 rounded-xl px-4 py-3 transition-colors group"
              >
                <div className="w-1.5 h-8 rounded-full" style={{ background: action.color }} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#F7F5DE]">{action.label}</p>
                  <p className="text-[10px] text-[#F7F5DE]/35">{action.desc}</p>
                </div>
                <ArrowUpRight size={14} className="text-[#F7F5DE]/20 group-hover:text-[#F7F5DE]/50 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* System notice */}
      <div className="bg-[#1F75FF]/8 border border-[#1F75FF]/20 rounded-2xl px-5 py-4 flex items-start gap-3">
        <Clock size={15} className="text-[#1F75FF] shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-[#F7F5DE] mb-0.5">Admin Panel — No Authentication</p>
          <p className="text-xs text-[#F7F5DE]/50 leading-relaxed">
            This panel is currently open. Add authentication before going live in production. Connect your Agency OS via the Agency OS page for secure access.
          </p>
        </div>
      </div>
    </div>
  );
}
