---
title: Building a Design System from Scratch
date: 2026-03-12
excerpt: Lessons learned building a design system that actually gets used by developers and designers alike.
---

# Building a Design System from Scratch

Design systems fail when they become museums — documented but unused. Here's how to build one that ships.

## Start with the Button

Every design system starts with a button. That's fine. But stop there too long and you'll over-engineer before you have real usage.

Better approach: extract patterns from real components already shipping in production.

## Token Architecture

```json
{
  "color": {
    "neutral": { "50": "#fafafa", "900": "#171717" },
    "primary": { "500": "#6366f1" }
  },
  "spacing": { "xs": "4px", "sm": "8px", "md": "16px" }
}
```

Design tokens bridge design and code. Keep them platform-agnostic in JSON, then export to CSS custom properties and TypeScript constants.

## Documentation That Ships

Documentation must be co-located with code, not in a separate tool. Storybook stories next to components. Prop tables generated from TypeScript types. Examples that render live.

## Adoption Strategy

Don't force migration. Offer the new component alongside the old one. Let teams adopt at their own pace. Celebrate conversions.

A living system beats a perfect one.
