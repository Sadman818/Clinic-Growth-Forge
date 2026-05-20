import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Inbox,
  Tag,
  Grid3X3,
  Link2,
  ExternalLink,
  Menu,
  ChevronRight,
  BookOpen,
  LogOut,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";
import { useAdminAuth } from "@/hooks/useAdminAuth";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/leads", label: "Lead Inbox", icon: Inbox },
  { href: "/admin/blog", label: "Blog", icon: BookOpen },
  { href: "/admin/pricing", label: "Pricing", icon: Tag },
  { href: "/admin/portfolio", label: "Portfolio", icon: Grid3X3 },
  { href: "/admin/agency-os", label: "Agency OS", icon: Link2 },
];

function LoginScreen({ onSuccess }: { onSuccess: () => void }) {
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
    if (ok) onSuccess();
    else setError("Invalid email or password.");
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
            className="flex items-center justify-center gap-2 w-full bg-[#1F75FF] hover:bg-[#1a63d9] disabled:opacity-60 text-[#F7F5DE] font-semibold py-3.5 rounded-[14px] text-sm transition-all hover:shadow-[0_0_20px_rgba(31,117,255,0.4)] mt-1"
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

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isLoggedIn, logout } = useAdminAuth();
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    setAuthed(isLoggedIn());
  }, []);

  if (!authed) {
    return <LoginScreen onSuccess={() => setAuthed(true)} />;
  }

  function handleLogout() {
    logout();
    setAuthed(false);
  }

  return (
    <div className="flex h-screen bg-[#040608] text-[#F7F5DE] overflow-hidden">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-56 bg-[#070A13] border-r border-white/6 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-14 flex items-center px-5 border-b border-white/6">
          <img src="/blueweb-logo.png" alt="BlueWeb" className="h-6 w-auto" />
          <span className="ml-2 text-[10px] font-bold tracking-widest text-white/25 uppercase">Admin</span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (item.href !== "/admin" && location.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#1F75FF]/15 text-[#F7F5DE] border border-[#1F75FF]/20"
                    : "text-[#F7F5DE]/45 hover:text-[#F7F5DE]/80 hover:bg-white/4"
                }`}
              >
                <Icon size={16} />
                {item.label}
                {isActive && <ChevronRight size={12} className="ml-auto text-[#1F75FF]/60" />}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-4 border-t border-white/6 space-y-1">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[#F7F5DE]/35 hover:text-[#F7F5DE]/60 transition-colors"
          >
            <ExternalLink size={15} />
            Back to Site
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[#F7F5DE]/30 hover:text-red-400 hover:bg-red-500/5 transition-all"
          >
            <LogOut size={15} />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-14 bg-[#070A13] border-b border-white/6 flex items-center px-5 gap-4 shrink-0">
          <button
            className="lg:hidden text-[#F7F5DE]/50 hover:text-[#F7F5DE] transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="flex-1" />
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-xs text-[#F7F5DE]/30 hover:text-red-400 transition-colors"
          >
            <LogOut size={12} />
            Sign Out
          </button>
          <div className="w-7 h-7 rounded-full bg-[#1F75FF]/20 border border-[#1F75FF]/30 flex items-center justify-center">
            <span className="text-[10px] font-bold text-[#1F75FF]">S</span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
