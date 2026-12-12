"use client";

import Link from "next/link";
import { MouseEvent, useState } from "react";

const ZOOM_REGISTER_URL =
  "https://us06web.zoom.us/meeting/register/Ssg25XJkSR-N53i9wlffDA#/registration";

export function LightsOfFriendshipHeader() {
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
          aria-label="Back to top — Rotary & ICC Executive Council"
          onClick={handleLogoClick}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/lights-of-friendship/icc-logo.png"
            alt="Rotary International and Intercountry Committees Executive Council"
            className="logo-icc"
            width={240}
            height={46}
          />
        </a>

        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="lof-nav"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          className={`nav${open ? " open" : ""}`}
          id="lof-nav"
          aria-label="Event sections"
        >
          <ul>
            <li>
              <a href="#about" onClick={() => setOpen(false)}>
                About
              </a>
            </li>
            <li>
              <a href="#schedule" onClick={() => setOpen(false)}>
                Schedule &amp; Register
              </a>
            </li>
            <li>
              <a href="#leadership" onClick={() => setOpen(false)}>
                Chairs
              </a>
            </li>
            <li>
              <a href="#last-year" onClick={() => setOpen(false)}>
                2025 Recap
              </a>
            </li>
            <li>
              <Link
                href="/"
                className="btn btn-outline-navy"
                onClick={() => setOpen(false)}
              >
                Main Page
              </Link>
            </li>
            <li>
              <a
                href={ZOOM_REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/rbs-logo.jpg"
            alt="Rotary Bangalore Social"
            className="logo-rbs"
            width={150}
            height={50}
          />
        </a>
      </div>
    </header>
  );
}
