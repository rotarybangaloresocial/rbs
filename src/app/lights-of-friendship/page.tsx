import type { Metadata } from "next";
import "./lights-of-friendship.css";
import { LightsOfFriendshipHeader } from "@/components/lights-of-friendship/LightsOfFriendshipHeader";
import { ZoomQrCard } from "@/components/lights-of-friendship/ZoomQrCard";
import { Video2025Embed } from "@/components/lights-of-friendship/Video2025Embed";

const ZOOM_REGISTER_URL =
  "https://us06web.zoom.us/meeting/register/Ssg25XJkSR-N53i9wlffDA#/registration";

export const metadata: Metadata = {
  title:
    "Lights of Friendship 2026 | ICC Year-End Meeting & Cultural Celebration | Rotary Bangalore Social",
  description:
    "Bring your light. Share your story. Join the world. ICC Year-End Meeting & Cultural Celebration on Tuesday, 15 December 2026 at 16:00 CET (20:30 IST) on Zoom.",
};

export default function LightsOfFriendshipPage() {
  return (
    <div className="lof-page" id="top">
      <LightsOfFriendshipHeader />

      <main>
        {/* 1. Hero */}
        <section className="hero navy">
          <div className="wrap">
            <div className="hero-split">
              <div>
                <div className="hero-top">
                  <p className="kicker">
                    Save the Date &middot; ICC Year-End Meeting &amp; Cultural
                    Celebration
                  </p>
                  <span className="hero-badge">
                    Tuesday &middot; 15 Dec 2026 &middot; Online on Zoom
                  </span>
                </div>

                <h1>
                  Lights of <span className="gold-t">Friendship</span>
                </h1>
                <div className="hero-bar" aria-hidden="true" />
                <p className="sub">
                  Bring your light. Share your story. Join the world.
                </p>

                <ul className="regions" aria-label="Participating Rotary regions">
                  <li className="reg-eu">Europe</li>
                  <li className="reg-as">Asia</li>
                  <li className="reg-af">Africa</li>
                  <li className="reg-am">Americas</li>
                  <li className="reg-oc">Oceania</li>
                </ul>

                <div className="cta">
                  <a
                    href={ZOOM_REGISTER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold"
                  >
                    Register Now
                  </a>
                  <a href="#schedule" className="btn btn-line">
                    See Event Times
                  </a>
                </div>
              </div>

              <div className="poster-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/lights-of-friendship/poster.jpg"
                  alt="Lights of Friendship 2026 — ICC Year-End Meeting & Cultural Celebration poster"
                  width={819}
                  height={1024}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Calling All Rotarians & Rotaractors */}
        <section className="cream on-light" id="about">
          <div className="wrap">
            <p className="kicker">Calling All Rotarians &amp; Rotaractors</p>
            <h2>Friendship first. Lasting impact next.</h2>
            <p className="lead">
              Following last year&apos;s cross-border Lights of Friendship
              celebration, Rotarians and Rotaractors across five continents
              gather online for an evening of light, culture, and global
              fellowship.
            </p>

            <div className="grid g3">
              <div className="card">
                <h3>Five Continents, One Screen</h3>
                <p>
                  Uniting clubs and Intercountry Committees across Europe, Asia,
                  Africa, the Americas, and Oceania in one shared year-end
                  celebration.
                </p>
              </div>
              <div className="card">
                <h3>Bring Your Light</h3>
                <p>
                  Share your festival of light, traditions, and personal Rotary
                  stories that build understanding and twin-club friendships.
                </p>
              </div>
              <div className="card">
                <h3>Accessible Globally</h3>
                <p>
                  Hosted live online on Zoom, with a full event recording shared
                  afterwards for members in other time zones.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Date, Global Time Zones & Registration (Merged) */}
        <section className="white on-light" id="schedule">
          <div className="wrap">
            <p className="kicker">When, Where &amp; Registration</p>
            <h2>Join us online on 15 December 2026</h2>
            <p className="lead">
              Check your local start time and reserve your spot on Zoom below.
            </p>

            <div className="schedule-card">
              <div className="date-box">
                <span className="day">Tuesday</span>
                <span className="num">15</span>
                <span className="my">DEC 2026</span>
              </div>

              <div className="tz-box">
                <p className="tz-primary">
                  16:00 CET <span>Rome</span>
                </p>
                <ul className="tz-grid">
                  <li>
                    <strong>15:00</strong> London
                  </li>
                  <li>
                    <strong>17:00</strong> Johannesburg
                  </li>
                  <li>
                    <strong>20:30</strong> India (IST)
                  </li>
                  <li>
                    <strong>10:00</strong> New York
                  </li>
                  <li>
                    <strong>07:00</strong> San Francisco
                  </li>
                </ul>
                <p className="zoom-note">
                  <strong>Online on Zoom</strong>
                  Recording will be shared for those in other time zones.
                </p>
              </div>
            </div>

            <div id="register">
              <ZoomQrCard />
            </div>
          </div>
        </section>

        {/* 4. Leadership & Event Chairs */}
        <section className="cream on-light" id="leadership">
          <div className="wrap">
            <p className="kicker">ICC Leadership &amp; Event Chairs</p>
            <h2>Hosted with global Rotary leadership</h2>

            <div className="keynote-wrap">
              <div className="card leader">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/lights-of-friendship/annemarie-mostert.webp"
                  alt="PDG Rtn. Annemarie Mostert"
                  className="leader-photo"
                  width={120}
                  height={120}
                  loading="lazy"
                />
                <div>
                  <p className="role">President &middot; ICC Executive Council</p>
                  <h3>PDG Rtn. Annemarie Mostert</h3>
                  <p>Rotary Intercountry Committees Executive Council</p>
                </div>
              </div>
            </div>

            <p className="chairs-heading">Event Chairs</p>
            <div className="grid g2">
              <div className="card leader">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/lights-of-friendship/arini-ghosh.webp"
                  alt="Rtn. Arini Ghosh"
                  className="leader-photo"
                  width={120}
                  height={120}
                  loading="lazy"
                />
                <div>
                  <p className="role">Event Chair</p>
                  <h3>Rtn. Arini Ghosh</h3>
                  <p>District 3191 &middot; Rotary Bangalore Social</p>
                </div>
              </div>

              <div className="card leader">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/lights-of-friendship/sanem-alkan.png"
                  alt="Rtn. Sanem Alkan"
                  className="leader-photo"
                  width={120}
                  height={120}
                  loading="lazy"
                />
                <div>
                  <p className="role">Event Chair</p>
                  <h3>Rtn. Sanem Alkan</h3>
                  <p>District 5280</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. 2025 Edition Recap & Video */}
        <section className="navy" id="last-year">
          <div className="wrap">
            <p className="kicker">2025 Edition &middot; 12 October 2025</p>
            <h2>Where It Began: India&ndash;Italy Diwali Connect</h2>
            <p className="lead">
              The first edition of Lights of Friendship brought Rotarians from
              India, Italy, Malta, and San Marino together online across 7,000
              kilometers &mdash; co-chaired by{" "}
              <strong>Rtn. Arini Ghosh</strong> (District 3191) and{" "}
              <strong>Rtn. Jenny Elisabeth Bohlin</strong> (ICC Italy&ndash;San
              Marino&ndash;Malta for India).
            </p>

            <div className="archive-stats">
              <div className="archive-stat">
                <strong>148</strong>
                <span>Rotarians connected live from Bangalore to Rome</span>
              </div>
              <div className="archive-stat">
                <strong>190+</strong>
                <span>Registrations across four countries</span>
              </div>
              <div className="archive-stat">
                <strong>90 mins</strong>
                <span>Cultural exchange, diyas, candles &amp; fellowship</span>
              </div>
            </div>

            <div className="archive-split">
              <div className="video-card">
                <Video2025Embed />
                <div className="video-foot">
                  <p>
                    Highlights from the 12 Oct 2025 virtual gathering (19:00&ndash;20:30
                    IST &middot; 15:30&ndash;17:00 CEST).
                  </p>
                  <a
                    href="https://rotary-icc.org/event/lights-of-friendship/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="video-link"
                  >
                    Read Full ICC Recap &rarr;
                  </a>
                </div>
              </div>

              <div className="archive-notes">
                <div className="card">
                  <h3>Cultural Journey Curated with Heart</h3>
                  <p>
                    Opened with a visual montage of India illuminated for Diwali
                    (curated by First Lady Rekha Sridhar), followed by a classical
                    Bharatanatyam performance, a spiritual message from ISKCON
                    Bangalore, and a Bollywood-techno fusion by Rotaractors.
                  </p>
                </div>

                <div className="card">
                  <h3>A Bridge Built by Leadership</h3>
                  <p>
                    Featured reflections from DG BR Sridhar (District 3191), PDG
                    Nathalie Huyghebaert (ICC Executive Board President), PDG
                    Deepak Talwar (ICC Country Chair for India), and Rtn.
                    Alessandro Pastorini (ICC Country Chair Italy&ndash;Malta&ndash;San
                    Marino).
                  </p>
                </div>

                <div className="card">
                  <h3>From Celebration to Collaboration</h3>
                  <p>
                    Participants illuminated their screens with diyas, candles,
                    and phone lights, launching District 3191&apos;s four-level
                    engagement framework from fellowship to twin-club service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ftr on-light">
        <div className="wrap">
          <div className="ftr-logos">
            <div className="ftr-logos-imgs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/lights-of-friendship/icc-logo.png"
                alt="Rotary International and Intercountry Committees Executive Council"
                className="logo-icc"
                width={240}
                height={46}
                loading="lazy"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/rbs-logo.jpg"
                alt="Rotary Bangalore Social"
                className="logo-rbs"
                width={150}
                height={52}
                loading="lazy"
              />
            </div>

            <p className="contact-line">
              Inquiries:{" "}
              <a href="mailto:LightsofFriendship@gmail.com">
                LightsofFriendship@gmail.com
              </a>
            </p>
          </div>

          <p className="copy">
            &copy; 2026 Lights of Friendship &middot; Rotary Intercountry
            Committees Executive Council &amp; Rotary Bangalore Social.
          </p>
        </div>
      </footer>
    </div>
  );
}
