"use client";

import { useState } from "react";

const YOUTUBE_EMBED_URL =
  "https://www.youtube-nocookie.com/embed/CaszklkOaDY?si=S4XHmjjD_KnkyvDL&autoplay=1";

export function Video2025Embed() {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="video-frame">
        <iframe
          src={YOUTUBE_EMBED_URL}
          title="Lights of Friendship 2025 — India–Italy Diwali Connect"
          width={560}
          height={315}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            border: 0,
          }}
        />
      </div>
    );
  }

  return (
    <div className="video-frame">
      <button
        type="button"
        className="video-poster-btn"
        onClick={() => setPlaying(true)}
        aria-label="Play Lights of Friendship 2025 video on YouTube"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/lights-of-friendship/video-2025-thumb.jpg"
          alt="Lights of Friendship 2025: India–Italy Diwali Connect video thumbnail"
          width={1280}
          height={720}
          className="video-poster-img"
        />
        <span className="video-poster-scrim" aria-hidden="true" />
        <span className="video-play-badge" aria-hidden="true">
          <svg viewBox="0 0 68 48" width="68" height="48">
            <path
              d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
              fill="#FF0000"
            />
            <path d="M45 24 27 14v20" fill="#FFFFFF" />
          </svg>
        </span>
        <span className="video-poster-label">
          Lights of Friendship 2025 &middot; Click to play
        </span>
      </button>
    </div>
  );
}
