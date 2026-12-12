"use client";

export function UnfoldTopButton({ className = "btn btn-maroon" }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      &uarr; Unfold Back to Top
    </button>
  );
}
