"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CLUB_INFO } from "@/data/club";

export function HeroSlider() {
  const slides = CLUB_INFO.heroSlides;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <section
      className="relative h-[460px] w-full overflow-hidden bg-rotary-royal-dark sm:h-[540px] lg:h-[600px]"
      aria-label="Club event highlights"
    >
      {slides.map((slide, index) => {
        const active = index === current;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              active ? "z-10 opacity-100" : "z-0 opacity-0"
            }`}
            aria-hidden={!active}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-rotary-royal-dark/90 via-rotary-royal-dark/45 to-rotary-royal-dark/20" />
            <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
              <span className="inline-block w-fit rounded-full bg-rotary-gold px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-rotary-royal-dark">
                {slide.tag}
              </span>
              <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {slide.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-slate-100 sm:text-base">
                {slide.subtitle}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/projects/"
                  className="rounded-full bg-rotary-gold px-6 py-2.5 text-sm font-bold text-rotary-royal-dark shadow transition hover:bg-rotary-gold-light"
                >
                  Explore Our Projects
                </Link>
                <Link
                  href="/about/"
                  className="rounded-full border border-white/40 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  Meet the Club
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      <button
        type="button"
        onClick={prevSlide}
        className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-rotary-royal-dark/60 p-2.5 text-white backdrop-blur-sm transition hover:bg-rotary-royal sm:left-6"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-rotary-royal-dark/60 p-2.5 text-white backdrop-blur-sm transition hover:bg-rotary-royal sm:right-6"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}: ${slide.title}`}
            className={`h-2.5 rounded-full transition-all ${
              index === current
                ? "w-8 bg-rotary-gold"
                : "w-2.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
