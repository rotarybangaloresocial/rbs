import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Globe2,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Users,
} from "lucide-react";
import "./home3d.css";
import { CLUB_INFO } from "@/data/club";
import { Home3DNavbar } from "@/components/home3d/Home3DNavbar";
import { HomeHeroSlider } from "@/components/home3d/HomeHeroSlider";
import { Tilt3DCard } from "@/components/home3d/Tilt3DCard";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-white text-rotary-slate">
      <Home3DNavbar />

      <main>
        {/* 1. Hero with Event Slider */}
        <section className="home3d-hero relative overflow-hidden pb-16 pt-12 text-white sm:pb-24 sm:pt-16">
          <div
            aria-hidden="true"
            className="home3d-grid-floor pointer-events-none absolute inset-x-0 bottom-0 h-72"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-rotary-azure/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-rotary-gold/15 blur-3xl"
          />

          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-rotary-gold-light backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-rotary-gold" />
                {CLUB_INFO.district} &middot; Club ID {CLUB_INFO.clubId}
              </div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Rotary Bangalore{" "}
                <span className="text-rotary-gold">Social</span>
              </h1>

              <p className="mt-5 max-w-xl font-serif text-lg leading-relaxed text-slate-100 sm:text-xl">
                {CLUB_INFO.tagline}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href="#events"
                  className="inline-flex items-center gap-2 rounded-full bg-rotary-gold px-7 py-3.5 text-sm font-extrabold text-[#0A1D3D] shadow-lg transition hover:-translate-y-0.5 hover:bg-rotary-gold-light"
                >
                  Explore Events <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#about"
                  className="hidden items-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/20 sm:inline-flex"
                >
                  Discover Our Club
                </a>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
                <Tilt3DCard
                  maxTilt={10}
                  className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-rotary-gold-light">
                    Chartered
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-white">
                    April 21, 2020
                  </p>
                </Tilt3DCard>

                <Tilt3DCard
                  maxTilt={10}
                  className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-rotary-gold-light">
                    District
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-white">
                    R.I. 3191
                  </p>
                </Tilt3DCard>

                <Tilt3DCard
                  maxTilt={10}
                  className="col-span-2 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md sm:col-span-1"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-rotary-gold-light">
                    Location
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-white">
                    Bengaluru
                  </p>
                </Tilt3DCard>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HomeHeroSlider />
            </div>
          </div>
        </section>

        {/* 2. Featured Live Events */}
        <section id="events" className="bg-rotary-mist py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="rotary-kicker">Upcoming &amp; Featured</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-rotary-royal sm:text-4xl">
              Live Club Events &amp; Programs
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-rotary-charcoal sm:text-base">
              Join our active initiatives bringing Rotarians together across
              Bengaluru and five continents.
            </p>

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <Tilt3DCard
                maxTilt={6}
                className="grid overflow-hidden rounded-3xl border border-rotary-royal/15 bg-gradient-to-br from-[#0B2340] via-[#133873] to-rotary-royal text-white shadow-elevated sm:grid-cols-12"
              >
                <div className="relative min-h-[240px] bg-[#FAF7F0] sm:col-span-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/rotarystory/poster.jpg"
                    alt="Rotary Story Program Poster"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col justify-between p-7 sm:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-rotary-gold px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0B2340]">
                        First Batch &middot; 10 Seats
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rotary-gold-light">
                        <Calendar className="h-3.5 w-3.5" /> Starts 14 Dec 2026
                      </span>
                    </div>

                    <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-white">
                      Rotary <span className="text-rotary-gold">Story</span>
                    </h3>
                    <p className="mt-2 font-serif text-base italic text-slate-200">
                      Tell your Rotary story. Learn to tell it well. Help heal
                      a child&apos;s heart.
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-200">
                      A 4-week coached storytelling program by Rotary Bangalore
                      Social &amp; YGB Club &mdash; ₹3,000 from every
                      participant goes towards paediatric heart surgery.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href="/rotarystory/"
                      className="inline-flex items-center gap-2 rounded-full bg-rotary-gold px-6 py-3 text-sm font-extrabold text-[#0B2340] transition hover:bg-rotary-gold-light"
                    >
                      Open Rotary Story <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>

              <Tilt3DCard
                maxTilt={6}
                className="grid overflow-hidden rounded-3xl border border-rotary-royal/15 bg-white shadow-elevated sm:grid-cols-12"
              >
                <div className="relative min-h-[220px] bg-[#0B2340] sm:col-span-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/lights-of-friendship/poster.jpg"
                    alt="Lights of Friendship 2026 Poster"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-7 sm:col-span-7">
                  <div>
                    <span className="inline-block rounded-full bg-rotary-mist px-3 py-1 text-xs font-bold uppercase tracking-wider text-rotary-azure">
                      ICC Global Celebration
                    </span>
                    <h3 className="mt-3 text-2xl font-extrabold text-rotary-royal">
                      Lights of Friendship 2026
                    </h3>
                    <p className="mt-1 text-xs font-bold text-rotary-charcoal">
                      Tuesday, 15 Dec 2026 &middot; 20:30 IST (16:00 CET) &middot;
                      Online on Zoom
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-rotary-charcoal">
                      Bring your light. Share your story. Join Rotarians and
                      Rotaractors across Europe, Asia, Africa, the Americas, and
                      Oceania.
                    </p>
                  </div>

                  <div className="mt-6">
                    <Link
                      href="/lights-of-friendship/"
                      className="inline-flex items-center gap-2 rounded-full bg-rotary-royal px-6 py-3 text-sm font-bold text-white transition hover:bg-rotary-royal-dark"
                    >
                      View Event &amp; Register <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>

              <Tilt3DCard
                maxTilt={5}
                className="grid overflow-hidden rounded-3xl border border-rotary-royal/15 bg-white shadow-elevated sm:grid-cols-12 lg:col-span-2"
              >
                <div className="flex items-center justify-center bg-[#FAF5EB] p-4 sm:col-span-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/old-sarees-new-stories/poster.jpg"
                    alt="Old Sarees. New Stories. Poster"
                    width={819}
                    height={1024}
                    className="h-auto max-h-72 w-auto max-w-full rounded-xl object-contain shadow-sm"
                  />
                </div>
                <div className="flex flex-col justify-between p-7 sm:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-block rounded-full bg-[#FAF5EB] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#6B1336]">
                        Joint Club Initiative &middot; Saree Collection Drive
                      </span>
                      <span className="text-xs font-bold text-[#115A61]">
                        30+ Clubs &middot; 300 Sarees by Christmas &middot; First
                        Collection: 12 Dec
                      </span>
                    </div>
                    <h3 className="mt-3 text-2xl font-extrabold text-rotary-royal sm:text-3xl">
                      Old Sarees. New Stories.
                    </h3>
                    <p className="mt-2 font-serif text-base italic text-[#6B1336]">
                      The saree you no longer wear still has a story to tell.
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-rotary-charcoal">
                      Rescued girls and women turn donated sarees into beautiful
                      handmade bags. Every saree means work, income and a fresh
                      start.
                    </p>
                  </div>

                  <div className="mt-6">
                    <Link
                      href="/old-sarees-new-stories/"
                      className="inline-flex items-center gap-2 rounded-full bg-rotary-royal px-6 py-3 text-sm font-bold text-white transition hover:bg-rotary-royal-dark"
                    >
                      View Saree Drive Details <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </section>

        {/* 3. About & Four Avenues of Service */}
        <section id="about" className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <Tilt3DCard
                maxTilt={7}
                className="rounded-3xl border border-slate-200 bg-gradient-to-br from-rotary-mist to-white p-8 shadow-elevated"
              >
                <div
                  style={{ transform: "translateZ(24px)" }}
                  className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-card"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/rbs-logo.jpg"
                    alt="Rotary Bangalore Social Official Logo"
                    width={260}
                    height={95}
                    className="mx-auto h-20 w-auto object-contain"
                  />
                </div>

                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
                    <dt className="font-semibold text-slate-500">District</dt>
                    <dd className="font-bold text-rotary-royal">
                      {CLUB_INFO.district}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
                    <dt className="font-semibold text-slate-500">Club ID</dt>
                    <dd className="font-bold text-rotary-royal">
                      {CLUB_INFO.clubId}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
                    <dt className="font-semibold text-slate-500">
                      Charter Date
                    </dt>
                    <dd className="font-bold text-rotary-royal">
                      {CLUB_INFO.charterDate}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-semibold text-slate-500">City</dt>
                    <dd className="font-bold text-rotary-royal">
                      {CLUB_INFO.location}
                    </dd>
                  </div>
                </dl>
              </Tilt3DCard>
            </div>

            <div className="lg:col-span-7">
              <span className="rotary-kicker">Who We Are</span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-rotary-royal sm:text-4xl">
                A young club built on fellowship as much as service.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-rotary-charcoal">
                Rotary Bangalore Social is a young and spirited Rotary club
                rooted in Bengaluru, bringing together dynamic professionals
                from across the city. Chartered under Rotary
                International&apos;s District 3191, we hold ourselves to the
                standard every Rotary club works from:{" "}
                <strong className="font-serif italic text-rotary-royal">
                  Service Above Self
                </strong>
                .
              </p>
              <p className="mt-3 text-base leading-relaxed text-rotary-charcoal">
                What sets us apart is the balance we strike &mdash; purposeful
                community service alongside a genuinely warm social culture,
                where doing good works better when the people doing it enjoy
                each other&apos;s company.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {CLUB_INFO.avenuesOfService.map((avenue, idx) => {
                  const icons = [HeartHandshake, Globe2, Users, Sparkles];
                  const Icon = icons[idx % icons.length];
                  return (
                    <Tilt3DCard
                      key={avenue.title}
                      maxTilt={8}
                      className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-card hover:shadow-elevated"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="rounded-xl bg-rotary-mist p-2.5 text-rotary-royal">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-extrabold text-rotary-royal">
                            {avenue.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-rotary-charcoal">
                            {avenue.description}
                          </p>
                        </div>
                      </div>
                    </Tilt3DCard>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Connect With Us */}
        <section id="contact" className="home3d-hero py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-rotary-gold">
                  <span className="inline-block h-0.5 w-6 bg-rotary-gold" />
                  Connect With Us
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Service meets spirit &mdash; come see for yourself.
                </h2>
                <p className="mt-4 max-w-xl font-serif text-base leading-relaxed text-slate-100 sm:text-lg">
                  Whether you&apos;re curious about membership, want to partner
                  on a community project, or would like to attend an upcoming
                  event, we&apos;d love to hear from you.
                </p>
              </div>

              <div className="lg:col-span-6">
                <Tilt3DCard
                  maxTilt={6}
                  className="rounded-3xl border border-white/20 bg-white p-8 text-rotary-slate shadow-2xl"
                >
                  <h3 className="text-2xl font-extrabold text-rotary-royal">
                    Reach {CLUB_INFO.name}
                  </h3>

                  <div className="mt-6 space-y-4">
                    <a
                      href={`mailto:${CLUB_INFO.email}`}
                      className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-rotary-mist p-4 transition hover:border-rotary-azure"
                    >
                      <Mail className="h-5 w-5 shrink-0 text-rotary-azure" />
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Email
                        </p>
                        <p className="text-sm font-bold text-rotary-royal">
                          {CLUB_INFO.email}
                        </p>
                      </div>
                    </a>

                    <a
                      href={CLUB_INFO.phoneHref}
                      className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-rotary-mist p-4 transition hover:border-rotary-azure"
                    >
                      <Phone className="h-5 w-5 shrink-0 text-rotary-azure" />
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Phone
                        </p>
                        <p className="text-sm font-bold text-rotary-royal">
                          {CLUB_INFO.phone}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-rotary-mist p-4">
                      <MapPin className="h-5 w-5 shrink-0 text-rotary-azure" />
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Club Details
                        </p>
                        <p className="text-sm font-bold text-rotary-royal">
                          {CLUB_INFO.district} &middot; Club ID {CLUB_INFO.clubId}
                        </p>
                        <p className="text-xs text-slate-600">
                          {CLUB_INFO.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-12 text-rotary-slate">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/rbs-logo.jpg"
                alt="Rotary Bangalore Social Official Logo"
                width={190}
                height={68}
                className="h-14 w-auto object-contain"
              />
              <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-600">
                {CLUB_INFO.districtFull} &middot; Club ID {CLUB_INFO.clubId}{" "}
                &middot; {CLUB_INFO.location}. Chartered {CLUB_INFO.charterDate}.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-rotary-royal">
              <a href="#events" className="hover:text-rotary-azure">
                Events
              </a>
              <a href="#about" className="hover:text-rotary-azure">
                About
              </a>
              <Link href="/rotarystory/" className="hover:text-rotary-azure">
                Rotary Story
              </Link>
              <Link
                href="/lights-of-friendship/"
                className="hover:text-rotary-azure"
              >
                Lights of Friendship
              </Link>
              <Link
                href="/old-sarees-new-stories/"
                className="hover:text-rotary-azure"
              >
                Old Sarees. New Stories.
              </Link>
              <a href="#contact" className="hover:text-rotary-azure">
                Contact
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>&copy; 2026 {CLUB_INFO.name}. All rights reserved.</p>
            <p className="font-serif italic text-rotary-royal">
              {CLUB_INFO.motto}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
