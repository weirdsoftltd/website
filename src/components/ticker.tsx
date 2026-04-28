"use client"

import { useState } from "react"

const TICKER_ITEMS = [
  "Web Development",
  "Web App Development",
  "E-Commerce Solutions",
  "SEO & Performance",
  "Maintenance & Support",
  "UI/UX Design",
  "SaaS Platforms",
  "Headless Commerce",
]

const SEPARATOR = (
  <span
    className="inline-flex items-center justify-center shrink-0 text-white"
    aria-hidden="true"
  >
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5 0L6.12 3.88L10 5L6.12 6.12L5 10L3.88 6.12L0 5L3.88 3.88L5 0Z" />
    </svg>
  </span>
)

function TickerContent() {
  return (
    <div className="flex items-center gap-8 shrink-0 px-8" aria-hidden="true">
      {TICKER_ITEMS.map((item) => (
        <div key={item} className="flex items-center gap-8 shrink-0">
          <span className="text-sm font-semibold uppercase whitespace-nowrap shrink-0 text-secondary-foreground">
            {item}
          </span>
          {SEPARATOR}
        </div>
      ))}
    </div>
  )
}

export default function Ticker() {
  const [paused, setPaused] = useState(false)

  return (
    <section
      className="relative overflow-hidden bg-secondary"
      aria-label="Services ticker"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex ticker-animate"
        style={{ width: "max-content", animationPlayState: paused ? "paused" : "running" }}
      >
        <TickerContent />
        <TickerContent />
        <TickerContent />
        <TickerContent />
      </div>

      <ul className="sr-only">
        {TICKER_ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}
