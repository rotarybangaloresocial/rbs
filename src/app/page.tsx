import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rotary Story | Rotary Bangalore Social",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootRedirectPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/rotarystory/" />
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B2340",
          color: "#FFFFFF",
          fontFamily: "var(--font-inter), system-ui, sans-serif",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <div>
          <p style={{ marginBottom: "12px", fontSize: "1rem", color: "#D5DCE6" }}>
            Redirecting to Rotary Story...
          </p>
          <a
            href="/rotarystory/"
            style={{
              display: "inline-block",
              padding: "10px 22px",
              borderRadius: "999px",
              background: "#F2B33D",
              color: "#0B2340",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Open Rotary Story
          </a>
        </div>
      </main>
    </>
  );
}
