# AGENTS.md

## Engineering Workflow Rules
- Single source of truth: `docs/CONTEXT.md`.
- Follow delivery hierarchy: Slices -> Epics -> Stories.
- Every story must run loop: Implement -> Lint -> Typecheck -> Test -> Self-review.
- Keep all code strict TypeScript with shared runtime validation.
- Use ADRs for architecture decisions and update when decisions change.
- No paid services or infrastructure outside Vercel + Neon free tiers.
- Async jobs must use Vercel-compatible background handler/status-polling patterns.
- No separate backend server; only Next.js route handlers.
- Require tests for pure measurement and visualization logic changes.
- Do not merge without green CI (`build`, `lint`, `typecheck`, `test`).
