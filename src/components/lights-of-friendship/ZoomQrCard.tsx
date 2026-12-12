"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

const ZOOM_REGISTER_URL =
  "https://us06web.zoom.us/meeting/register/Ssg25XJkSR-N53i9wlffDA#/registration";

export function ZoomQrCard() {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(ZOOM_REGISTER_URL, {
      width: 368,
      margin: 2,
      color: {
        dark: "#0B2340",
        light: "#FFFFFF",
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        // Ignore QR generation error
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="reg-card on-light">
      <div className="qr-wrap">
        {qrDataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={qrDataUrl}
            alt="Zoom Registration QR Code for Lights of Friendship 2026"
            width={184}
            height={184}
          />
        ) : (
          <div
            style={{
              width: 184,
              height: 184,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.85rem",
              color: "#4A5A70",
            }}
          >
            Generating QR...
          </div>
        )}
        <span className="qr-caption">Scan to register on Zoom</span>
      </div>

      <div className="reg-info">
        <h3>Register for Lights of Friendship</h3>
        <p>
          Scan the QR code or click below to register for the ICC Year-End
          Meeting &amp; Cultural Celebration on Tuesday, 15 December 2026. Once
          registered, Zoom will send your personal join link.
        </p>

        <div className="reg-actions">
          <a
            href={ZOOM_REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            Register Now
          </a>
        </div>
      </div>
    </div>
  );
}
