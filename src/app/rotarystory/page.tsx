import type { Metadata } from "next";
import "./rotarystory.css";
import { RotaryStoryHeader } from "@/components/rotarystory/RotaryStoryHeader";
import { ScheduleWeeks } from "@/components/rotarystory/ScheduleWeeks";
import { PaymentQrStep } from "@/components/rotarystory/PaymentQrStep";
import { RegistrationFormStep } from "@/components/rotarystory/RegistrationFormStep";

export const metadata: Metadata = {
  title: "Rotary Story | Learn to tell your Rotary story | Rotary Bangalore Social",
  description:
    "A 4-week storytelling program for Rotarians by Rotary Bangalore Social, Rotary District 3191, coached by YGB Club. 10 seats. Starts 14 December 2026.",
};

export default function RotaryStoryPage() {
  return (
    <div className="rs-page">
      <RotaryStoryHeader />

      <main>
        {/* 1. Hero */}
        <section className="hero navy">
          <div className="wrap">
            <div className="hero-top">
              <p className="kicker">
                A Rotary District 3191 Vocational Service Initiative
              </p>
              <span className="hero-badge">FIRST BATCH &middot; ONLY 10 SEATS</span>
            </div>
            <h1>
              Rotary <span className="gold-t">Story</span>
            </h1>
            <div className="hero-bar" aria-hidden="true" />
            <p className="sub">Tell your Rotary story. Learn to tell it well.</p>
            <p className="sub hero-heart">
              Help heal a child&rsquo;s heart. <span aria-hidden="true">♥</span>
            </p>
            <p className="lead">
              A 4-week coaching program that helps Rotarians share their Rotary
              story, and learn the art of storytelling along the way.
            </p>
            <ul className="chips">
              {/* <li>10 seats in the first batch</li> */}
              <li>Starts Monday, 14 December 2026</li>
              {/* <li>
                ₹6,000{" "}
                <s>
                  <span className="sr">was </span>₹10,000
                </s>
              </li> */}
            </ul>
            <div className="cta">
              <a href="#register" className="btn btn-gold">
                Register now
              </a>
              <a href="#schedule" className="btn btn-line">
                See the 4-week plan
              </a>
            </div>
          </div>
        </section>

        {/* 2. About / Outcomes */}
        <section className="cream on-light" id="about">
          <div className="wrap">
            <p className="kicker">What you walk away with</p>
            <h2>Four weeks. One story. A skill for life.</h2>
            <div className="grid g4">
              <div className="card">
                <div className="num">1</div>
                <h3>Find your story</h3>
                <p>Discover the Rotary moment that&apos;s worth telling.</p>
              </div>
              <div className="card">
                <div className="num">2</div>
                <h3>Shape it to land</h3>
                <p>A simple framework that works for any talk you give.</p>
              </div>
              <div className="card">
                <div className="num">3</div>
                <h3>Speak with confidence</h3>
                <p>Daily practice and live feedback from a coach.</p>
              </div>
              <div className="card">
                <div className="num">4</div>
                <h3>Own the stage</h3>
                <p>Tell it live, in person, to a real audience.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. The Program */}
        <section className="navy" id="program">
          <div className="wrap">
            <p className="kicker">The program</p>
            <h2>How the four weeks work</h2>
            <p className="lead">
              Short daily practice, a weekly Impact Practice Room, and a growing
              talk each week. Think of it as moving up a grade every week: from
              30 seconds to a full 5-minute Rotary story.
            </p>
            <div className="grid g4">
              <div className="card">
                <h3>Daily practice, 20 minutes</h3>
                <p>
                  Monday to Saturday on Zoom. Choose the 6:00 AM or the 8:00 PM
                  session, or attend both.
                </p>
              </div>
              <div className="card">
                <h3>Impact Practice Room, every Sunday</h3>
                <p>
                  Present the week&apos;s activity and get feedback. Weeks 1 and
                  3 online (45 minutes); weeks 2 and 4 in person at Koramangala
                  Club (90 minutes).
                </p>
              </div>
              <div className="card">
                <h3>LMS access</h3>
                <p>
                  Every participant gets access to YGB Club&apos;s online
                  learning platform for the activities and guidance.
                </p>
              </div>
              <div className="card">
                <h3>WhatsApp accountability group</h3>
                <p>
                  A dedicated group to keep each other on track and complete
                  each week&apos;s activities.
                </p>
              </div>
            </div>

            <ol className="grades" aria-label="Weekly talk length">
              <li>
                <b>Week 1</b>
                <span>30-second talks</span>
              </li>
              <li>
                <b>Week 2</b>
                <span>1- and 2-minute talks</span>
              </li>
              <li>
                <b>Week 3</b>
                <span>1- and 2-minute talks</span>
              </li>
              <li>
                <b>Week 4</b>
                <span>5-minute talk</span>
              </li>
            </ol>

            <p className="note">
              <b>This is not a competition.</b> Everyone moves up together, one
              grade at a time.
            </p>
          </div>
        </section>

        {/* 4. Schedule */}
        <section className="white on-light" id="schedule">
          <div className="wrap">
            <p className="kicker">Schedule</p>
            <h2>Your 4-week plan</h2>
            <p className="lead">
              All times are IST. Dates and in-person timings may change slightly;
              registered participants will be informed on WhatsApp.
            </p>

            <ScheduleWeeks />

            <div className="finale">
              <p className="kicker">The finale</p>
              <h3>
                Wednesday 13 January 2027, 6:00 &ndash; 8:00 PM &middot; Rotary
                Story Night &middot; Koramangala Club
              </h3>
              <p>
                Every participant shares their 5-minute Rotary story with fellow
                Rotarians, who are invited to attend.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Program Fee */}
        <section className="cream on-light" aria-label="Program fee">
          <div className="wrap">
            <div className="fee-grid">
              <div className="fee">
                <p className="price">
                  ₹6,000
                  <s>
                    <span className="sr">was </span>₹10,000
                  </s>
                </p>
                <p className="per">per participant, first batch only</p>
                <p>
                  Includes daily coached practice, 4 Impact Practice Rooms, LMS
                  access and Rotary Story Night.
                </p>
              </div>

              <div className="card cause-card">
                <p className="cause-highlight">
                  ❤️ ₹3,000 from every participant goes towards paediatric heart
                  surgery .*
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Register */}
        <section className="navy" id="register">
          <div className="wrap">
            <div className="reg-head">
              <h2>Register for the first batch</h2>
              <p className="lead">Only 10 seats. Two quick steps.</p>
            </div>

            <PaymentQrStep />

            <RegistrationFormStep />

            <p className="ask">
              Have a question before registering? Email{" "}
              <a href="mailto:ceo@ygbclub.com">ceo@ygbclub.com</a> or call{" "}
              <a href="tel:+919810082221">+91 98100 82221</a> or{" "}
              <a href="tel:+916363599518">+91 63635 99518</a>.
            </p>
          </div>
        </section>

        {/* 7. FAQ */}
        <section className="white on-light" id="faq">
          <div className="wrap">
            <p className="kicker">FAQ</p>
            <h2>Questions, answered</h2>
            <div className="faq">
              <details>
                <summary>
                  What if I miss one or two online practice sessions?
                </summary>
                <p>
                  Ideally, we request you to attend all of them, but we
                  understand life takes over. That&apos;s why there are two
                  daily slots, 6:00 AM and 8:00 PM. If you miss one or two, you
                  can catch up by attending both sessions on the same day. The
                  aim is to complete the activities assigned for that week and
                  present them at the Sunday Impact Practice Room.
                </p>
              </details>
              <details>
                <summary>
                  What if I can&apos;t make an Impact Practice Room or Rotary
                  Story Night?
                </summary>
                <p>
                  These are the heart of the program, so we request you not to
                  register this time if you already know something on your
                  calendar clashes with them. Please check the dates above
                  before you register.
                </p>
              </details>
              <details>
                <summary>Is this a competition?</summary>
                <p>
                  No. Think of it like moving up a grade each week, from
                  30-second talks to a 5-minute story. Everyone grows at their
                  own pace, and everyone graduates together.
                </p>
              </details>
              <details>
                <summary>Do I need any public speaking experience?</summary>
                <p>
                  None at all. Week 1 starts with 30-second talks, and every step
                  is coached.
                </p>
              </details>
              <details>
                <summary>What do I need to take part?</summary>
                <p>
                  A phone or laptop with Zoom and a stable internet connection
                  for the online sessions, and the ability to attend the two
                  in-person sessions and Rotary Story Night at Koramangala Club
                  in Bengaluru.
                </p>
              </details>
              <details>
                <summary>How do I know my seat is confirmed?</summary>
                <p>
                  The moment you&apos;ve made the payment and we&apos;ve sent
                  you a confirmation on WhatsApp, your seat is confirmed.
                </p>
              </details>
              <details>
                <summary>What is the refund policy?</summary>
                <p>
                  If you&apos;re unable to continue, you can keep your seat on
                  hold for the next batch. If a genuine reason stops you from
                  taking part, we&apos;ll refund your fee.
                </p>
              </details>
              <details>
                <summary>When is the next batch?</summary>
                <p>
                  This is the first Rotary Story initiative by Rotary Bangalore
                  Social. Depending on feedback and suggestions, we plan to run
                  more batches, with slightly more participants, in the coming
                  months.
                </p>
              </details>
              <details>
                <summary>Who can join?</summary>
                <p>
                  First priority is given to Rotarians from District 3191.
                  Rotarians from other districts are also welcome to register.
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* 8. Leadership */}
        <section className="cream on-light" id="leadership">
          <div className="wrap">
            <p className="kicker">Our leadership</p>
            <h2>With the guidance of</h2>
            <div className="grid g2">
              <div className="card leader">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/rotarystory/dg-anil-gupta.jpg"
                  alt="Rtn. Dr. Anil Gupta"
                  width={140}
                  height={160}
                  loading="lazy"
                  style={{ objectPosition: "50% 15%" }}
                />
                <div>
                  <p className="role">DISTRICT GOVERNOR</p>
                  <h3>Rtn. Dr. Anil Gupta</h3>
                  <p>Rotary District 3191</p>
                </div>
              </div>
              <div className="card leader">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/rotarystory/anand-ramachandra.jpg"
                  alt="Rtn. Anand Ramachandra"
                  width={140}
                  height={160}
                  loading="lazy"
                  style={{ objectPosition: "50% 22%" }}
                />
                <div>
                  <p className="role">DIRECTOR</p>
                  <h3>Rtn. Anand Ramachandra</h3>
                  <p>District Vocational Service</p>
                </div>
              </div>
              <div className="card leader">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/rotarystory/arini-ghosh.jpg"
                  alt="Rtn. Arini Ghosh"
                  width={140}
                  height={160}
                  loading="lazy"
                  style={{ objectPosition: "50% 15%" }}
                />
                <div>
                  <p className="role">CLUB PRESIDENT</p>
                  <h3>Rtn. Arini Ghosh</h3>
                  <p>Rotary Bangalore Social</p>
                </div>
              </div>
              <div className="card leader">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/rotarystory/raghu-bannur.jpg"
                  alt="Rtn. Raghu Bannur"
                  width={140}
                  height={160}
                  loading="lazy"
                  style={{ objectPosition: "50% 15%" }}
                />
                <div>
                  <p className="role">CLUB SECRETARY</p>
                  <h3>Rtn. Raghu Bannur</h3>
                  <p>Rotary Bangalore Social</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ftr on-light">
        <div className="wrap">
          <div className="cols">
            <div className="lead-club">
              <small>LEAD CLUB</small>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/rbs-logo.jpg"
                alt="Rotary Bangalore Social"
                className="logo-s"
                width={210}
                height={76}
                loading="lazy"
              />
            </div>
            <p className="by">
              Coaching program delivered by <b>YGB Club</b> &middot; Chinmay
              Ananda, Founder &middot;{" "}
              <a href="mailto:ceo@ygbclub.com">ceo@ygbclub.com</a>
            </p>
          </div>
          <p className="copy">
            &copy; 2026 Rotary Bangalore Social.
          </p>
        </div>
      </footer>
    </div>
  );
}
