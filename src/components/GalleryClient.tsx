"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_PHOTOS, GalleryCategory } from "@/data/gallery";

const FILTERS: ("All" | GalleryCategory)[] = [
  "All",
  "Fellowship",
  "Service",
  "Ceremonies",
];

export function GalleryClient() {
  const [filter, setFilter] = useState<"All" | GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const photos = useMemo(() => {
    if (filter === "All") return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === filter);
  }, [filter]);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? null : (i - 1 + photos.length) % photos.length
      ),
    [photos.length]
  );
  const next = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, close, prev, next]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-rotary-mist p-4">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setFilter(cat);
                setActiveIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                filter === cat
                  ? "bg-rotary-royal text-white shadow-sm"
                  : "bg-white text-rotary-charcoal hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 text-left shadow-card focus:outline-none focus:ring-2 focus:ring-rotary-gold"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rotary-royal-dark/85 via-transparent to-transparent opacity-80 transition group-hover:opacity-95" />
              <div className="absolute bottom-3 left-3 right-3">
                <span className="inline-block rounded-full bg-rotary-gold px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-rotary-royal-dark">
                  {photo.category}
                </span>
                <p className="mt-1 text-sm font-bold text-white">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-rotary-royal-dark/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/25"
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25 sm:left-6"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div className="relative max-h-[82vh] w-full max-w-4xl">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-black/30">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                className="object-contain"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-white">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rotary-gold">
                  {activePhoto.category}
                </span>
                <p className="text-base font-bold">{activePhoto.caption}</p>
              </div>
              <span className="text-xs text-slate-300">
                {(activeIndex ?? 0) + 1} / {photos.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25 sm:right-6"
            aria-label="Next photo"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
