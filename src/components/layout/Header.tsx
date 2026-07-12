"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/LogoMark";
import { callHref, siteConfig } from "@/lib/site-config";

const navLinks = [
  { label: "The Villa", href: "#about" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Nearby", href: "#nearby" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "glass-panel-light shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="container-luxe flex h-[76px] items-center justify-between">
        <Link href="#top" className="flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0">
          <LogoMark size={40} className="shrink-0 sm:w-11 sm:h-11 drop-shadow-sm" />
          <span className="flex flex-col leading-none min-w-0">
            <span
              className={`font-display text-base sm:text-xl md:text-2xl font-semibold tracking-tight transition-colors truncate ${
                scrolled || open ? "text-pine-900" : "text-white"
              }`}
            >
              Vedu&rsquo;s Hill Aura
            </span>
            <span
              className={`text-[9px] sm:text-[10px] tracking-[0.3em] uppercase mt-0.5 transition-colors ${
                scrolled || open ? "text-gold-600" : "text-gold-300"
              }`}
            >
              Kodaikanal
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-gold-500 ${
                scrolled ? "text-ink-800" : "text-white/90"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={callHref}
            className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
              scrolled ? "text-pine-900" : "text-white"
            }`}
          >
            <Phone size={16} strokeWidth={2} />
            {siteConfig.contact.phoneDisplay}
          </a>
          <Button href="#booking" variant="gold" className="!py-3">
            Check Availability
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
            scrolled || open ? "border-pine-900/20 text-pine-900" : "border-white/40 text-white"
          }`}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden glass-panel-light border-t border-stone-200 max-h-[calc(100svh-76px)] overflow-y-auto">
          <nav className="container-luxe flex flex-col gap-1 py-4" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-ink-800 border-b border-stone-200/70 last:border-none"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-3 pt-4">
              <a
                href={callHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-pine-900/20 py-3 text-sm font-semibold text-pine-900"
              >
                <Phone size={16} /> Call Now
              </a>
              <Button href="#booking" variant="gold" className="flex-1" onClick={() => setOpen(false)}>
                Book Now
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
