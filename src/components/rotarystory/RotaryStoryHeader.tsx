"use client";

import { MouseEvent, useState } from "react";

export function RotaryStoryHeader() {
  const [open, setOpen] = useState(false);

  function handleLogoClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <header className="hdr">
      <div className="wrap">
        <a
          href="#top"
          className="logos logo-link"
          aria-label="Back to top — Rotary Story"
          onClick={handleLogoClick}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/rotarystory/rotary-district-3191.jpg"
            alt="Rotary District 3191"
            className="logo-d"
            width={120}
            height={44}
          />
          <span className="divider" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/rotarystory/create-lasting-impact.jpg"
            alt="Rotary theme: Create Lasting Impact"
            className="logo-c"
            width={76}
            height={44}
          />
        </a>

        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          className={`nav${open ? " open" : ""}`}
          id="nav"
          aria-label="Page sections"
        >
          <ul>
            <li>
              <a href="#about" onClick={() => setOpen(false)}>
                About
              </a>
            </li>
            <li>
              <a href="#program" onClick={() => setOpen(false)}>
                The program
              </a>
            </li>
            <li>
              <a href="#schedule" onClick={() => setOpen(false)}>
                Schedule
              </a>
            </li>
            <li>
              <a href="#faq" onClick={() => setOpen(false)}>
                FAQ
              </a>
            </li>
            <li>
              <a href="#leadership" onClick={() => setOpen(false)}>
                Leadership
              </a>
            </li>
            <li>
              <a
                href="#register"
                className="btn btn-navy"
                onClick={() => setOpen(false)}
              >
                Register
              </a>
            </li>
          </ul>
        </nav>

        <a
          href="#top"
          className="lead-club logo-link"
          aria-label="Back to top — Rotary Bangalore Social"
          onClick={handleLogoClick}
        >
          <small>LEAD CLUB</small>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/rbs-logo.jpg"
            alt="Rotary Bangalore Social"
            className="logo-s"
            width={165}
            height={60}
          />
        </a>
      </div>
    </header>
  );
}
