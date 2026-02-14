# Architecture

## Runtime
- Next.js route handlers serve API and background-compatible async simulation.
- Prisma connects to Neon Postgres.
- NextAuth credentials for v1 auth.

## Async Strategy (No Queue)
1. POST `/api/visualizations` creates `pending` job.
2. Client polls GET `/api/visualizations/{id}/status`.
3. Poll endpoint transitions state using elapsed timestamps:
   - `pending` -> `processing`
   - `processing` -> `complete` and writes `outputUrl`.

This pattern is Vercel-compatible and queue-free.

## Storage Abstraction
- `StorageService` interface with local implementation now.
- Provider selected via env.
- Future Vercel Blob/S3 implementation can be swapped without API changes.

## Data Access
- Shared Zod contracts in `packages/shared`.
- Server validates request payloads and maps to Prisma models.

## Observability
- Include `requestId` and status fields on async jobs.
- Structured JSON responses for easier client polling and debugging.
