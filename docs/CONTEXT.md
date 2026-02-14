# Context (Single Source of Truth)

## Product
Flooring company application with two capabilities:
1. Measure rooms from photos and compute area/perimeter/waste-adjusted totals.
2. Visualize flooring materials in the captured room and save render favorites.

## Constraints
- Free-tier only.
- Deployable on Vercel (services/functions) and Neon (Postgres).
- No AWS, Redis, or external queues.
- Async processing uses Vercel route handlers plus DB status polling.

## Monorepo
- `apps/web`: Next.js App Router app, route handlers API, auth, UI.
- `apps/mobile`: Expo Router app for capture + measure flow.
- `packages/shared`: Domain types, Zod schemas, pure logic.
- `packages/ui`: Shared UI primitives.
- `packages/config`: Shared lint/ts config presets.
- `prisma`: Prisma schema and seed.

## Deployment Model
- Web/API deployed on Vercel.
- Database on Neon Postgres.
- Optional file storage abstraction supports local/public provider and Vercel Blob provider later.

## V1 Scope
### Measure Mode
- Create project.
- Create room.
- Upload capture photo.
- Calibrate via preset or manual reference.
- Draw floor polygon.
- Compute area/perimeter + waste presets.
- Versioned plans.

### Visualize Mode
- Manual floor mask brush (v1 simplified polygon mask persisted).
- Material texture preview (fast client-side simulation).
- HQ render simulated server-side asynchronously.
- Save favorite renders.

## Quality Gates
- `pnpm install`
- `pnpm build`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- CI on GitHub Actions enforces gates.
