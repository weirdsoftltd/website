---
title: Building Performant Next.js Apps
date: 2026-04-15
excerpt: Practical tips for optimizing Next.js applications — from bundle splitting to image optimization and beyond.
---

# Building Performant Next.js Apps

Performance isn't optional. Users expect fast loads and smooth interactions. Here's what we've learned shipping production Next.js apps.

## Bundle Splitting

Next.js automatically code-splits by route. But you can go further:

- Use `dynamic` imports for heavy components below the fold
- Lazy-load libraries only needed after user interaction
- Monitor bundle size with `@next/bundle-analyzer`

```tsx
import dynamic from 'next/dynamic'

const HeavyChart = dynamic(() => import('@/components/chart'), {
  loading: () => <ChartSkeleton />,
})
```

## Image Optimization

The Next.js `Image` component handles responsive images, lazy loading, and format negotiation out of the box. Key settings:

- Set `sizes` correctly for your layout
- Use `placeholder="blur"` with `blurDataURL`
- Serve modern formats via `formats={['avif', 'webp']}`

## Caching Strategy

| Layer | Strategy |
|---|---|
| Static pages | `generateStaticParams` |
| ISR | `revalidate` based on update frequency |
| API routes | `stale-while-revalidate` headers |
| Client | React Query with stale time |

## Measuring What Matters

Track Core Web Vitals in production. Use `useReportWebVitals` or a dedicated RUM solution. Optimize for the 90th percentile, not the median.

> Performance is a feature. Ship it like one.
