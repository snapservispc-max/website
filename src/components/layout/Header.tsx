"use client";

import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/sluzby", label: "Služby" },
    { href: "/cenik", label: "Ceník" },
    { href: "/o-nas", label: "O nás" },
    { href: "/kontakt", label: "Kontakt" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
          <span className="font-heading font-bold text-xl text-foreground">SNAP</span>
          <span className="hidden sm:inline-block text-sm text-foreground/70 border-l pl-2 border-foreground/20">
            Servis telefonů a PC
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-primary">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+420000000000"
            className="flex items-center gap-2 bg-primary text-white hover:bg-primary/90 min-h-[44px] px-4 py-2 rounded-md font-semibold text-sm transition-colors shadow-sm"
            aria-label="Zavolat nyní"
          >
            <Phone size={18} />
            <span className="hidden sm:inline-block">+420 XXX XXX XXX</span>
          </a>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md border border-slate-200 text-foreground"
            aria-label={mobileOpen ? "Zavřít menu" : "Otevřít menu"}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile nav dropdown */}
      {mobileOpen && (
        <nav className="md:hidden border-t bg-background px-4 py-4 space-y-1 animate-in slide-in-from-top-2 duration-200">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-lg text-foreground font-medium hover:bg-primary/5 hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/faq"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 rounded-lg text-foreground font-medium hover:bg-primary/5 hover:text-primary transition-colors"
          >
            FAQ
          </Link>
        </nav>
      )}
    </header>
  );
}
