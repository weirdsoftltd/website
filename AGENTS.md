# AGENTS.md

## Run commands

- `bun dev` — start dev server
- `bun run build` — production build
- `bun run lint` — run Biome checks (lint + format)
- `bun run format` — auto-format with Biome
- No test runner is configured. No typecheck script exists (TS only checked at build time).

## Stack

- **Runtime**: Bun (lockfile is `bun.lock`, Dockerfile uses `oven/bun`)
- **Framework**: Next.js 16 App Router, `output: "standalone"`
- **Lint/format**: Biome (no ESLint or Prettier)
- **Styling**: Tailwind CSS v4 via `@tailwindcss/postcss` — no `tailwind.config.ts`, configure via `@theme` block in `globals.css`
- **UI**: shadcn/ui with `radix-lyra` style, Phosphor icons (`@phosphor-icons/react`)
- **Animation**: `motion` (fka framer-motion), Three.js via `@react-three/fiber` + `@react-three/drei`
- **Email**: Resend (`@react-email/components`)
- **Rate limiting**: Upstash Redis (`@upstash/ratelimit`)
- **Maps**: MapLibre GL
- **Content**: Markdown blog posts in `/content/blog/`

## Architecture

- `src/app/layout.tsx` hardcodes `<html class="dark">` — the site is always dark mode
- `src/app/page.tsx` is a `"use client"` page composing Hero, Ticker, Expertise, Projects, FAQ, CTA sections
- `src/env.ts` validates `RESEND_API_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` at runtime via `@t3-oss/env-nextjs`
- Path alias: `@/*` → `./src/*`
- `cn()` helper at `src/lib/utils.ts` combines `clsx` + `tailwind-merge`

## Conventions

- No semicolons (Biome formatter)
- 2-space indent
- Use `cn()` for className merging, never raw string concatenation
- Components go in `src/components/`, shadcn/ui primitives in `src/components/ui/`
