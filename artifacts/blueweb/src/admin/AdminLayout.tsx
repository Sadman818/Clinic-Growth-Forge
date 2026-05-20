import { Link, useLocation } from "wouter";
import { useState } from "react";
import {
  LayoutDashboard,
  Inbox,
  Tag,
  Grid3X3,
  Link2,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
  BookOpen,
} from "lucide-react";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/leads", label: "Lead Inbox", icon: Inbox },
  { href: "/admin/blog", label: "Blog", icon: BookOpen },
  { href: "/admin/pricing", label: "Pricing", icon: Tag },
  { href: "/admin/portfolio", label: "Portfolio", icon: Grid3X3 },
  { href: "/admin/agency-os", label: "Agency OS", icon: Link2 },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#040608] text-[#F7F5DE] overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-56 bg-[#070A13] border-r border-white/6 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="h-14 flex items-center px-5 border-b border-white/6">
          <img src="/blueweb-logo.png" alt="BlueWeb" className="h-6 w-auto" />
          <span className="ml-2 text-[10px] font-bold tracking-widest text-white/25 uppercase">Admin</span>
        </div>

        {/* Nav */}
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

        {/* Back to site */}
        <div className="px-3 py-4 border-t border-white/6">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[#F7F5DE]/35 hover:text-[#F7F5DE]/60 transition-colors"
          >
            <ExternalLink size={15} />
            Back to Site
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="h-14 bg-[#070A13] border-b border-white/6 flex items-center px-5 gap-4 shrink-0">
          <button
            className="lg:hidden text-[#F7F5DE]/50 hover:text-[#F7F5DE] transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="flex-1" />
          <a
            href="https://wa.me/8801813355909"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#F7F5DE]/30 hover:text-[#F7F5DE]/60 transition-colors"
          >
            Support
          </a>
          <div className="w-7 h-7 rounded-full bg-[#1F75FF]/20 border border-[#1F75FF]/30 flex items-center justify-center">
            <span className="text-[10px] font-bold text-[#1F75FF]">A</span>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
