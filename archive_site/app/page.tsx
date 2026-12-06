import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Globe2, HeartHandshake, Sparkles, Users } from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import { CLUB_INFO } from "@/data/club";
import { CLUB_PROJECTS } from "@/data/projects";
import { DIRECTORY_MEMBERS } from "@/data/directory";
import { GALLERY_PHOTOS } from "@/data/gallery";

export default function HomePage() {
  const featuredProjects = CLUB_PROJECTS.slice(0, 3);
  const previewGallery = GALLERY_PHOTOS.slice(0, 4);

  return (
    <>
      <HeroSlider />

      {/* Club Identity Strip */}
      <section className="border-b border-slate-200 bg-rotary-mist py-10">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="rounded-xl bg-white p-5 shadow-card">
            <p className="text-xs font-bold uppercase tracking-wider text-rotary-azure">
              Chartered Club
            </p>
            <p className="mt-1 text-xl font-extrabold text-rotary-royal">
              Club ID {CLUB_INFO.clubId}
            </p>
            <p className="mt-1 text-sm text-rotary-charcoal">
              {CLUB_INFO.district} &middot; Est. {CLUB_INFO.charterDate}
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-card">
            <p className="text-xs font-bold uppercase tracking-wider text-rotary-azure">
              Guiding Motto
            </p>
            <p className="mt-1 font-serif text-xl font-bold italic text-rotary-royal">
              {CLUB_INFO.motto}
            </p>
            <p className="mt-1 text-sm text-rotary-charcoal">
              Purposeful service paired with genuine fellowship
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-card">
            <p className="text-xs font-bold uppercase tracking-wider text-rotary-azure">
              Leadership Board
            </p>
            <p className="mt-1 text-xl font-extrabold text-rotary-royal">
              {DIRECTORY_MEMBERS.length} Board Leaders
            </p>
            <p className="mt-1 text-sm text-rotary-charcoal">
              Dynamic professionals across Bengaluru
            </p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-card">
            <p className="text-xs font-bold uppercase tracking-wider text-rotary-azure">
              Global Reach
            </p>
            <p className="mt-1 text-xl font-extrabold text-rotary-royal">
              Twin Club Network
            </p>
            <p className="mt-1 text-sm text-rotary-charcoal">
              Partnering internationally for humanitarian impact
            </p>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-rotary-mist p-8 text-center shadow-card">
              <div className="mx-auto inline-block rounded-xl bg-white p-5 shadow-sm">
                <Image
                  src={CLUB_INFO.logoPath}
                  alt={`${CLUB_INFO.name} Official Logo`}
                  width={280}
                  height={98}
                  className="h-20 w-auto object-contain"
                />
              </div>
              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="text-sm font-bold text-rotary-royal">
                  {CLUB_INFO.name}
                </p>
                <p className="mt-1 text-xs font-semibold text-rotary-charcoal">
                  {CLUB_INFO.district} &middot; Club ID {CLUB_INFO.clubId}
                </p>
                <p className="mt-1 text-xs text-slate-500">{CLUB_INFO.location}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="rotary-kicker">Who We Are</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-rotary-royal sm:text-4xl">
              A young club built on fellowship as much as service.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-rotary-charcoal">
              Rotary Bangalore Social is a young and spirited Rotary club rooted
              in Bengaluru, bringing together dynamic professionals from across
              the city. Chartered as part of Rotary International&apos;s District
              3191, we hold ourselves to the standard every Rotary club works
              from: <span className="font-serif italic">Service Above Self</span>.
            </p>
            <p className="mt-3 text-base leading-relaxed text-rotary-charcoal">
              What sets us apart is the balance we strike — purposeful community
              service alongside a genuinely warm social culture, where doing
              good works even better when members truly enjoy each other&apos;s
              company.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {CLUB_INFO.avenuesOfService.map((avenue, idx) => {
                const icons = [HeartHandshake, Globe2, Users, Sparkles];
                const Icon = icons[idx % icons.length];
                return (
                  <div
                    key={avenue.title}
                    className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4"
                  >
                    <div className="rounded-lg bg-rotary-mist p-2 text-rotary-royal">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-rotary-royal">
                        {avenue.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-rotary-charcoal">
                        {avenue.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about/"
                className="inline-flex items-center gap-2 rounded-full bg-rotary-royal px-6 py-3 text-sm font-bold text-white transition hover:bg-rotary-royal-dark"
              >
                About Our Club <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/directory/"
                className="inline-flex items-center gap-2 rounded-full border border-rotary-royal px-6 py-3 text-sm font-bold text-rotary-royal transition hover:bg-rotary-mist"
              >
                View Club Directory
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-rotary-mist py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="rotary-kicker">Service in Action</span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-rotary-royal sm:text-4xl">
                Featured Club Projects
              </h2>
            </div>
            <Link
              href="/projects/"
              className="inline-flex items-center gap-2 text-sm font-bold text-rotary-azure hover:text-rotary-royal"
            >
              See all projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-elevated"
              >
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-rotary-royal/90 px-3 py-1 text-[11px] font-bold text-white">
                    {project.areaOfFocus}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-rotary-royal">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-rotary-charcoal">
                    {project.summary}
                  </p>
                  <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-rotary-azure">
                    {project.impact}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="rotary-kicker">Club Moments</span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-rotary-royal sm:text-4xl">
                Fellowship &amp; Service Gallery
              </h2>
            </div>
            <Link
              href="/gallery/"
              className="inline-flex items-center gap-2 text-sm font-bold text-rotary-azure hover:text-rotary-royal"
            >
              Open full gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {previewGallery.map((photo) => (
              <Link
                key={photo.id}
                href="/gallery/"
                className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 shadow-card"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rotary-royal-dark/80 via-transparent to-transparent opacity-80" />
                <p className="absolute bottom-3 left-3 right-3 text-sm font-bold text-white">
                  {photo.caption}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="rotary-gradient py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Service meets spirit — come see for yourself.
            </h2>
            <p className="mt-2 max-w-2xl font-serif text-base text-slate-100">
              Whether you&apos;re curious about membership, want to partner on a
              community project, or would like to attend a fellowship meeting,
              we&apos;d love to connect.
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
