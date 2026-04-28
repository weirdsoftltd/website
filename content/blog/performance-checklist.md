---
title: Designing for Performance — A Developer's Checklist
date: 2026-03-18
excerpt: A practical checklist we run through before every launch to catch performance regressions.
---

# Designing for Performance — A Developer's Checklist

Performance isn't an audit at the end. It's a design constraint from the start. This checklist catches regressions before they ship.

## Build Phase

- [ ] Bundle size budget defined in CI
- [ ] Dynamic imports for below-fold components
- [ ] Tree-shakeable imports (no `import * from 'lodash'`)
- [ ] CSS purged in production build

## Network

- [ ] Font files self-hosted or preconnected
- [ ] Critical CSS inlined
- [ ] API responses compressed and cached
- [ ] Images served in next-gen formats

## Runtime

- [ ] No render-blocking scripts above fold
- [ ] Event handlers use passive listeners where applicable
- [ ] Animations run on compositor thread (transform/opacity only)
- [ ] Long tasks identified and deferred

## Monitoring

- [ ] RUM (Real User Monitoring) active
- [ ] Core Web Vitals tracked per page
- [ ] Performance budgets alert on regression

Checklist every sprint, not every quarter.
