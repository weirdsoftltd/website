---
title: Rethinking State Management in 2026
date: 2026-03-05
excerpt: Why server state, URL state, and local state need different tools — and why one-size-fits-all solutions are obsolete.
---

# Rethinking State Management in 2026

The global store era is over. State management now follows a simple principle: put state where it belongs.

## Server State

Data from your API belongs in a caching layer, not a Redux store. React Query, SWR, or Apollo Client handle fetching, caching, revalidation, and optimistic updates.

```tsx
function usePosts() {
  return useQuery({
    queryKey: ['posts'],
    queryFn: () => api.getPosts(),
    staleTime: 1000 * 60 * 5, // 5 min
  })
}
```

## URL State

Filters, pagination, search queries — these belong in the URL. They survive refreshes, are shareable, and work with browser navigation.

```tsx
const searchParams = useSearchParams()
const router = useRouter()
// Read from URL, write to URL
```

## Local State

Component-specific UI state — open/close, selected item, hover — stays in `useState` or `useReducer`. No need to lift it globally.

## App State

Auth user, theme preference, websocket connection — truly global state. This is the only case for React Context or a minimal store. Keep it small.

Right tool, right place.
