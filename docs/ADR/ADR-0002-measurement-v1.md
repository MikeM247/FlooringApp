# ADR-0002: Measurement V1

## Status
Accepted

## Decision
Implement measurement from calibrated 2D polygon using pure geometry functions (`shoelace` area, perimeter sum) and calibration factor from known-distance reference.

## Rationale
- Deterministic and testable.
- No paid CV service required.

## Consequences
- User manually defines polygon and reference for v1.
- Future auto-detection can be layered without replacing core contracts.
