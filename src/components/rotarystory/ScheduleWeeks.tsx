"use client";

import { useEffect, useRef } from "react";

const WEEKS = [
  {
    title: "Week 1: Mon 14 – Sun 20 December 2026",
    focus: "Focus: 30-second talks",
    rows: [
      {
        date: "Mon 14 – Sat 19 Dec",
        title: "Daily practice, 20 minutes",
        time: "6:00 AM or 8:00 PM",
        venue: "Zoom",
        pillClass: "pill pill-zoom",
      },
      {
        date: "Sun 20 Dec",
        title: "Impact Practice Room",
        time: "6:30 – 7:15 AM (45 minutes)",
        venue: "Zoom",
        pillClass: "pill pill-zoom",
      },
    ],
  },
  {
    title: "Week 2: Mon 21 – Sun 27 December 2026",
    focus: "Focus: 1- and 2-minute talks",
    rows: [
      {
        date: "Mon 21 – Sat 26 Dec",
        title: "Daily practice, 20 minutes",
        time: "6:00 AM or 8:00 PM",
        venue: "Zoom",
        pillClass: "pill pill-zoom",
      },
      {
        date: "Sun 27 Dec",
        title: "Impact Practice Room, in person, 90 minutes",
        time: "Time to be confirmed: 10:30 AM – 12:00 PM or 5:00 – 6:30 PM",
        venue: "Koramangala Club",
        pillClass: "pill pill-club",
      },
    ],
  },
  {
    title: "Week 3: Mon 28 December 2026 – Sun 3 January 2027",
    focus: "Focus: 1- and 2-minute talks",
    rows: [
      {
        date: "Mon 28 Dec – Sat 2 Jan",
        title: "Daily practice, 20 minutes",
        time: "6:00 AM or 8:00 PM",
        venue: "Zoom",
        pillClass: "pill pill-zoom",
      },
      {
        date: "Sun 3 Jan",
        title: "Impact Practice Room",
        time: "6:30 – 7:15 AM (45 minutes)",
        venue: "Zoom",
        pillClass: "pill pill-zoom",
      },
    ],
  },
  {
    title: "Week 4: Mon 4 – Sun 10 January 2027",
    focus: "Focus: 5-minute talk",
    rows: [
      {
        date: "Mon 4 – Sat 9 Jan",
        title: "Daily practice, 20 minutes",
        time: "6:00 AM or 8:00 PM",
        venue: "Zoom",
        pillClass: "pill pill-zoom",
      },
      {
        date: "Sun 10 Jan",
        title: "Impact Practice Room, in person, 90 minutes",
        time: "Time to be confirmed: 10:30 AM – 12:00 PM or 5:00 – 6:30 PM",
        venue: "Koramangala Club",
        pillClass: "pill pill-club",
      },
    ],
  },
];

export function ScheduleWeeks() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const mq = window.matchMedia("(min-width: 768px)");

    const syncDesktopOpen = () => {
      const detailsList = el.querySelectorAll<HTMLDetailsElement>("details.week");
      detailsList.forEach((d) => {
        if (mq.matches) {
          d.open = true;
        }
      });
    };

    const preventDesktopCollapse = (e: Event) => {
      if (mq.matches) {
        e.preventDefault();
      }
    };

    const summaries = el.querySelectorAll("details.week > summary");
    summaries.forEach((s) => s.addEventListener("click", preventDesktopCollapse));
    mq.addEventListener("change", syncDesktopOpen);
    syncDesktopOpen();

    return () => {
      summaries.forEach((s) =>
        s.removeEventListener("click", preventDesktopCollapse)
      );
      mq.removeEventListener("change", syncDesktopOpen);
    };
  }, []);

  return (
    <div ref={containerRef}>
      {WEEKS.map((week) => (
        <details key={week.title} className="week" open>
          <summary>
            <div>
              <h3>{week.title}</h3>
              <span className="focus">{week.focus}</span>
            </div>
          </summary>
          <ul className="rows">
            {week.rows.map((row) => (
              <li key={`${week.title}-${row.date}`}>
                <span className="d">{row.date}</span>
                <span>{row.title}</span>
                <span className="t">{row.time}</span>
                <span className={row.pillClass}>{row.venue}</span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
