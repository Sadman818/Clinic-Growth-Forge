import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const mainLinks = [
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const moreLinks = [
  { href: "/about", label: "About BlueWeb" },
  { href: "/faq", label: "FAQ" },
  { href: "/roi-calculator", label: "ROI Calculator" },
  { href: "/package-recommender", label: "Package Recommender™" },
  { href: "/diagnostic", label: "Diagnostic Quiz™" },
  { href: "/industries", label: "Industries We Serve" },
  { href: "/case-study/femmederma", label: "FemmeDerma Case Study" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setMoreOpen(false);
  }, [location]);

  const isActive = (href: string) =>
    location === href || location.startsWith(href + "/");

  const anyMoreActive = moreLinks.some((l) => isActive(l.href));

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#070A13]/92 backdrop-blur-md border-b border-white/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between">

        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img src="/blueweb-logo.png" alt="BlueWeb" className="h-7 w-auto" data-testid="img-logo-navbar" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-5">
          <div className="flex items-center gap-5 text-sm font-medium">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-[#F7F5DE] ${
                  isActive(link.href) ? "text-[#F7F5DE]" : "text-[#F7F5DE]/50"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="relative" ref={moreRef}>
              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className={`flex items-center gap-1 transition-colors hover:text-[#F7F5DE] ${
                  anyMoreActive ? "text-[#F7F5DE]" : "text-[#F7F5DE]/50"
                }`}
              >
                More
                <ChevronDown size={13} className={`transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`} />
              </button>
              {moreOpen && (
                <div className="absolute top-full right-0 mt-3 w-56 bg-[#0D1322] border border-white/10 rounded-xl overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.5)] py-1.5">
                  {/* Industries group */}
                  <div className="px-4 pt-1.5 pb-0.5">
                    <p className="text-[9px] font-bold tracking-widest text-[#F7F5DE]/20 uppercase mb-1">Industries</p>
                  </div>
                  {moreLinks.filter(l => l.href.startsWith("/industries")).map((link) => (
                    <Link key={link.href} href={link.href}
                      className={`flex items-center px-4 py-2 text-sm transition-colors hover:bg-white/5 hover:text-[#F7F5DE] ${isActive(link.href) ? "text-[#F7F5DE] bg-white/4" : "text-[#F7F5DE]/55"}`}>
                      {link.label}
                    </Link>
                  ))}
                  <div className="mx-4 my-1.5 border-t border-white/6" />
                  {/* Tools group */}
                  <div className="px-4 pt-0.5 pb-0.5">
                    <p className="text-[9px] font-bold tracking-widest text-[#F7F5DE]/20 uppercase mb-1">Tools & Resources</p>
                  </div>
                  {moreLinks.filter(l => !l.href.startsWith("/industries")).map((link) => (
                    <Link key={link.href} href={link.href}
                      className={`flex items-center px-4 py-2 text-sm transition-colors hover:bg-white/5 hover:text-[#F7F5DE] ${isActive(link.href) ? "text-[#F7F5DE] bg-white/4" : "text-[#F7F5DE]/55"}`}>
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <Link
            href="/contact"
            className="bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] px-5 py-2.5 rounded-[14px] text-sm font-semibold transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(31,117,255,0.5)] flex items-center gap-1.5 shrink-0 active:scale-100"
          >
            Book a Strategy Call →
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden w-10 h-10 flex items-center justify-center text-[#F7F5DE] rounded-xl border border-white/10 bg-white/4 active:bg-white/8 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-[#0D1322] border-b border-white/8 absolute top-[68px] left-0 w-full shadow-[0_16px_40px_rgba(0,0,0,0.5)] max-h-[calc(100vh-68px)] overflow-y-auto">
          <div className="px-4 pt-3 pb-1 space-y-0.5">
            <p className="text-[9px] font-bold tracking-widest text-[#F7F5DE]/20 uppercase px-4 pt-2 pb-1">Navigation</p>
            {mainLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive(link.href) ? "text-[#F7F5DE] bg-white/6" : "text-[#F7F5DE]/60 hover:text-[#F7F5DE] hover:bg-white/4"
                }`}
                onClick={() => setIsOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className="px-4 pb-1">
            <p className="text-[9px] font-bold tracking-widest text-[#F7F5DE]/20 uppercase px-4 pt-3 pb-1">Industries</p>
            {moreLinks.filter(l => l.href.startsWith("/industries")).map((link) => (
              <Link key={link.href} href={link.href}
                className={`flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive(link.href) ? "text-[#F7F5DE] bg-white/6" : "text-[#F7F5DE]/50 hover:text-[#F7F5DE] hover:bg-white/4"
                }`}
                onClick={() => setIsOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className="px-4 pb-1">
            <p className="text-[9px] font-bold tracking-widest text-[#F7F5DE]/20 uppercase px-4 pt-3 pb-1">Tools & Resources</p>
            {moreLinks.filter(l => !l.href.startsWith("/industries")).map((link) => (
              <Link key={link.href} href={link.href}
                className={`flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive(link.href) ? "text-[#F7F5DE] bg-white/6" : "text-[#F7F5DE]/50 hover:text-[#F7F5DE] hover:bg-white/4"
                }`}
                onClick={() => setIsOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className="px-4 pb-5 pt-3">
            <Link href="/contact"
              className="flex items-center justify-center gap-2 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] px-5 py-4 rounded-[14px] text-sm font-semibold transition-all w-full active:scale-[0.98]"
              onClick={() => setIsOpen(false)}>
              Book a Strategy Call →
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
