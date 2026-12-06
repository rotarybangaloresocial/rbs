import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rotary Story | Learn to tell your Rotary story | Rotary Bangalore Social",
  description:
    "A 4-week storytelling program for Rotarians by Rotary Bangalore Social, Rotary District 3191, coached by YGB Club. 10 seats. Starts 14 December 2026.",
  icons: {
    icon: "/images/rbs-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
