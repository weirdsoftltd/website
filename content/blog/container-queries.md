---
title: Container Queries Are Production Ready
date: 2026-03-29
excerpt: How container queries solve the responsive component problem that media queries couldn't.
---

# Container Queries Are Production Ready

Media queries respond to the viewport. Container queries respond to the parent. That distinction changes how we build components.

## The Problem

A "card" component in a 3-column grid renders differently in a 1-column layout. With media queries, the card checks the viewport, not its container. It can't know its actual width.

## The Solution

```css
.card-container {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card {
    flex-direction: row;
  }
}
```

The card adapts to its container, not the screen. Grid, sidebar, or full-width — it always fits.

## Browser Support

Container queries are supported in all modern browsers since 2023. Safari 16.4+, Chrome 105+, Firefox 110+. No polyfill needed.

## Migration Strategy

Add container queries alongside existing media queries. Over time, shift component-level styles to `@container` and keep layout-level styles on `@media`.

Responsive components, not responsive pages.
