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
  ];

  const blogLinks = [
    { href: "/blog/ai-automation-agencies-transforming-clinics", label: "AI Automation for Clinics" },
    { href: "/blog/blueweb-agency-premium-digital-infrastructure", label: "About BlueWeb Agency" },
    { href: "/blog/local-seo-medical-clinics-2025-guide", label: "Local SEO Guide 2025" },
    { href: "/blog/hidden-appointment-leaks-clinic-revenue", label: "Appointment Revenue Leaks" },
  ];

  return (
    <footer className="border-t border-white/8 bg-[#070A13]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">

          {/* Brand */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/">
              <img src="/blueweb-logo.png" alt="BlueWeb Agency" className="h-7 w-auto" data-testid="img-logo-footer" />
            </Link>
            <p className="text-sm text-[#F7F5DE]/50 leading-relaxed max-w-xs">
              Premium Appointment Growth Infrastructure for Modern Clinics. AI automation agency built for clinic growth.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com/iamsadmaan"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-[#F7F5DE]/50 hover:text-[#F7F5DE] hover:border-[#1F75FF]/50 hover:bg-[#1F75FF]/10 transition-all"
                data-testid="link-footer-instagram"
              >
                <SiInstagram size={15} />
              </a>
              <a
                href="https://wa.me/8801813355909"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-[#F7F5DE]/50 hover:text-[#F7F5DE] hover:border-[#1F75FF]/50 hover:bg-[#1F75FF]/10 transition-all"
                data-testid="link-footer-whatsapp"
              >
                <SiWhatsapp size={15} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-widest text-[#F7F5DE]/30 uppercase">Navigation</p>
            <nav className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#F7F5DE]/55 hover:text-[#F7F5DE] transition-colors w-fit"
                  data-testid={`link-footer-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Blog */}
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-widest text-[#F7F5DE]/30 uppercase">Popular Articles</p>
            <nav className="flex flex-col gap-2.5">
              {blogLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#F7F5DE]/55 hover:text-[#F7F5DE] transition-colors leading-snug"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact & CTA */}
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-widest text-[#F7F5DE]/30 uppercase">Get in Touch</p>
            <div className="space-y-3">
              <a
                href="https://instagram.com/iamsadmaan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#F7F5DE]/55 hover:text-[#F7F5DE] transition-colors group"
              >
                <SiInstagram size={14} className="text-[#F7F5DE]/30 group-hover:text-[#1F75FF] transition-colors" />
                @iamsadmaan
              </a>
              <a
                href="https://wa.me/8801813355909"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#F7F5DE]/55 hover:text-[#F7F5DE] transition-colors group"
              >
                <SiWhatsapp size={14} className="text-[#F7F5DE]/30 group-hover:text-[#1F75FF] transition-colors" />
                +880 181 335 5909
              </a>
            </div>

            <div className="pt-2 space-y-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 bg-[#1F75FF] hover:bg-[#1a63d9] text-[#F7F5DE] text-sm font-semibold px-4 py-2.5 rounded-[14px] transition-all hover:shadow-[0_0_20px_rgba(31,117,255,0.4)] w-full justify-center"
              >
                Book a Free Audit →
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center justify-center gap-1.5 text-[#F7F5DE]/20 hover:text-[#F7F5DE]/40 text-xs py-1.5 transition-colors w-full"
              >
                Admin →
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#F7F5DE]/25">
            © 2025 BlueWeb Agency. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-[#F7F5DE]/25">
            <span>Premium Appointment Growth Infrastructure</span>
            <Link href="/sitemap.xml" className="hover:text-[#F7F5DE]/40 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
