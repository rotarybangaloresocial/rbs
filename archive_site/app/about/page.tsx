import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CalendarCheck, MapPin, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CLUB_INFO } from "@/data/club";
import { DIRECTORY_MEMBERS } from "@/data/directory";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Rotary Bangalore Social (R.I. District 3191, Club ID 90902) — our story, mission, and leadership board.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="About Us"
        title="What is Rotary Bangalore Social?"
        subtitle={CLUB_INFO.tagline}
      />

      {/* Story Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-rotary-mist p-8 shadow-card">
              <div className="rounded-xl bg-white p-6 text-center shadow-sm">
                <Image
                  src={CLUB_INFO.logoPath}
                  alt={`${CLUB_INFO.name} Official Logo`}
                  width={260}
                  height={92}
                  className="mx-auto h-20 w-auto object-contain"
                />
              </div>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-center gap-3 border-b border-slate-200/80 pb-3">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-rotary-royal" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Rotary Charter
                    </dt>
                    <dd className="font-semibold text-rotary-royal">
                      {CLUB_INFO.district} &middot; Club ID {CLUB_INFO.clubId}
                    </dd>
                  </div>
                </div>
                <div className="flex items-center gap-3 border-b border-slate-200/80 pb-3">
                  <CalendarCheck className="h-5 w-5 shrink-0 text-rotary-royal" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Charter Date
                    </dt>
                    <dd className="font-semibold text-rotary-royal">
                      {CLUB_INFO.charterDate}
                    </dd>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-rotary-royal" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Home City
                    </dt>
                    <dd className="font-semibold text-rotary-royal">
                      {CLUB_INFO.location}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="rotary-kicker">Our Story</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-rotary-royal sm:text-4xl">
              A young club, built on fellowship as much as service.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-rotary-charcoal">
              Rotary Bangalore Social is a young and spirited Rotary club rooted
              in Bengaluru, bringing together dynamic professionals from across
              the city. We&apos;re chartered as part of Rotary
              International&apos;s District 3191, and we hold ourselves to the
              same standard every Rotary club works from:{" "}
              <strong className="font-serif italic text-rotary-royal">
                Service Above Self
              </strong>
              .
            </p>
            <p className="mt-4 text-base leading-relaxed text-rotary-charcoal">
              What sets us apart is the balance we strike — purposeful community
              service alongside a genuinely warm social culture. We&apos;re a
              club that believes fellowship and impact aren&apos;t in
              competition, and that doing good works better when the people
              doing it actually enjoy each other&apos;s company.
            </p>

            <div className="mt-8 rounded-xl border-l-4 border-rotary-gold bg-rotary-mist p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rotary-royal">
                <Award className="h-4 w-4 text-rotary-gold" />
                The Rotary Four-Way Test
              </div>
              <p className="mt-2 font-serif text-sm leading-relaxed text-rotary-charcoal">
                Of the things we think, say or do: Is it the TRUTH? Is it FAIR
                to all concerned? Will it build GOODWILL and BETTER FRIENDSHIPS?
                Will it be BENEFICIAL to all concerned?
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Current Board */}
      <section id="team" className="bg-rotary-mist py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="rotary-kicker">Who Runs It</span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-rotary-royal sm:text-4xl">
                The Current Board
              </h2>
            </div>
            <Link
              href="/directory/"
              className="inline-flex items-center gap-2 text-sm font-bold text-rotary-azure hover:text-rotary-royal"
            >
              Search full directory <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DIRECTORY_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-card"
              >
                <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-rotary-gold/70 bg-rotary-royal text-2xl font-extrabold text-white">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={`${member.name} — ${member.roles.join(", ")}`}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <span>{member.initials}</span>
                  )}
                </div>
                <h3 className="mt-4 text-base font-bold text-rotary-royal">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-rotary-azure">
                  {member.roles.join(" · ")}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-rotary-charcoal">
                  {member.avenue}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="rotary-gradient py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Service meets spirit — come see for yourself.
            </h2>
            <p className="mt-2 max-w-2xl font-serif text-base text-slate-100">
              Whether you&apos;re curious about membership, want to partner on a
              project, or just want to know what we&apos;re up to next, we&apos;d
              love to hear from you.
            </p>
          </div>
          <Link
            href="/contact/"
            className="shrink-0 rounded-full bg-rotary-gold px-7 py-3.5 text-sm font-bold text-rotary-royal-dark shadow transition hover:bg-rotary-gold-light"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
