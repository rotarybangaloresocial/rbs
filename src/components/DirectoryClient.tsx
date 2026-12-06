"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Search, Users } from "lucide-react";
import { DIRECTORY_MEMBERS, MemberCategory } from "@/data/directory";

const CATEGORIES: ("All" | MemberCategory)[] = ["All", "Executive", "Director"];

export function DirectoryClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | MemberCategory>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DIRECTORY_MEMBERS.filter((member) => {
      const matchesCategory =
        category === "All" || member.category === category;
      const matchesQuery =
        !q ||
        member.name.toLowerCase().includes(q) ||
        member.roles.some((r) => r.toLowerCase().includes(q)) ||
        member.avenue.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-rotary-mist p-5 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, role, or avenue..."
              aria-label="Search club directory"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-rotary-slate placeholder:text-slate-400 focus:border-rotary-azure focus:outline-none focus:ring-2 focus:ring-rotary-azure/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  category === cat
                    ? "bg-rotary-royal text-white shadow-sm"
                    : "bg-white text-rotary-charcoal hover:bg-slate-100"
                }`}
              >
                {cat === "All" ? `All (${DIRECTORY_MEMBERS.length})` : `${cat}s`}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
            <Users className="mx-auto h-8 w-8 text-rotary-azure" />
            <p className="mt-3 text-base font-bold text-rotary-royal">
              No matching members found
            </p>
            <p className="mt-1 text-sm text-rotary-charcoal">
              Try clearing your search filter or switching category.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((member) => (
              <article
                key={member.id}
                className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-card transition hover:shadow-elevated"
              >
                <div className="flex items-center gap-4">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-rotary-gold/80 bg-rotary-royal text-lg font-extrabold text-white">
                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={member.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <span>{member.initials}</span>
                    )}
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-rotary-mist px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-rotary-azure">
                      {member.category}
                    </span>
                    <h2 className="mt-1 text-lg font-bold text-rotary-royal">
                      {member.name}
                    </h2>
                    <p className="text-xs font-semibold text-rotary-charcoal">
                      {member.roles.join(" · ")}
                    </p>
                  </div>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-rotary-charcoal">
                  {member.bio}
                </p>

                <div className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-slate-500">
                  Avenue:{" "}
                  <span className="text-rotary-royal">{member.avenue}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
