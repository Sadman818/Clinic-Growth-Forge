import { useState } from "react";
import { useLocation } from "wouter";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { Eye, EyeOff, Lock, ArrowRight } from "lucide-react";

export default function AdminLogin() {
  const [, navigate] = useLocation();
  const { login } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    const ok = login(email, password);
    setLoading(false);
    if (ok) {
      navigate("/admin");
    } else {
      setError("Invalid email or password.");
    }
  }

  return (
    <div className="min-h-screen bg-[#040608] flex items-center justify-center px-4">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 40% at 50% 30%, rgba(31,117,255,0.07) 0%, transparent 70%)" }}
      />

      <div className="w-full max-w-sm relative">
        <div className="text-center mb-8">
          <img src="/blueweb-logo.png" alt="BlueWeb" className="h-8 w-auto mx-auto mb-6" />
          <div className="w-12 h-12 rounded-2xl bg-[#1F75FF]/15 border border-[#1F75FF]/25 flex items-center justify-center mx-auto mb-5">
            <Lock size={20} className="text-[#1F75FF]" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#F7F5DE] mb-1.5">Admin Access</h1>
          <p className="text-sm text-[#F7F5DE]/35">BlueWeb internal dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-[#070A13] border border-white/8 rounded-2xl p-7 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[#F7F5DE]/40 tracking-wide">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full bg-white/4 border border-white/10 rounded-xl px-4 py-3 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/20 focus:outline-none focus:border-[#1F75FF]/50 focus:ring-1 focus:ring-[#1F75FF]/20 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[#F7F5DE]/40 tracking-wide">Password</label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-white/4 border border-white/10 rounded-xl px-4 py-3 pr-11 text-sm text-[#F7F5DE] placeholder:text-[#F7F5DE]/20 focus:outline-none focus:border-[#1F75FF]/50 focus:ring-1 focus:ring-[#1F75FF]/20 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#F7F5DE]/30 hover:text-[#F7F5DE]/60 transition-colors"
              >
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5">
              <p className="text-xs text-red-400">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full bg-[#1F75FF] hover:bg-[#1a63d9] disabled:opacity-60 text-[#F7F5DE] font-semibold py-3.5 rounded-[14px] text-sm transition-all hover:shadow-[0_0_20px_rgba(31,117,255,0.4)] mt-2"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>Sign In <ArrowRight size={14} /></>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-[#F7F5DE]/15 mt-6">BlueWeb Agency · Restricted Access</p>
      </div>
    </div>
  );
}
