import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rotary Bangalore Social | R.I. District 3191 · Club ID 90902",
  description:
    "Rotary Bangalore Social is a chartered club of Rotary International District 3191 in Bengaluru — where purposeful community service meets real fellowship.",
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
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700;800&family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
