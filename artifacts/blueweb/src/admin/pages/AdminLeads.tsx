import { useEffect, useState } from "react";
import { Inbox, Mail, Download, RefreshCw, CheckCircle } from "lucide-react";

interface Lead {
  id: number;
  email: string;
  source: string;
  createdAt: string;
  read: boolean;
}

export default function AdminLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  function fetchLeads() {
    setLoading(true);
    setError(false);
    fetch("/api/leads")
      .then((r) => r.json())
      .then((data) => { setLeads(data.leads ?? []); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  }

  useEffect(() => { fetchLeads(); }, []);

  function markRead(id: number) {
    setLeads((prev) => prev.map((l) => l.id === id ? { ...l, read: true } : l));
    fetch(`/api/leads/${id}/read`, { method: "POST" }).catch(() => {});
  }

  function exportCSV() {
    const rows = [
      ["ID", "Email", "Source", "Date", "Read"],
      ...leads.map((l) => [l.id, l.email, l.source, l.createdAt, l.read ? "Yes" : "No"]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "blueweb-leads.csv";
    a.click();
  }

  function formatDate(iso: string) {
    try {
      return new Date(iso).toLocaleDateString("en-GB", {
        day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
      });
    } catch { return iso; }
  }

  const unread = leads.filter((l) => !l.read).length;

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#F7F5DE]">Lead Inbox</h1>
          <p className="text-sm text-[#F7F5DE]/40">
            {leads.length} total · {unread} unread
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchLeads}
            className="flex items-center gap-2 px-4 py-2.5 rounded-[14px] text-sm text-[#F7F5DE]/60 border border-white/10 hover:border-white/20 transition-all"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} /> Refresh
          </button>
          {leads.length > 0 && (
            <button
              onClick={exportCSV}
              className="flex items-center gap-2 px-4 py-2.5 rounded-[14px] text-sm text-[#F7F5DE] bg-[#1F75FF] hover:bg-[#1a63d9] transition-all"
            >
              <Download size={13} /> Export CSV
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-[#0D1322] border border-white/6 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-10 text-center">
          <p className="text-sm text-[#F7F5DE]/50">Could not connect to the API server.</p>
          <button onClick={fetchLeads} className="mt-3 text-xs text-[#1F75FF] hover:underline">Retry</button>
        </div>
      ) : leads.length === 0 ? (
        <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-16 text-center">
          <Inbox size={32} className="text-[#F7F5DE]/15 mx-auto mb-3" />
          <p className="text-sm font-semibold text-[#F7F5DE]/50 mb-1">No leads yet</p>
          <p className="text-xs text-[#F7F5DE]/25 max-w-xs mx-auto leading-relaxed">
            Leads captured from the homepage checklist form and contact form will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="bg-[#0D1322] border border-white/8 rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/6">
                <th className="text-left px-5 py-3.5 text-[10px] font-bold tracking-widest text-[#F7F5DE]/30 uppercase">Email</th>
                <th className="text-left px-5 py-3.5 text-[10px] font-bold tracking-widest text-[#F7F5DE]/30 uppercase hidden sm:table-cell">Source</th>
                <th className="text-left px-5 py-3.5 text-[10px] font-bold tracking-widest text-[#F7F5DE]/30 uppercase hidden md:table-cell">Date</th>
                <th className="text-right px-5 py-3.5 text-[10px] font-bold tracking-widest text-[#F7F5DE]/30 uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead, i) => (
                <tr
                  key={lead.id}
                  className={`border-b border-white/4 last:border-0 ${!lead.read ? "bg-[#1F75FF]/4" : ""}`}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#1F75FF]/15 border border-[#1F75FF]/25 flex items-center justify-center shrink-0">
                        <Mail size={13} className="text-[#1F75FF]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#F7F5DE]">{lead.email}</p>
                        <p className="text-[10px] text-[#F7F5DE]/30 sm:hidden">{lead.source}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden sm:table-cell">
                    <span className="text-xs text-[#F7F5DE]/50 bg-white/5 border border-white/8 rounded-full px-2.5 py-1">{lead.source}</span>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <p className="text-xs text-[#F7F5DE]/40">{formatDate(lead.createdAt)}</p>
                  </td>
                  <td className="px-5 py-4 text-right">
                    {lead.read ? (
                      <span className="text-[10px] text-[#F7F5DE]/25 flex items-center gap-1 justify-end">
                        <CheckCircle size={11} /> Read
                      </span>
                    ) : (
                      <button
                        onClick={() => markRead(lead.id)}
                        className="text-[10px] text-[#1F75FF] hover:underline"
                      >
                        Mark read
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
