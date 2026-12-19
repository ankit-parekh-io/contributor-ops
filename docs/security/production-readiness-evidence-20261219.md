# Production readiness progress — 19 December 2026

Baseline commit: `91e32c03f7910b886c47a324d6ee9b38009de711`.
GitHub Actions remains repository-disabled. The four earlier workflows on this
baseline (CI, CodeQL, Pages, hosted API migration security) completed successfully
before the disable policy was saved. New validation runs are local only.

## P1 — staging database (verified subset)

- Designated project `tckrlgsercznivfayffb`, originally inactive, restored to
  ACTIVE_HEALTHY; no new project or paid resources provisioned.
- Initial inventory: migrations 001–004, 20 public tables, every table RLS
  enabled, zero application rows reported.
- Applied committed migration 005; inventory confirmed all five migrations
  including version `20261219154843`.
- Verified effective client TRUNCATE privileges: 0 of 20 tables.
- Executed committed 003/004 contract in a single rollback-only transaction
  with two synthetic auth fixtures: OAuth identity uniqueness, owner state,
  service-only privileges, forbidden client subscription mutation, restricted
  trigger execution, and profile/subscription provisioning checks passed.
- Executed 005 contract including a temporary future table and rollback.
  Independent cleanup query confirmed zero auth/profile/subscription fixture
  records and no future test table remained.
- Pre-migration advisor inventory: six INFO default-deny server-only RLS
  tables; zero health findings. No policies were added or weakened.
- These SQL checks are not actual authenticated browser OAuth, live PostgREST
  sessions, or end-to-end HTTP tenant isolation. Hosted acceptance remains HOLD.

## P2/P3 — local application and public site

- Public website route code-splitting: initial main minified JS 599.75 kB to
  315.65 kB (~47% smaller); route loading status and recovery on chunk failure.
  Docs article renderer now loads separately. This is output size, not an
  observed real-network latency improvement.
- Headless Chromium browser smoke: 23 public routes including unknown route,
  at 1366x768, 390x844 and 320x640, plus demo completion and restart at every
  size: 75 checks, zero failures. All non-loopback requests blocked. No real
  contribution or account action was performed.
- 62 API tests and 11 staging harness tests passed; TypeScript checks, all
  builds, site and growth gates passed locally.
- Actual browser accessibility audit, live discovery, profile publication and
  deployed multi-user workflow remain unverified.

## P4 — operational engineering

- Separate database readiness probe, 3-second abort timeout and coalesced
  cached requests; verified 200 healthy mock and 503 unavailable mock paths.
- Graceful SIGTERM/SIGINT shutdown path; bounded 15-second drain.
- Documented local-only acceptance, monitoring, backup and rollback gates in
  [production operations](./production-operations.md).
- No externally deployed monitoring or restore/rollback rehearsal yet.

## P5 — certification decision

HOLD. A first-party HTTPS staging origin/deployment, two real accounts, OAuth
negative scenarios, live issue discovery and hosted workflow evidence, accessibility
audit, operational monitoring, backup/restore and rollback evidence remain required.
Do not re-enable Actions, scheduled jobs, GitHub writes or payment features.
