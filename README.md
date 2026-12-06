# Rotary Bangalore Social — Website (`/rotarystory`)

Built with **Next.js (App Router, static export)** and **TypeScript** for deployment on **Cloudflare Pages**.

## Currently Live Page
- `/rotarystory/` — Standalone **Rotary Story** program page (matching `https://ygbclub.com/rotarystory`), featuring:
  - Rotary Bangalore Social logo (`public/images/rbs-logo.png`, from `RBS logo.png`)
  - **UPI Payment QR Code & Direct App Payment** (`₹6,000` for `Rotary Bangalore Social Trust`, RBL Bank Limited `300025112021` / IFSC `RATN0000427`, supporting paediatric heart surgery)
  - **2-Path Registration Form** connected to Google Sheets via Google Apps Script (`google-apps-script/Code.gs`)

*(The full 6-page club website files are archived safely in `archive_site/` while only `/rotarystory` is live. Visiting `/` redirects to `/rotarystory/`.)*

## Google Sheets + Apps Script Setup
See [`google-apps-script/README.md`](google-apps-script/README.md) for step-by-step instructions to deploy `google-apps-script/Code.gs` and obtain your `NEXT_PUBLIC_APPS_SCRIPT_URL`.

## Local Development & Build
```bash
npm install
npm run dev
npm run build
```

## Cloudflare Pages Deployment Settings
- **Framework preset:** `Next.js (Static HTML Export)`
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Environment variables:**
  - `NEXT_PUBLIC_APPS_SCRIPT_URL` — Deployed Google Apps Script Web App URL (`https://script.google.com/macros/s/.../exec`)
