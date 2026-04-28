---
title: Why We Chose Next.js App Router
date: 2026-04-18
excerpt: A honest breakdown of Next.js App Router trade-offs after shipping five production applications.
---

# Why We Chose Next.js App Router

After five production apps, here's where App Router shines and where it still hurts.

## What Works

**Server Components** eliminate the client-side JS tax. Pages with heavy data fetching render zero bytes of JavaScript for the initial view. This is transformative for content-heavy sites.

**Nested layouts** share UI without React context or wrapper components. The server manages layout persistence across navigations.

**Streaming** means slow data queries don't block the entire page. Skeleton states render instantly, content fills in.

## What Hurts

**Search params** in server components are more verbose than they should be. Every param needs `searchParams` prop plumbing.

**Middleware** has sharp edges — matching patterns, rewriting URLs, reading cookies all require careful testing.

**React 19** ties you to a fast-moving target. Breaking changes happen.

## Verdict

Worth it. The performance gains outweigh the migration pain. But don't rewrite a working Pages Router app just because.
