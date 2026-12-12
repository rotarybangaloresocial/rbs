"use client";

import { useState } from "react";

const POSTERS = [
  {
    id: "drive",
    label: "Saree Drive Flyer",
    src: "/images/old-sarees-new-stories/poster.jpg",
    alt: "Old Sarees. New Stories. — Joint Club Initiative Saree Collection Drive poster",
  },
  {
    id: "tranche",
    label: "First Tranche · Club Levels",
    src: "/images/old-sarees-new-stories/poster-tranche.jpg",
    alt: "Old Sarees. New Stories. — First Tranche Club Levels and How It Works poster",
  },
];

export function PosterShowcase() {
  const [active, setActive] = useState(0);
  const poster = POSTERS[active];

  return (
    <div className="poster-showcase">
      <div className="poster-tabs" role="tablist" aria-label="Official project flyers">
        {POSTERS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active === idx}
            className={`poster-tab${active === idx ? " active" : ""}`}
            onClick={() => setActive(idx)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="poster-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={poster.src}
          alt={poster.alt}
          width={819}
          height={1024}
        />
      </div>
    </div>
  );
}
