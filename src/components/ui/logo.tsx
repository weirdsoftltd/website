/* WEIRDSOFT wordmark: "weirdsoft" with the hand-drawn orange line under "soft".
   Size it with font-size (text-lg, text-xl...). Icons: src/app/icon.png */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block font-extrabold tracking-[-0.055em] ${className}`}
    >
      weird
      <span className="relative">
        soft
        <svg
          aria-hidden="true"
          viewBox="0 0 300 28"
          preserveAspectRatio="none"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          className="absolute -right-[2%] -bottom-[0.22em] h-[0.24em] w-[104%] text-accent"
        >
          <path d="M4 18C60 6 120 6 160 14S250 24 296 8" />
        </svg>
      </span>
    </span>
  );
}
