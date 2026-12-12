"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Tilt3DCard } from "./Tilt3DCard";

interface HeroEventSlide {
  id: string;
  tag: string;
  title: string;
  date: string;
  venue: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  imageContain?: boolean;
}

const SLIDES: HeroEventSlide[] = [
  {
    id: "rotary-story",
    tag: "First Batch · 10 Seats",
    title: "Rotary Story",
    date: "Starts Mon, 14 Dec 2026",
    venue: "Zoom & Koramangala Club, Bengaluru",
    description:
      "A 4-week coached storytelling program by Rotary Bangalore Social & YGB Club. ₹3,000 from every participant goes towards paediatric heart surgery.",
    image: "/images/rotarystory/poster.jpg",
    imageAlt: "Rotary Story — 4-week storytelling coaching program poster",
    ctaLabel: "View Rotary Story",
    ctaHref: "/rotarystory/",
    imageContain: true,
  },
  {
    id: "lights-of-friendship",
    tag: "ICC Global Celebration",
    title: "Lights of Friendship 2026",
    date: "Tue, 15 Dec 2026 · 20:30 IST",
    venue: "Online on Zoom",
    description:
      "Bring your light. Share your story. Join Rotarians and Rotaractors across five continents for the ICC Year-End Cultural Celebration.",
    image: "/images/lights-of-friendship/poster.jpg",
    imageAlt: "Lights of Friendship 2026 event poster",
    ctaLabel: "View Event & Register",
    ctaHref: "/lights-of-friendship/",
    imageContain: true,
  },
  {
    id: "old-sarees-new-stories",
    tag: "Joint Club Initiative · Saree Drive",
    title: "Old Sarees. New Stories.",
    date: "First Collection: 12 Dec · Target: 300 by Christmas",
    venue: "30+ Clubs · 3 Districts & International",
    description:
      "Rescued girls and women turn donated sarees into handmade bags. Every saree means work, income and a fresh start.",
    image: "/images/old-sarees-new-stories/poster.jpg",
    imageAlt: "Old Sarees. New Stories. Saree Collection Drive poster",
    ctaLabel: "View Saree Drive",
    ctaHref: "/old-sarees-new-stories/",
    imageContain: true,
  },
];

export function HomeHeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);

  const slide = SLIDES[current];

  return (
    <Tilt3DCard
      maxTilt={5}
      className="overflow-hidden rounded-3xl border border-white/20 bg-white text-rotary-slate shadow-2xl"
    >
      <div className="relative h-64 w-full overflow-hidden bg-[#081838] sm:h-72">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slide.image}
          alt={slide.imageAlt}
          className={`h-full w-full transition-all duration-500 ${
            slide.imageContain ? "object-contain py-2" : "object-cover"
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081838]/75 via-transparent to-transparent" />

        <span className="absolute left-4 top-4 rounded-full bg-rotary-gold px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0A1D3D] shadow">
          {slide.tag}
        </span>

        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous event slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-[#0A1D3D]/70 p-2 text-white backdrop-blur-sm transition hover:bg-rotary-royal"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next event slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#0A1D3D]/70 p-2 text-white backdrop-blur-sm transition hover:bg-rotary-royal"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="p-6 sm:p-7">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-bold text-rotary-azure">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-rotary-gold" />
            {slide.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-rotary-gold" />
            {slide.venue}
          </span>
        </div>

        <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-rotary-royal">
          {slide.title}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-rotary-charcoal">
          {slide.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          {slide.ctaHref.startsWith("#") ? (
            <a
              href={slide.ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-rotary-royal px-6 py-2.5 text-sm font-bold text-white shadow transition hover:bg-rotary-royal-dark"
            >
              {slide.ctaLabel} <ArrowRight className="h-4 w-4" />
            </a>
          ) : (
            <Link
              href={slide.ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-rotary-royal px-6 py-2.5 text-sm font-bold text-white shadow transition hover:bg-rotary-royal-dark"
            >
              {slide.ctaLabel} <ArrowRight className="h-4 w-4" />
            </Link>
          )}

          <div className="flex items-center gap-2">
            {SLIDES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Show slide ${idx + 1}: ${item.title}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === current
                    ? "w-7 bg-rotary-royal"
                    : "w-2.5 bg-slate-300 hover:bg-rotary-azure/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </Tilt3DCard>
  );
}
