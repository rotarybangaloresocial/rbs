"use client";

import Link from "next/link";
import { MouseEvent, useState } from "react";

export function OldSareesHeader() {
  const [open, setOpen] = useState(false);

  function scrollToTop(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <header className="hdr">
      <div className="hdr-ribbon" aria-hidden="true" />
      <div className="wrap">
        <a
          href="#top"
          className="logos logo-link"
          onClick={scrollToTop}
          aria-label="Back to top — Old Sarees. New Stories."
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/rbs-logo.jpg"
            alt="Rotary Bangalore Social"
            className="logo-rbs"
            width={130}
            height={46}
          />
          <span className="divider" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/old-sarees-new-stories/falcons-logo.png"
            alt="Rotary District 3191 Falcons"
            className="logo-falcons"
            width={125}
            height={70}
          />
          <span className="divider" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/rotarystory/create-lasting-impact.jpg"
            alt="Rotary theme: Create Lasting Impact"
            className="logo-impact"
            width={42}
            height={42}
          />
        </a>

        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="os-nav"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          className={`nav${open ? " open" : ""}`}
          id="os-nav"
          aria-label="Page sections"
        >
          <ul>
            <li>
              <a href="#support" onClick={() => setOpen(false)}>
                Why Join
              </a>
            </li>
            <li>
              <a href="#club-levels" onClick={() => setOpen(false)}>
                Club Levels
              </a>
            </li>
            <li>
              <a href="#saree-guidelines" onClick={() => setOpen(false)}>
                Saree Guide
              </a>
            </li>
            <li>
              <a href="#how-it-works" onClick={() => setOpen(false)}>
                How It Works
              </a>
            </li>
            <li>
              <a href="#flyers" onClick={() => setOpen(false)}>
                Flyers
              </a>
            </li>
            <li>
              <a href="#contact" onClick={() => setOpen(false)}>
                Contact
              </a>
            </li>
            <li>
              <Link href="/" onClick={() => setOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <a
                href="#how-it-works"
                className="btn btn-maroon"
                onClick={() => setOpen(false)}
              >
                Participate
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
