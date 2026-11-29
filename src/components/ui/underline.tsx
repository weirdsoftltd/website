import type { ReactNode } from "react";

/* Words with the hand-drawn orange underline (hero, about heading) */
export function Underline({ children }: { children: ReactNode }) {
  return (
    <span className="relative whitespace-nowrap">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 28"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        className="absolute -bottom-3 -left-[2%] h-5 w-[104%] text-accent sm:-bottom-4 sm:h-7"
      >
        <path d="M4 18C60 6 120 6 160 14S250 24 296 8" />
      </svg>
    </span>
  );
}
