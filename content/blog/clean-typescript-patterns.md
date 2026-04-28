---
title: Writing Clean TypeScript — Patterns We Use Daily
date: 2026-04-05
excerpt: TypeScript patterns that make our codebases more readable, safer, and easier to refactor.
---

# Writing Clean TypeScript — Patterns We Use Daily

TypeScript can be clean or it can be a tangled mess of generics. These patterns keep us in the first camp.

## Discriminated Unions Over Enums

Enums are nominal. Unions are structural. Prefer unions:

```ts
type Status = "idle" | "loading" | "success" | "error"
// vs
enum Status { Idle, Loading, Success, Error }
```

Unions give you exhaustiveness checking in switch statements and better autocomplete.

## Branded Types for IDs

Prevent passing the wrong ID type:

```ts
type UserId = string & { __brand: "UserId" }
type PostId = string & { __brand: "PostId" }
```

Runtime is still a string. Compile time is type-safe.

## Never Allow Implicit Any

```json
{
  "noImplicitAny": true,
  "strictNullChecks": true
}
```

These two settings prevent half our production bugs. Non-negotiable in every project.

## Extract, Don't Repeat

If a type appears in more than two places, extract it. If a utility type emerges three times, extract it. Don't over-abstract on day one, but don't let duplication calcify.
