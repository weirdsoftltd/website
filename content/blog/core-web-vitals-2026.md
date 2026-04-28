---
title: Optimizing Core Web Vitals in 2026
date: 2026-04-22
excerpt: A practical guide to hitting perfect Lighthouse scores with modern Next.js and real-world constraints.
---

# Optimizing Core Web Vitals in 2026

Core Web Vitals are ranking signals. More importantly, they're user experience signals. Here's our optimization playbook.

## LCP — Largest Contentful Paint

The hero image is usually the culprit. Fixes:

- Preload above-the-fold images with `<link rel="preload">`
- Use Next.js `priority` prop on `Image` components
- Serve AVIF/WebP via content negotiation
- Keep image weight under 100 KB for hero sections

## FID/INP — Interaction to Next Paint

Long tasks block the main thread. Profile with `performance.measure()` and `LongTasks` API:

- Break up heavy computations with `scheduler.yield()`
- Lazy-load third-party widgets
- Defer analytics and tracking scripts

## CLS — Cumulative Layout Shift

Reserve space for dynamic content before it loads:

```tsx
<div style={{ aspectRatio: 16 / 9 }}>
  {image && <Image src={image} fill />}
</div>
```

Font swap also causes CLS. Use `font-display: optional` for most text.

## The Baseline

Aim for 90th percentile, not median. Optimize for real users, not lab tests.
