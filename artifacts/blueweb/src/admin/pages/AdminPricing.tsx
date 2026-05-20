import { useState } from "react";
import { Plus, Save, Trash2, Check, GripVertical, Eye, EyeOff } from "lucide-react";

interface Feature { id: number; text: string }
interface Plan {
  id: string;
  tag: string;
  name: string;
  price: string;
  delivery: string;
  recommended: boolean;
  visible: boolean;
  features: Feature[];
}

const defaultPlans: Plan[] = [
  {
    id: "starter",
    tag: "STARTER SYSTEM™",
    name: "Starter System™",
    price: "$749",
    delivery: "3–4 Weeks",
    recommended: false,
    visible: true,
    features: [
      { id: 1, text: "Premium Website System" },
      { id: 2, text: "Mobile-First Architecture" },
      { id: 3, text: "Booking Flow Integration" },
      { id: 4, text: "WhatsApp & Email Integration" },
      { id: 5, text: "Trust Architecture" },
      { id: 6, text: "Local SEO Foundation" },
    ],
  },
  {
    id: "growth",
    tag: "GROWTH INFRASTRUCTURE™",
    name: "Growth Infrastructure™",
    price: "$1,890",
    delivery: "6–7 Weeks",
    recommended: true,
    visible: true,
    features: [
      { id: 1, text: "Everything in Starter System™" },
      { id: 2, text: "AI Inquiry Assistant" },
      { id: 3, text: "Purpose-Built CRM" },
      { id: 4, text: "Automated Workflow Sequences" },
      { id: 5, text: "Real-Time Operational Dashboard" },
      { id: 6, text: "Advanced SEO Infrastructure" },
    ],
  },
  {
    id: "custom",
    tag: "CUSTOM INFRASTRUCTURE™",
    name: "Custom Infrastructure™",
    price: "Custom",
    delivery: "Custom Timeline",
    recommended: false,
    visible: true,
    features: [
      { id: 1, text: "Full Custom Infrastructure Design" },
      { id: 2, text: "Multi-Location Support" },
      { id: 3, text: "Custom Integrations" },
      { id: 4, text: "Dedicated Infrastructure Team" },
      { id: 5, text: "Ongoing Operational Partnership" },
    ],
  },
];

function getStoredPlans(): Plan[] {
  try {
    const stored = localStorage.getItem("bw_pricing");
    return stored ? JSON.parse(stored) : defaultPlans;
  } catch { return defaultPlans; }
}

export default function AdminPricing() {
  const [plans, setPlans] = useState<Plan[]>(getStoredPlans);
  const [saved, setSaved] = useState(false);
  const [editingPlan, setEditingPlan] = useState<string | null>(null);

  function updatePlan(id: string, changes: Partial<Plan>) {
    setPlans((prev) => prev.map((p) => p.id === id ? { ...p, ...changes } : p));
  }

  function addFeature(planId: string) {
    setPlans((prev) => prev.map((p) =>
      p.id === planId
        ? { ...p, features: [...p.features, { id: Date.now(), text: "New feature" }] }
        : p
    ));
  }

  function removeFeature(planId: string, featId: number) {
    setPlans((prev) => prev.map((p) =>
      p.id === planId
        ? { ...p, features: p.features.filter((f) => f.id !== featId) }
        : p
    ));
  }

  function updateFeature(planId: string, featId: number, text: string) {
    setPlans((prev) => prev.map((p) =>
      p.id === planId
        ? { ...p, features: p.features.map((f) => f.id === featId ? { ...f, text } : f) }
        : p
    ));
  }

  function save() {
    localStorage.setItem("bw_pricing", JSON.stringify(plans));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#F7F5DE]">Pricing Manager</h1>
          <p className="text-sm text-[#F7F5DE]/40">Edit plans, prices, and features</p>
        </div>
        <button
          onClick={save}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-[14px] text-sm font-semibold transition-all ${
            saved
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
              : "bg-[#1F75FF] text-[#F7F5DE] hover:bg-[#1a63d9] hover:shadow-[0_0_20px_rgba(31,117,255,0.4)]"
          }`}
        >
          {saved ? <><Check size={14} /> Saved</> : <><Save size={14} /> Save Changes</>}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`bg-[#0D1322] border rounded-2xl p-5 transition-all ${
              editingPlan === plan.id ? "border-[#1F75FF]/40" : "border-white/8"
            }`}
          >
            {/* Plan header */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setEditingPlan(editingPlan === plan.id ? null : plan.id)}
                className={`text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border transition-all ${
                  plan.recommended
                    ? "text-[#1F75FF] border-[#1F75FF]/30 bg-[#1F75FF]/8"
                    : "text-[#F7F5DE]/40 border-white/10"
                }`}
              >
                {plan.tag}
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updatePlan(plan.id, { visible: !plan.visible })}
                  className="text-[#F7F5DE]/30 hover:text-[#F7F5DE]/60 transition-colors"
                  title={plan.visible ? "Hide plan" : "Show plan"}
                >
                  {plan.visible ? <Eye size={15} /> : <EyeOff size={15} />}
                </button>
                <button
                  onClick={() => updatePlan(plan.id, { recommended: !plan.recommended })}
                  className={`text-[10px] px-2 py-1 rounded-full border transition-all ${
                    plan.recommended
                      ? "bg-[#1F75FF]/15 border-[#1F75FF]/30 text-[#1F75FF]"
                      : "border-white/10 text-[#F7F5DE]/30 hover:border-white/20"
                  }`}
                >
                  {plan.recommended ? "Popular" : "Set Popular"}
                </button>
              </div>
            </div>

            {/* Editable fields */}
            <div className="space-y-3 mb-5">
              <div>
                <label className="text-[10px] text-[#F7F5DE]/30 uppercase tracking-wider">Plan Name</label>
                <input
                  value={plan.name}
                  onChange={(e) => updatePlan(plan.id, { name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-[#F7F5DE] focus:outline-none focus:border-[#1F75FF]/40 mt-1"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-[#F7F5DE]/30 uppercase tracking-wider">Price</label>
                  <input
                    value={plan.price}
                    onChange={(e) => updatePlan(plan.id, { price: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-[#F7F5DE] focus:outline-none focus:border-[#1F75FF]/40 mt-1 font-bold"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#F7F5DE]/30 uppercase tracking-wider">Delivery</label>
                  <input
                    value={plan.delivery}
                    onChange={(e) => updatePlan(plan.id, { delivery: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-[#F7F5DE] focus:outline-none focus:border-[#1F75FF]/40 mt-1"
                  />
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-2">
              <p className="text-[10px] text-[#F7F5DE]/30 uppercase tracking-wider">Features</p>
              {plan.features.map((feat) => (
                <div key={feat.id} className="flex items-center gap-2">
                  <GripVertical size={12} className="text-[#F7F5DE]/15 shrink-0" />
                  <Check size={11} className="text-[#1F75FF] shrink-0" />
                  <input
                    value={feat.text}
                    onChange={(e) => updateFeature(plan.id, feat.id, e.target.value)}
                    className="flex-1 bg-transparent text-xs text-[#F7F5DE]/70 focus:outline-none border-b border-transparent focus:border-white/15 pb-0.5 transition-all"
                  />
                  <button
                    onClick={() => removeFeature(plan.id, feat.id)}
                    className="text-[#F7F5DE]/15 hover:text-red-400/60 transition-colors shrink-0"
                  >
                    <Trash2 size={11} />
                  </button>
                </div>
              ))}
              <button
                onClick={() => addFeature(plan.id)}
                className="flex items-center gap-2 text-xs text-[#1F75FF]/60 hover:text-[#1F75FF] transition-colors mt-2"
              >
                <Plus size={12} /> Add feature
              </button>
            </div>

            {!plan.visible && (
              <div className="mt-4 bg-orange-500/10 border border-orange-500/20 rounded-xl px-3 py-2">
                <p className="text-xs text-orange-400/80">This plan is hidden from the public site</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <p className="text-xs text-[#F7F5DE]/25">
        Changes are saved to browser storage. To reflect on the live site, re-deploy after making adjustments.
      </p>
    </div>
  );
}
