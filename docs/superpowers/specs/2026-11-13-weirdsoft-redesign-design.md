# WEIRDSOFT site redesign — design

Date: 2026-11-13

> **Update 2026-11-13:** Focus changed. WEIRDSOFT is a software studio doing
> web development, software development and Discord development. The home page
> leads with a "What we do" services section (`services` in
> `src/content/site.ts`); own products are shown after it as proof. "No
> client work" copy was removed. Still no pricing.

> **Update 2026-11-29:** Look changed to design idea #11 ("one big sentence"):
> white page, Plus Jakarta Sans, hand-drawn orange accent (Caveat font + SVG
> underline), centered hero. Added a blog: MDX posts in `src/content/blog/*.mdx`
> exporting `metadata` {title, description, date}, read by
> `src/content/posts.ts`, routes `/blog` and `/blog/[slug]`. Domain is
> weirdsoft.co.uk; sitemap.xml and robots.txt added. Email assumed
> hello@weirdsoft.co.uk (unconfirmed).

## Goal

Replace the current dark, brutalist "web agency" site with a minimal, light
company site. WEIRDSOFT does not sell services or websites. The site exists so
people can see the company is real and find its products.

Success: a visitor understands in one screen who WEIRDSOFT is, what it makes,
and how to reach it. Nothing on the site is invented (no fake quotes, prices,
team names, or stats).

## Decisions (from the user)

- Look: light and calm. Off-white page, near-black text, one accent color,
  sentence case, soft corners, generous space.
- Structure: a few pages, not one long page.
- No pricing. No agency/services content.
- Products: two separate products, shown as two cards.
  - Custom Commands — https://ccbot.app — "#1 Discord bot for making Custom
    Commands". No-code command builder for Discord. Free plan.
  - Makeown — https://makeown.cc — "Create unlimited custom commands for your
    Discord server. Send text responses, drop rich embeds, give or remove
    roles — all from a simple dashboard." "Trusted by 23,000+".
- UI library: Base UI (`@base-ui/react`, v1.9.0), unstyled, styled with
  Tailwind v4 into our own design system.

## Facts kept from the old site

London, UK. Est. 2022. Email hello@weirdsoft.io. Legal name WEIRDSOFT LTD.
Social links stay as `#` until real URLs are given.

Dropped: "50+ projects", "100% CSAT", "3yr retention", both testimonials —
they describe agency work that the company does not do.

## Pages

| Route       | Content |
|-------------|---------|
| `/`         | Hero (one line on who we are), product cards, short about strip with facts, contact strip |
| `/products` | One section per product: name, tagline, what it does (3–4 points), link out |
| `/about`    | Short story, facts list (location, founded, focus), FAQ accordion |
| `/contact`  | Email, product support links, socials. No form (no backend needed) |
| `/privacy`  | Short plain privacy notice for this site |
| `/terms`    | Short plain terms for this site |

Each page sets its own `metadata` (title + description). Shared header and
footer live in the root layout.

## Design system

### Tokens (`src/app/globals.css`, Tailwind v4 `@theme`)

- Colors: `bg` #FAFAF7, `surface` #FFFFFF, `ink` #111111, `muted` #5C5C58,
  `line` #E6E6E1, `accent` #C93A10 (passes AA on `bg` for text).
- Fonts via `next/font/google`: Instrument Sans (body and headings),
  Instrument Serif italic (one accent word in large headings).
- Type scale: sm / base / lg / xl / 2xl / display (fluid with `clamp`).
- Radius: sm 6px, md 10px, lg 16px, full.
- Spacing: Tailwind default scale; one `container` width (72rem) and one
  section padding.
- Motion: one ease and one duration; respects `prefers-reduced-motion`.
- Light mode only. Dark mode is out of scope.

### Components (`src/components/ui/`)

Built on Base UI where Base UI has the part; plain elements otherwise.

| Component | Base | Purpose |
|-----------|------|---------|
| `Button`  | `@base-ui/react/button` (renders `<a>` via `render` for links) | primary (ink), secondary (outline), ghost |
| `Card`    | `<article>` | product card shell |
| `Badge`   | `<span>` | small labels ("Discord", "Free plan") |
| `Container` | `<div>` | page width + side padding |
| `Accordion` | `@base-ui/react/accordion` | FAQ on `/about` |
| `MobileNav` | `@base-ui/react/dialog` | menu sheet on small screens |
| `Separator` | `@base-ui/react/separator` | thin rules |

Site parts (`src/components/`): `SiteHeader`, `SiteFooter`, `ProductCard`.

### Content

All copy, links and facts live in `src/content/site.ts`. Pages import from it.
Editing text never needs a code change.

## Removed

`Navbar.tsx`, `Footer.tsx`, `sections/*`, `ui/ServiceCard.tsx`, old
`ui/Button.tsx`, the old token set, ticker/noise/grid CSS. `page.tsx` stops
being a client component.

## Accessibility

Semantic landmarks, one `h1` per page, visible focus ring in `accent`,
AA contrast, Base UI handles keyboard and ARIA for dialog and accordion,
external links marked with an icon and `rel="noopener"`.

## Testing

- `bun run build` passes (type check + static render of every route).
- `bun run lint` (Biome) passes.
- Manual check in the browser: each route renders, mobile menu opens/closes
  with keyboard, accordion works, no horizontal scroll at 375px.

## Out of scope

Dark mode, contact form, blog, analytics, per-product detail pages,
CMS.
