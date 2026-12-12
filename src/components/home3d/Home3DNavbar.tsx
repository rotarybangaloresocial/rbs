"use client";

import Link from "next/link";
import { MouseEvent, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [{ label: "About", href: "#about" }];

export function Home3DNavbar() {
  const [open, setOpen] = useState(false);

  function scrollToTop(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="h-1.5 w-full bg-gradient-to-r from-rotary-royal via-rotary-azure to-rotary-gold" />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={scrollToTop}
          className="flex shrink-0 items-center rounded-lg bg-white p-1 focus:outline-none focus:ring-2 focus:ring-rotary-royal"
          aria-label="Rotary Bangalore Social — Back to top"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/rbs-logo.jpg"
            alt="Rotary Bangalore Social Official Logo"
            width={175}
            height={64}
            className="h-11 w-auto object-contain sm:h-14"
          />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-semibold text-rotary-slate transition-colors hover:bg-rotary-mist hover:text-rotary-royal"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/rotarystory/"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-rotary-azure transition-colors hover:bg-rotary-mist hover:text-rotary-royal"
          >
            Rotary Story
          </Link>
          <Link
            href="/lights-of-friendship/"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-rotary-azure transition-colors hover:bg-rotary-mist hover:text-rotary-royal"
          >
            Lights of Friendship
          </Link>
          <Link
            href="/old-sarees-new-stories/"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-rotary-azure transition-colors hover:bg-rotary-mist hover:text-rotary-royal"
          >
            Old Sarees. New Stories.
          </Link>
          <a
            href="#contact"
            className="ml-3 rounded-full bg-rotary-royal px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-rotary-royal-dark"
          >
            Connect With Us
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-rotary-royal lg:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-xl lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-2.5 text-sm font-semibold text-rotary-slate hover:bg-rotary-mist hover:text-rotary-royal"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/rotarystory/"
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-rotary-azure hover:bg-rotary-mist"
            >
              Rotary Story
            </Link>
            <Link
              href="/lights-of-friendship/"
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-rotary-azure hover:bg-rotary-mist"
            >
              Lights of Friendship
            </Link>
            <Link
              href="/old-sarees-new-stories/"
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-rotary-azure hover:bg-rotary-mist"
            >
              Old Sarees. New Stories.
            </Link>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-rotary-royal px-5 py-3 text-center text-sm font-bold text-white"
            >
              Connect With Us
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
