---
title: Effective Error Boundaries in React 19
date: 2026-04-12
excerpt: Beyond the basic Error Boundary — patterns for graceful degradation and crash recovery in modern React.
---

# Effective Error Boundaries in React 19

Error boundaries catch thrown exceptions during rendering. React 19 makes them more useful with new capabilities.

## The Old Way

Class component, `componentDidCatch`, render a fallback. It works, but it's coarse — the entire subtree goes down.

```tsx
class ErrorBoundary extends React.Component {
  state = { error: null }
  static getDerivedStateFromError(error) {
    return { error }
  }
  render() {
    if (this.state.error) return <h1>Something went wrong</h1>
    return this.props.children
  }
}
```

## Granular Boundaries

Wrap individual features, not pages. A crashing comment widget shouldn't take down the article:

```tsx
<Article>
  <ErrorBoundary fallback={null}>
    <CommentSection />
  </ErrorBoundary>
</Article>
```

## Recovery Strategies

- **Retry button** — let users attempt recovery
- **Fallback data** — show stale cached data when fresh fetch fails
- **Partial degradation** — hide broken feature, show rest of page

## React 19 Improvements

The new `use(promise)` and improved SSR error handling make boundaries more predictable. Errors in server components bubble to the nearest client boundary.

Crash gracefully, not silently.
