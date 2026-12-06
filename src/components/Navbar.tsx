"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { CLUB_INFO } from "@/data/club";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="h-1 w-full bg-gradient-to-r from-rotary-royal via-rotary-azure to-rotary-gold" />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none"
          aria-label={`${CLUB_INFO.name} Home`}
        >
          <Image
            src={CLUB_INFO.logoPath}
            alt={`${CLUB_INFO.name} Official Logo`}
            width={220}
            height={78}
            priority
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {CLUB_INFO.navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-rotary-mist text-rotary-royal underline decoration-rotary-gold decoration-2 underline-offset-8"
                    : "text-rotary-charcoal hover:bg-rotary-mist/70 hover:text-rotary-royal"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact/"
            className="ml-3 rounded-full bg-rotary-royal px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-rotary-royal-dark focus:outline-none focus:ring-2 focus:ring-rotary-gold focus:ring-offset-2"
          >
            Get in Touch
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-rotary-royal hover:bg-rotary-mist md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {CLUB_INFO.navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-rotary-mist text-rotary-royal"
                      : "text-rotary-charcoal hover:bg-rotary-mist/60 hover:text-rotary-royal"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact/"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-rotary-royal px-5 py-2.5 text-center text-sm font-bold text-white"
            >
              Get in Touch
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
