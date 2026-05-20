import { useState } from "react";
import { Copy, Check, Send, RefreshCw, Zap, Code, BookOpen, Link2, Globe } from "lucide-react";

const API_KEY = "bw_live_" + "sk_4f7e2a1b9c3d8e6f0a5b2c4d7e9f1a3b";
const BASE_URL = typeof window !== "undefined"
  ? `${window.location.origin}/api`
  : "https://yourdomain.replit.app/api";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  function copy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }
  return (
    <button onClick={copy} className="text-[#F7F5DE]/30 hover:text-[#F7F5DE]/70 transition-colors">
      {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
    </button>
  );
}

function CodeBlock({ code, lang = "bash" }: { code: string; lang?: string }) {
  return (
    <div className="relative bg-[#040608] border border-white/8 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/6">
        <span className="text-[10px] text-[#F7F5DE]/25 font-mono uppercase">{lang}</span>
        <CopyButton text={code} />
      </div>
      <pre className="px-4 py-4 text-xs text-[#F7F5DE]/70 overflow-x-auto leading-relaxed font-mono whitespace-pre">{code}</pre>
    </div>
  );
}

const EVENTS = [
  { id: "lead.created", label: "lead.created", desc: "New lead captured from any form" },
  { id: "contact.submitted", label: "contact.submitted", desc: "Contact form submitted" },
  { id: "lead.read", label: "lead.read", desc: "Lead marked as read in admin" },
];

export default function AdminAgencyOS() {
  const [webhookUrl, setWebhookUrl] = useState(localStorage.getItem("bw_webhook_url") ?? "");
  const [selectedEvents, setSelectedEvents] = useState<string[]>(["lead.created", "contact.submitted"]);
  const [saved, setSaved] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<null | "ok" | "err">(null);
  const [activeTab, setActiveTab] = useState<"connect" | "docs">("connect");

  function saveWebhook() {
    localStorage.setItem("bw_webhook_url", webhookUrl);
    localStorage.setItem("bw_webhook_events", JSON.stringify(selectedEvents));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function toggleEvent(id: string) {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  }

  async function testWebhook() {
    if (!webhookUrl) return;
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch("/api/webhooks/test", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": API_KEY },
        body: JSON.stringify({ url: webhookUrl }),
      });
      setTestResult(res.ok ? "ok" : "err");
    } catch {
      setTestResult("err");
    } finally {
      setTesting(false);
    }
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-display font-bold text-[#F7F5DE]">Agency OS Integration</h1>
        <p className="text-sm text-[#F7F5DE]/40">Connect your Agency OS via API & Webhooks</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-white/8 pb-0">
        {[
          { id: "connect", label: "Connection", icon: Link2 },
          { id: "docs", label: "API Docs", icon: BookOpen },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "connect" | "docs")}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all border-b-2 -mb-px ${
                activeTab === tab.id
                  ? "border-[#1F75FF] text-[#F7F5DE]"
                  : "border-transparent text-[#F7F5DE]/40 hover:text-[#F7F5DE]/70"
              }`}
            >
              <Icon size={14} /> {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "connect" ? (
        <div className="space-y-5">
          {/* API Key */}
          <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Zap size={16} className="text-[#1F75FF]" />
              <h2 className="text-sm font-semibold text-[#F7F5DE]">API Key</h2>
            </div>
            <p className="text-xs text-[#F7F5DE]/45 mb-4">Use this key in the Authorization header for all API requests.</p>
            <div className="flex items-center gap-3 bg-[#040608] border border-white/10 rounded-xl px-4 py-3">
              <code className="flex-1 text-xs font-mono text-[#1F75FF]/80 truncate">{API_KEY}</code>
              <CopyButton text={API_KEY} />
            </div>
            <p className="text-[10px] text-[#F7F5DE]/25 mt-3">Header: <code className="font-mono text-[#F7F5DE]/40">x-api-key: {"{API_KEY}"}</code></p>
          </div>

          {/* Base URL */}
          <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Globe size={16} className="text-[#1F75FF]" />
              <h2 className="text-sm font-semibold text-[#F7F5DE]">Base URL</h2>
            </div>
            <div className="flex items-center gap-3 bg-[#040608] border border-white/10 rounded-xl px-4 py-3">
              <code className="flex-1 text-xs font-mono text-[#F7F5DE]/70 truncate">{BASE_URL}</code>
              <CopyButton text={BASE_URL} />
            </div>
          </div>

          {/* Webhook Config */}
          <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Zap size={16} className="text-[#1F75FF]" />
              <h2 className="text-sm font-semibold text-[#F7F5DE]">Webhook Configuration</h2>
            </div>
            <p className="text-xs text-[#F7F5DE]/45 mb-5 leading-relaxed">
              BlueWeb will POST a JSON payload to your webhook URL whenever a subscribed event occurs in your Agency OS.
            </p>

            <div className="space-y-4">
              <div>
                <label className="text-[10px] text-[#F7F5DE]/30 uppercase tracking-wider">Webhook Endpoint URL</label>
                <input
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  placeholder="https://your-agency-os.com/webhooks/blueweb"
                  className="w-full bg-white/4 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/20 focus:outline-none focus:border-[#1F75FF]/40 mt-1.5 font-mono"
                />
              </div>

              <div>
                <label className="text-[10px] text-[#F7F5DE]/30 uppercase tracking-wider mb-3 block">Subscribe to Events</label>
                <div className="space-y-2">
                  {EVENTS.map((evt) => (
                    <label key={evt.id} className="flex items-center gap-3 cursor-pointer group">
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                          selectedEvents.includes(evt.id)
                            ? "bg-[#1F75FF] border-[#1F75FF]"
                            : "border-white/20 group-hover:border-white/40"
                        }`}
                        onClick={() => toggleEvent(evt.id)}
                      >
                        {selectedEvents.includes(evt.id) && <Check size={10} className="text-[#F7F5DE]" />}
                      </div>
                      <div>
                        <code className="text-xs font-mono text-[#1F75FF]/80">{evt.label}</code>
                        <p className="text-[10px] text-[#F7F5DE]/35">{evt.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={saveWebhook}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-[14px] text-sm font-semibold transition-all ${
                    saved
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      : "bg-[#1F75FF] text-[#F7F5DE] hover:bg-[#1a63d9]"
                  }`}
                >
                  {saved ? <><Check size={14} /> Saved</> : "Save Webhook"}
                </button>
                <button
                  onClick={testWebhook}
                  disabled={!webhookUrl || testing}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-[14px] text-sm border border-white/12 text-[#F7F5DE]/60 hover:border-white/22 disabled:opacity-40 transition-all"
                >
                  <Send size={13} className={testing ? "animate-pulse" : ""} />
                  {testing ? "Sending..." : "Test Webhook"}
                </button>
                {testResult === "ok" && <span className="text-xs text-emerald-400">✓ Webhook received</span>}
                {testResult === "err" && <span className="text-xs text-red-400">✗ Delivery failed</span>}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* API Documentation */
        <div className="space-y-6" id="docs">
          <div className="bg-[#0D1322] border border-white/8 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <Code size={16} className="text-[#1F75FF]" />
              <h2 className="text-sm font-semibold text-[#F7F5DE]">API Reference</h2>
            </div>

            <div className="space-y-8">
              {/* Authentication */}
              <div>
                <h3 className="text-xs font-bold tracking-widest text-[#1F75FF] uppercase mb-3">Authentication</h3>
                <p className="text-xs text-[#F7F5DE]/55 mb-3 leading-relaxed">Include your API key in every request header.</p>
                <CodeBlock lang="bash" code={`curl ${BASE_URL}/leads \\
  -H "x-api-key: ${API_KEY}"`} />
              </div>

              {/* GET /leads */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/25 px-2 py-1 rounded-md font-mono">GET</span>
                  <code className="text-sm font-mono text-[#F7F5DE]/70">/api/leads</code>
                  <span className="text-xs text-[#F7F5DE]/30">— List all leads</span>
                </div>
                <CodeBlock lang="javascript" code={`const res = await fetch("${BASE_URL}/leads", {
  headers: { "x-api-key": "${API_KEY}" }
});
const { leads } = await res.json();
// leads: [{ id, email, source, createdAt, read }]`} />
              </div>

              {/* POST /leads */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/25 px-2 py-1 rounded-md font-mono">POST</span>
                  <code className="text-sm font-mono text-[#F7F5DE]/70">/api/leads</code>
                  <span className="text-xs text-[#F7F5DE]/30">— Create a lead</span>
                </div>
                <CodeBlock lang="javascript" code={`const res = await fetch("${BASE_URL}/leads", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": "${API_KEY}"
  },
  body: JSON.stringify({
    email: "clinic@example.com",
    source: "Homepage Checklist"
  })
});
const lead = await res.json();`} />
              </div>

              {/* POST /leads/:id/read */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/25 px-2 py-1 rounded-md font-mono">POST</span>
                  <code className="text-sm font-mono text-[#F7F5DE]/70">/api/leads/:id/read</code>
                  <span className="text-xs text-[#F7F5DE]/30">— Mark lead as read</span>
                </div>
                <CodeBlock lang="bash" code={`curl -X POST ${BASE_URL}/leads/1/read \\
  -H "x-api-key: ${API_KEY}"`} />
              </div>

              {/* GET /stats */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/25 px-2 py-1 rounded-md font-mono">GET</span>
                  <code className="text-sm font-mono text-[#F7F5DE]/70">/api/stats</code>
                  <span className="text-xs text-[#F7F5DE]/30">— Agency dashboard stats</span>
                </div>
                <CodeBlock lang="javascript" code={`const res = await fetch("${BASE_URL}/stats", {
  headers: { "x-api-key": "${API_KEY}" }
});
const { totalLeads, unreadLeads, activeProjects } = await res.json();`} />
              </div>

              {/* POST /webhooks/test */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/25 px-2 py-1 rounded-md font-mono">POST</span>
                  <code className="text-sm font-mono text-[#F7F5DE]/70">/api/webhooks/test</code>
                  <span className="text-xs text-[#F7F5DE]/30">— Test webhook delivery</span>
                </div>
                <CodeBlock lang="javascript" code={`fetch("${BASE_URL}/webhooks/test", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": "${API_KEY}"
  },
  body: JSON.stringify({ url: "https://your-os.com/hook" })
});`} />
              </div>

              {/* Webhook Payload */}
              <div>
                <h3 className="text-xs font-bold tracking-widest text-[#1F75FF] uppercase mb-3">Webhook Payload</h3>
                <p className="text-xs text-[#F7F5DE]/55 mb-3 leading-relaxed">All webhook events are POSTed to your configured URL with this structure:</p>
                <CodeBlock lang="json" code={`{
  "event": "lead.created",
  "timestamp": "2025-01-15T10:30:00Z",
  "data": {
    "id": 42,
    "email": "clinic@example.com",
    "source": "Homepage Checklist",
    "createdAt": "2025-01-15T10:30:00Z"
  }
}`} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
