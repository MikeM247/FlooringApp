# Flooring Company Monorepo

Production-ready free-tier monorepo for room measurement and flooring visualization.

## Stack
- pnpm workspaces + Turborepo
- Next.js App Router (web + API route handlers)
- Expo Router (mobile)
- Prisma + Neon Postgres
- NextAuth credentials + JWT
- Tailwind + shadcn-style components
- Vitest + ESLint + Prettier + strict TypeScript

## Quick Start
1. `pnpm install`
2. Copy `.env.example` to `.env`
3. `pnpm prisma:generate && pnpm prisma:push && pnpm prisma:seed`
4. `pnpm dev`

Read `docs/CONTEXT.md` first.
