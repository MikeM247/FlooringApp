# Functional Requirements Specification (FRS)

## Actors
- Customer: creates projects, rooms, measurements, visualizations.
- Admin: manages material catalog and reviews outputs.

## Functional Requirements
1. Authentication
- Credentials login with JWT session.
- Role-based access: `customer`, `admin`.

2. Projects and Rooms
- Create/list projects per user.
- Create/list rooms per project.

3. Capture and Calibration
- Upload room photo capture.
- Save calibration via preset (`A4`, `credit_card`) or manual distance.

4. Plan and Measurement
- Save versioned floor polygon plan.
- Compute area and perimeter from calibrated polygon.
- Apply waste presets and produce totals.

5. Materials and Visualization
- Browse active materials.
- Create visualization job for room capture + material.
- Poll visualization status (`pending`, `processing`, `complete`).
- Save favorite renders.

## Non-Functional
- Strict TypeScript, Zod input validation.
- No external queues.
- Must run on Vercel + Neon free tier.
- Logic test coverage for measurement and visualization pipeline.
