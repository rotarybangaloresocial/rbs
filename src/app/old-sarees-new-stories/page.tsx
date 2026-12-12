import type { Metadata } from "next";
import "./old-sarees.css";
import { OldSareesHeader } from "@/components/old-sarees/OldSareesHeader";
import { SareeScrollCanvas3D } from "@/components/old-sarees/SareeScrollCanvas3D";
import { UnfoldTopButton } from "@/components/old-sarees/UnfoldTopButton";

export const metadata: Metadata = {
  title:
    "Old Sarees. New Stories. | Joint Club Saree Drive | Rotary Bangalore Social",
  description:
    "Scroll through the unfolding 3D saree canvas that transforms into a stitched handmade bag as you explore the Old Sarees. New Stories. joint club project.",
};

export default function OldSareesNewStoriesPage() {
  return (
    <div className="os-page" id="top">
      <SareeScrollCanvas3D />
      <OldSareesHeader />

      <main>
        {/* 1. Hero directly over the Unfolding 3D Saree Canvas */}
        <section className="hero">
          <div className="wrap">
            <div className="hero-grid">
              <div className="hero-card">
                <span className="kicker-line">
                  Joint Club Project &middot; First Tranche &middot; Saree Drive
                </span>
                <h1>
                  Old Sarees.
                  <span>New Stories.</span>
                </h1>
                <p className="hero-quote">
                  The saree you no longer wear still has a story to tell.
                </p>
                <p className="hero-copy">
                  Rescued girls and women stitch donated sarees into beautiful
                  handmade bags.{" "}
                  <strong>
                    Every saree means work, income and a fresh start.
                  </strong>
                </p>
                <p className="hero-note">
                  Their biggest challenge has been the lack of a steady saree
                  supply. A regular flow from clubs turns this into a
                  sustainable, scalable livelihood — not one-time charity.
                </p>

                <div className="cta-row">
                  <a href="#club-levels" className="btn btn-maroon">
                    Choose Club Level
                  </a>
                  <a href="#how-it-works" className="btn btn-teal">
                    How It Works
                  </a>
                  <a href="#saree-guidelines" className="btn btn-outline">
                    Saree Guidelines
                  </a>
                </div>
              </div>

              <div className="hero-pleat-window">
                <p className="scroll-hint">
                  Move cursor &amp; scroll to fold the saree into a bag &darr;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Stats Ribbon */}
        <section className="stats-band" aria-label="Initiative milestones">
          <div className="wrap">
            <div className="stats-grid">
              <div className="stat-item">
                <p className="stat-num">30+</p>
                <p className="stat-label">clubs on board</p>
              </div>
              <div className="stat-item">
                <p className="stat-num">300</p>
                <p className="stat-label">🎄 sarees by Christmas (First Tranche)</p>
              </div>
            </div>
          </div>
        </section>

        <div className="welcome-strip">
          Rotary, Rotaract &amp; Interact clubs across 3 districts, and an
          international club. <strong>All are welcome!</strong> &middot; Lead
          Club: <strong>Rotary Bangalore Social</strong>
        </div>

        {/* 3. Three Ways to Support & Why Join */}
        <section className="sec" id="support">
          <div className="wrap">
            <div className="split-grid">
              <div className="flow-block">
                <div>
                  <span className="sec-kicker">How You Can Help</span>
                  <h2>Three Ways to Support</h2>
                  <p className="panel-lead">
                    Our goal is a steady, self-sustaining livelihood where the
                    work pays reliably and scales to train more women.
                  </p>
                  <ul className="support-list">
                    <li className="support-item">
                      <strong>1. Saree Donations</strong>
                      <span>
                        Provide a steady flow of good sarees so the women always
                        have quality fabric to work with.
                      </span>
                    </li>
                    <li className="support-item">
                      <strong>2. Marketing &amp; Buying Bags</strong>
                      <span>
                        Help the stitched bags reach buyers so every artisan&apos;s
                        craft translates into regular income.
                      </span>
                    </li>
                    <li className="support-item">
                      <strong>3. More Sewing Machines</strong>
                      <span>
                        Contribute towards sewing machines so more rescued girls
                        can be trained and earn.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flow-block">
                <div>
                  <span className="sec-kicker">Rotary Impact</span>
                  <h2>Why Your Club Should Join</h2>
                  <p className="panel-lead">
                    Participation aligns directly with three key Rotary service
                    and club recognition goals:
                  </p>
                  <ul className="check-list">
                    <li>
                      <span className="check-dot" aria-hidden="true">
                        ✓
                      </span>
                      <span>
                        <strong>Club Service:</strong> Counts as a joint club
                        project.
                      </span>
                    </li>
                    <li>
                      <span className="check-dot" aria-hidden="true">
                        ✓
                      </span>
                      <span>
                        <strong>Women&apos;s Empowerment:</strong> Direct skill
                        building, dignity, and livelihood support.
                      </span>
                    </li>
                    <li>
                      <span className="check-dot" aria-hidden="true">
                        ✓
                      </span>
                      <span>
                        <strong>Public Image:</strong> Meaningful community
                        visibility for your club.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="stitch-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/old-sarees-new-stories/stitch-story.jpg"
                    alt="Women artisans sewing bags from donated sarees"
                    width={640}
                    height={260}
                    loading="lazy"
                  />
                  <p className="stitch-cap">
                    Every stitch is a step towards independence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. First Tranche: Club Levels */}
        <section className="sec" id="club-levels">
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-kicker">First Tranche</span>
              <h2 className="sec-title">Choose Your Club&apos;s Level</h2>
              <p className="sec-sub">
                Pledge sarees together with a contribution towards a sewing
                machine to help hit our 300-saree target by Christmas.
              </p>
            </div>

            <div className="tiers-grid">
              <article className="tier-item">
                <p className="tier-label teal">🤝 Supporting Club</p>
                <p className="tier-sarees">1+</p>
                <p className="tier-sarees-sub">saree (minimum)</p>
                <p className="tier-plus">+</p>
                <p className="tier-amount teal">₹1,000</p>
              </article>

              <article className="tier-item">
                <p className="tier-label gold">🌟 Partner Club</p>
                <p className="tier-sarees">10+</p>
                <p className="tier-sarees-sub">sarees</p>
                <p className="tier-plus">+</p>
                <p className="tier-amount gold">₹2,000</p>
              </article>

              <article className="tier-item">
                <p className="tier-label maroon">🏆 Champion Club</p>
                <p className="tier-sarees">20+</p>
                <p className="tier-sarees-sub">sarees</p>
                <p className="tier-plus">+</p>
                <p className="tier-amount maroon">₹3,000</p>
              </article>
            </div>

            <p className="tier-note">
              More sarees are always welcome. Contributions go towards a sewing
              machine.
            </p>
          </div>
        </section>

        {/* 5. What Makes a Good Saree + First Tranche Roadmap */}
        <section className="sec" id="saree-guidelines">
          <div className="wrap">
            <div className="split-grid">
              <div className="flow-block">
                <div>
                  <span className="sec-kicker">Quality Checklist</span>
                  <h2>What Makes a Good Saree?</h2>
                  <p className="panel-lead">
                    The better the saree, the better the finished bag — and the
                    easier it is to sell.
                  </p>
                  <ul className="check-list">
                    <li>
                      <span className="check-dot" aria-hidden="true">
                        ✓
                      </span>
                      <span>
                        <strong>Good-quality fabric in good condition.</strong>{" "}
                        A small stain, tear or frayed edge is fine, as long as
                        most of the saree is still strong.
                      </span>
                    </li>
                    <li>
                      <span className="check-dot" aria-hidden="true">
                        ✓
                      </span>
                      <span>
                        <strong>Picture it as a bag.</strong> If you can imagine
                        a beautiful new bag made from it and would carry it
                        yourself, give it.
                      </span>
                    </li>
                    <li>
                      <span className="check-dot" aria-hidden="true">
                        ✓
                      </span>
                      <span>
                        <strong>Please wash before giving</strong> and avoid
                        sarees that are faded, thin, brittle or badly torn.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flow-block">
                <div>
                  <span className="sec-kicker">Collection Schedule</span>
                  <h2>Next Steps &amp; Milestones</h2>
                  <p className="panel-lead">
                    Simple timeline for participating Rotary, Rotaract &amp;
                    Interact clubs:
                  </p>
                  <ul className="timeline-list">
                    <li className="timeline-item">
                      <span className="timeline-tag">Now</span>
                      <span className="timeline-text">
                        Participating clubs pledge their commitment and nominate
                        a club coordinator.
                      </span>
                    </li>
                    <li className="timeline-item">
                      <span className="timeline-tag">Group Poll</span>
                      <span className="timeline-text">
                        Each club shares its chosen tier and estimated saree
                        count in the group poll.
                      </span>
                    </li>
                    <li className="timeline-item">
                      <span className="timeline-tag">12 December</span>
                      <span className="timeline-text">
                        First Tranche saree collection handover at the Peace
                        Symposium.
                      </span>
                    </li>
                    <li className="timeline-item">
                      <span className="timeline-tag">By Christmas</span>
                      <span className="timeline-text">
                        Collective First Tranche milestone of{" "}
                        <strong>300 sarees</strong>.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. How It Works — Action Steps for Clubs & Donors */}
        <section className="sec" id="how-it-works">
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-kicker">Step-by-Step Guide</span>
              <h2 className="sec-title">How Clubs Participate</h2>
              <p className="sec-sub">
                From nominating a Project Coordinator to labelled handover and
                serial confirmation.
              </p>
            </div>

            <div className="wa-line">
              <span className="wa-kicker">Join the WhatsApp Group</span>
              <span className="wa-name">Old Sarees New Stories – D3191</span>
              <div className="wa-cta">
                <a
                  href="https://chat.whatsapp.com/J9cw8X1T4EOCPivSBCzih4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-teal"
                >
                  Join WhatsApp Group
                </a>
              </div>
            </div>

            <div className="steps-grid">
              <article className="step-item">
                <div className="step-top">
                  <span className="step-num">1.</span>
                  <h3>Nominate a Coordinator (SPOC)</h3>
                </div>
                <p>
                  Post your club coordinator&apos;s name and phone number in{" "}
                  <strong>Old Sarees New Stories – D3191</strong> and set their
                  group tag as{" "}
                  <code>Club name – SPOC, Old Sarees New Stories</code>.
                </p>
              </article>

              <article className="step-item">
                <div className="step-top">
                  <span className="step-num">2.</span>
                  <h3>Share Club Level &amp; Estimate</h3>
                </div>
                <p>
                  Answer the quick group poll with your club&apos;s level (
                  <strong>Supporting</strong>, <strong>Partner</strong>, or{" "}
                  <strong>Champion</strong>) and estimated number of sarees.
                </p>
              </article>

              <article className="step-item">
                <div className="step-top">
                  <span className="step-num">3.</span>
                  <h3>Collect Sarees from Members</h3>
                </div>
                <p>
                  Club coordinators begin gathering sarees from club members
                  following the quality checklist above.
                </p>
              </article>

              <article className="step-item">
                <div className="step-top">
                  <span className="step-num">4.</span>
                  <h3>Label Every Saree</h3>
                </div>
                <p>
                  Attach a printed or handwritten slip to each saree with club
                  name &amp; sequence number (e.g.{" "}
                  <code>Rotary Bangalore Social 1, 2, 3...</code>) plus donor
                  name and phone number.
                </p>
              </article>

              <article className="step-item">
                <div className="step-top">
                  <span className="step-num">5.</span>
                  <h3>Hand Over &amp; Confirm Serials</h3>
                </div>
                <p>
                  Bring sarees to the <strong>Peace Symposium on 12 Dec</strong>{" "}
                  (to the RBS President, a nominated President, or as
                  communicated) and post the count in the group so RBS can
                  confirm official serial numbers.
                </p>
              </article>

              <article className="step-item">
                <div className="step-top">
                  <span className="step-num">6.</span>
                  <h3>Spread the Word</h3>
                </div>
                <p>
                  Share this initiative and flyers below across your club
                  members so every club helps reach the 300-saree target.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 7. Dedicated Official Flyers Section */}
        <section className="sec" id="flyers">
          <div className="wrap">
            <div className="sec-head">
              <h2 className="sec-title">Project Flyers to Share</h2>
            </div>

            <div className="flyers-grid">
              <div className="flyer-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/old-sarees-new-stories/poster.jpg"
                  alt="Old Sarees. New Stories. — Joint Club Initiative Saree Collection Drive flyer"
                  width={819}
                  height={1024}
                  loading="lazy"
                />
                <p className="flyer-cap">Saree Collection Drive Flyer</p>
              </div>

              <div className="flyer-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/old-sarees-new-stories/poster-tranche.jpg"
                  alt="Old Sarees. New Stories. — First Tranche Club Levels and How It Works flyer"
                  width={819}
                  height={1024}
                  loading="lazy"
                />
                <p className="flyer-cap">First Tranche &middot; Club Levels Flyer</p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Finale Window: Saree Transformed into Tote Bag */}
        <section className="finale-sec" id="bag-finale">
          <div className="wrap" style={{ width: "100%" }}>
            <div className="finale-grid">
              <div className="finale-copy">
                <span className="sec-kicker">Transformation Complete</span>
                <h2>From Donated Saree to Handmade Bag</h2>
                <p>
                  Every fold along your scroll came together into one stitched
                  saree bag — built with brocade borders, sturdy silk handles,
                  and real livelihood for rescued girls and women.
                </p>
                <div className="cta-row">
                  <UnfoldTopButton className="btn btn-gold" />
                  <a href="#club-levels" className="btn btn-teal">
                    Pledge Your Club
                  </a>
                </div>
              </div>

              <div className="finale-window" aria-hidden="true" />
            </div>
          </div>
        </section>
      </main>

      <div className="motto-bar">One saree. One club. One story at a time.</div>

      {/* 9. Contact Footer with Bag Lineup Photo */}
      <footer className="contact-band" id="contact">
        <div className="wrap">
          <div className="contact-grid">
            <div className="contact-left-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/old-sarees-new-stories/saree-bags.jpg"
                alt="Handmade tote bags stitched from donated sarees"
                width={96}
                height={80}
                className="ftr-bags-badge"
                loading="lazy"
              />
              <div>
                <p className="contact-kicker">
                  For details, contact your club SPOC or
                </p>
                <p className="contact-name">Arini Ghosh</p>
                <p className="contact-role">President, Rotary Bangalore Social</p>
              </div>
            </div>

            <div className="contact-right">
              <a href="tel:+919810082221" className="contact-phone">
                +91 98100 82221
              </a>
              <p className="contact-meta">
                Lead Club: <strong>Rotary Bangalore Social</strong>
              </p>
              <p className="hashtag">#OldSareesNewStories</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
