import { Link } from "wouter";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

export function Footer() {
  const navLinks = [
    { href: "/services", label: "Services" },
    { href: "/process", label: "Process" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/pricing", label: "Pricing" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
    { href: "/about", label: "About" },
    { href: "/faq", label: "FAQ" },
  ];

  const industryLinks = [
    { href: "/industries/med-spa", label: "Med Spa & Aesthetics" },
    { href: "/industries/dental", label: "Dental Clinics" },
    { href: "/industries/skin-clinic", label: "Skin Clinic & Dermatology" },
    { href: "/industries", label: "All Industries →" },
  ];

  const resourceLinks = [
    { href: "/package-recommender", label: "Package Recommender™" },
    { href: "/diagnostic", label: "Diagnostic Quiz™" },
    { href: "/roi-calculator", label: "ROI Calculator" },
    { href: "/case-study/femmederma", label: "FemmeDerma Case Study" },
    { href: "/blog/ai-automation-agencies-transforming-clinics", label: "AI for Clinics" },
  ];

  return (
    <footer className="border-t border-white/8 bg-[#070A13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-5">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link href="/">
              <img src="/blueweb-logo.png" alt="BlueWeb Agency" className="h-7 w-auto" data-testid="img-logo-footer" />
            </Link>
            <p className="text-sm text-[#F7F5DE]/40 leading-relaxed max-w-[200px]">
              Premium Appointment Growth Infrastructure for Modern Clinics.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a href="https://instagram.com/iamsadmaan" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-[#F7F5DE]/40 hover:text-[#F7F5DE] hover:border-[#1F75FF]/40 hover:bg-[#1F75FF]/8 transition-all">
                <SiInstagram size={14} />
              </a>
              <a href="https://wa.me/8801813355909" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-[#F7F5DE]/40 hover:text-[#F7F5DE] hover:border-[#1F75FF]/40 hover:bg-[#1F75FF]/8 transition-all">
                <SiWhatsapp size={14} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <p className="text-[10px] font-bold tracking-widest text-[#F7F5DE]/22 uppercase">Navigation</p>
            <nav className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}
                  className="text-sm text-[#F7F5DE]/45 hover:text-[#F7F5DE] transition-colors w-fit">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Industries */}
          <div className="space-y-3">
            <p className="text-[10px] font-bold tracking-widest text-[#F7F5DE]/22 uppercase">Industries</p>
            <nav className="flex flex-col gap-1.5">
              {industryLinks.map((link) => (
                <Link key={link.href} href={link.href}
                  className="text-sm text-[#F7F5DE]/45 hover:text-[#F7F5DE] transition-colors leading-snug">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Resources */}
          <div className="space-y-3">
            <p className="text-[10px] font-bold tracking-widest text-[#F7F5DE]/22 uppercase">Resources</p>
            <nav className="flex flex-col gap-1.5">
              {resourceLinks.map((link) => (
                <Link key={link.href} href={link.href}
                  className="text-sm text-[#F7F5DE]/45 hover:text-[#F7F5DE] transition-colors leading-snug">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact & CTA */}
          <div className="space-y-3 col-span-2 sm:col-span-1">
            <p className="text-[10px] font-bold tracking-widest text-[#F7F5DE]/22 uppercase">Get in Touch</p>
            <div className="space-y-2">
              <a href="https://instagram.com/iamsadmaan" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-[#F7F5DE]/45 hover:text-[#F7F5DE] transition-colors group">
                <SiInstagram size={12} className="text-[#F7F5DE]/22 group-hover:text-[#1F75FF] transition-colors" />
                @iamsadmaan
              </a>
              <a href="https://wa.me/8801813355909" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-[#F7F5DE]/45 hover:text-[#F7F5DE] transition-colors group">
                <SiWhatsapp size={12} className="text-[#F7F5DE]/22 group-hover:text-[#1F75FF] transition-colors" />
                +880 181 335 5909
              </a>
            </div>
            <div className="pt-1 space-y-2">
              <Link href="/contact"
                className="flex items-center gap-1.5 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] text-sm font-semibold px-4 py-3 rounded-[14px] transition-all hover:shadow-[0_0_20px_rgba(31,117,255,0.4)] w-full justify-center">
                Book a Free Audit →
              </Link>
              <Link href="/roi-calculator"
                className="flex items-center gap-1.5 border border-white/8 hover:border-white/16 text-[#F7F5DE]/40 hover:text-[#F7F5DE] text-sm font-medium px-4 py-2.5 rounded-[14px] transition-all w-full justify-center">
                ROI Calculator
              </Link>
              <Link href="/admin"
                className="flex items-center justify-center gap-1.5 text-[#F7F5DE]/12 hover:text-[#F7F5DE]/30 text-xs py-1.5 transition-colors w-full">
                Admin →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#F7F5DE]/18">© 2025 BlueWeb Agency. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#F7F5DE]/18">
            <Link href="/industries" className="hover:text-[#F7F5DE]/40 transition-colors">Industries</Link>
            <Link href="/faq" className="hover:text-[#F7F5DE]/40 transition-colors">FAQ</Link>
            <Link href="/roi-calculator" className="hover:text-[#F7F5DE]/40 transition-colors">ROI Calculator</Link>
            <Link href="/case-study/femmederma" className="hover:text-[#F7F5DE]/40 transition-colors">Case Study</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
