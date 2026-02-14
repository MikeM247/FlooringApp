# ADR-0003: Visualization V1

## Status
Accepted

## Decision
Use manual mask/polygon and material texture overlay transform for preview; model HQ render as async simulated server process with status polling.

## Rationale
- Queue-free async on Vercel.
- Provides upgrade seam for future AI renderer.

## Consequences
- Initial HQ output is deterministic simulation, not photoreal AI.
- API contracts include status lifecycle for forward compatibility.
