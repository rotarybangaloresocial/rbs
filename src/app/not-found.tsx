import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0B2340",
        color: "#FFFFFF",
        fontFamily: "'Inter', system-ui, sans-serif",
        padding: "24px",
        textAlign: "center",
      }}
    >
      <div>
        <p
          style={{
            fontSize: "0.8rem",
            fontWeight: 600,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#F2B33D",
            marginBottom: "10px",
          }}
        >
          Page Not Found
        </p>
        <h1
          style={{
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
            fontSize: "clamp(2rem, 6vw, 3rem)",
            marginBottom: "18px",
          }}
        >
          Rotary Story
        </h1>
        <Link
          href="/rotarystory/"
          style={{
            display: "inline-block",
            padding: "12px 26px",
            borderRadius: "999px",
            background: "#F2B33D",
            color: "#0B2340",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Go to Rotary Story
        </Link>
      </div>
    </main>
  );
}
