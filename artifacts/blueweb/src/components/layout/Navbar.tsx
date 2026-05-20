import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/services", label: "Services" },
    { href: "/process", label: "Process" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#070A13]/85 backdrop-blur-md border-b border-white/8">
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <img src="/blueweb-logo.png" alt="BlueWeb" className="h-8 w-auto" data-testid="img-logo-navbar" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6 text-sm font-medium">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-[#F7F5DE] ${
                  location === link.href || location.startsWith(link.href + "/")
                    ? "text-[#F7F5DE]"
                    : "text-[#F7F5DE]/50"
                }`}
                data-testid={`link-nav-${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            className="bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] px-5 py-2.5 rounded-[14px] text-sm font-semibold transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(31,117,255,0.5)] flex items-center gap-1.5"
            data-testid="link-nav-cta"
          >
            Book a Strategy Call
            <span className="text-sm">→</span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-[#F7F5DE]"
          onClick={() => setIsOpen(!isOpen)}
          data-testid="btn-mobile-menu-toggle"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-[#0D1322] border-b border-white/8 absolute top-[72px] left-0 w-full">
          <div className="flex flex-col px-6 py-5 gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-base font-medium py-1.5 ${
                  location === link.href ? "text-[#F7F5DE]" : "text-[#F7F5DE]/60"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-[#1F75FF] text-center text-[#F7F5DE] px-5 py-3 rounded-[14px] text-sm font-semibold mt-2"
              onClick={() => setIsOpen(false)}
            >
              Book a Strategy Call →
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
