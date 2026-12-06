"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Handshake } from "lucide-react";
import { AreaOfFocus, CLUB_PROJECTS } from "@/data/projects";

const FOCUS_FILTERS: ("All" | AreaOfFocus)[] = [
  "All",
  "Disease Prevention & Treatment",
  "Peacebuilding & Conflict Prevention",
  "Basic Education & Literacy",
  "Community Economic Development",
];

export function ProjectsClient() {
  const [selectedFocus, setSelectedFocus] = useState<"All" | AreaOfFocus>(
    "All"
  );

  const projects = useMemo(() => {
    if (selectedFocus === "All") return CLUB_PROJECTS;
    return CLUB_PROJECTS.filter((p) => p.areaOfFocus === selectedFocus);
  }, [selectedFocus]);

  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-rotary-mist p-4">
          {FOCUS_FILTERS.map((focus) => (
            <button
              key={focus}
              type="button"
              onClick={() => setSelectedFocus(focus)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedFocus === focus
                  ? "bg-rotary-royal text-white shadow-sm"
                  : "bg-white text-rotary-charcoal hover:bg-slate-100"
              }`}
            >
              {focus}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rotary-royal-dark/70 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-rotary-gold px-3 py-1 text-[11px] font-bold text-rotary-royal-dark">
                  {project.status}
                </span>
                <span className="absolute bottom-3 left-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-bold text-rotary-royal">
                  {project.areaOfFocus}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-rotary-azure">
                  {project.avenue}
                </p>
                <h2 className="mt-1.5 text-xl font-bold text-rotary-royal">
                  {project.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-rotary-charcoal">
                  {project.summary}
                </p>

                <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs">
                  <div className="flex items-start gap-2 text-rotary-royal">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rotary-gold" />
                    <span className="font-semibold">{project.impact}</span>
                  </div>
                  {project.partner && (
                    <div className="flex items-start gap-2 text-rotary-charcoal">
                      <Handshake className="mt-0.5 h-4 w-4 shrink-0 text-rotary-azure" />
                      <span>Partner: {project.partner}</span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-rotary-royal/15 bg-rotary-mist p-8 text-center sm:p-10">
          <h2 className="text-2xl font-extrabold text-rotary-royal">
            Want to partner with us on a service project?
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-rotary-charcoal">
            We welcome collaborations with fellow Rotary clubs, CSR partners,
            nonprofits, and community volunteers in Bengaluru and globally.
          </p>
          <Link
            href="/contact/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-rotary-royal px-6 py-3 text-sm font-bold text-white transition hover:bg-rotary-royal-dark"
          >
            Propose a Partnership <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
