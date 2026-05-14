"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navData } from "@/data/nav.data";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <Link
          href="/"
          className="font-serif text-2xl tracking-tight text-foreground"
        >
          {navData.logo}
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {navData.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.22em] text-foreground/80 hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href={navData.cta.href}
          target="_blank"
          rel="noopener"
          className="hidden md:inline-flex items-center text-[11px] uppercase tracking-[0.22em] text-foreground border-b border-foreground/30 hover:border-foreground pb-0.5 transition-colors"
        >
          {navData.cta.label}
        </a>

        <button
          aria-label="Menü"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-foreground"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="px-6 py-8 flex flex-col gap-6">
            {navData.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-serif text-2xl text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={navData.cta.href}
              target="_blank"
              rel="noopener"
              className="mt-2 text-[11px] uppercase tracking-[0.22em] text-foreground border-b border-foreground/30 pb-1 w-fit"
            >
              {navData.cta.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
