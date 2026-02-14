# ADR-0001: Stack

## Status
Accepted

## Decision
Use Next.js App Router for web and API route handlers, Expo Router for mobile, Prisma + Neon Postgres, NextAuth credentials+JWT, and Turborepo+pnpm monorepo.

## Rationale
- Free-tier compatible.
- Single deploy target for web+API on Vercel.
- Shared TypeScript contracts across web/mobile/server.

## Consequences
- No separate backend service.
- Async work must be polling/background route based.
