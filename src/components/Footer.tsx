import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { CLUB_INFO } from "@/data/club";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rotary-royal/10 bg-rotary-royal-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="inline-block rounded-xl bg-white px-4 py-2.5 shadow-sm">
              <Image
                src={CLUB_INFO.logoPath}
                alt={`${CLUB_INFO.name} Official Logo`}
                width={200}
                height={70}
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-200">
              A chartered club of {CLUB_INFO.districtFull}, based in{" "}
              {CLUB_INFO.location} — blending purposeful community service with
              real fellowship under the motto{" "}
              <span className="font-serif italic text-rotary-gold-light">
                &ldquo;{CLUB_INFO.motto}&rdquo;
              </span>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-rotary-gold-light">
              <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1">
                {CLUB_INFO.district}
              </span>
              <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1">
                Club ID: {CLUB_INFO.clubId}
              </span>
              <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1">
                Chartered {CLUB_INFO.charterDate}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-rotary-gold">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
              {CLUB_INFO.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-rotary-gold-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-rotary-gold">
              Reach Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-rotary-gold" />
                <a
                  href={`mailto:${CLUB_INFO.email}`}
                  className="break-all transition-colors hover:text-rotary-gold-light"
                >
                  {CLUB_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-rotary-gold" />
                <a
                  href={CLUB_INFO.phoneHref}
                  className="transition-colors hover:text-rotary-gold-light"
                >
                  {CLUB_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rotary-gold" />
                <span>{CLUB_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {CLUB_INFO.name}. All rights reserved.
          </p>
          <p>
            {CLUB_INFO.districtFull} &middot; {CLUB_INFO.motto}
          </p>
        </div>
      </div>
    </footer>
  );
}
