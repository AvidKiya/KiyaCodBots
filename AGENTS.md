# KiyaBot (KiyaHub) Repository Guide

This file provides anchored repository conventions linked from internal documentation.

## Non-negotiable

- Keep user data local-first (chats, workspaces, GGUF weights, and API keys stay on the user's device and Android SecureStore).
- Keep the Cloudflare Worker relay (`apps/relay-server`) fail-closed (`HTTP 503` until `RELAY_ADMIN_KEY` is configured), with role-bound SHA-256 hashed 256-bit tokens, single-device locks (`409`), rate-limit lockouts (`429`), and automatic TTL cleanup.
- Do not expose the color/palette customization mode on the public website (`apps/website/`); keep customization inside the apps.
- Maintain Team API protocol compatibility adapters while any released client in the support window speaks that protocol.
- Always preserve license and attribution notices in `LICENSE` and `NOTICE`.

## Terms

- **KiyaBot**: Flagship multi-agent orbital AI product built by **KiyaHub**.
- **KiyaHub**: Umbrella brand, public site (`https://kiyahub.pages.dev`), and organization target (`https://github.com/KiyaHub/KiyaBot`).

## Checks

Common local checks (see [docs/development-checks.md](docs/development-checks.md) for details):

- `bun run check:ui` — UI foundation debt check
- `bun run check:assets` — image asset validation
- `bun run check:doc-links` — Markdown link and anchor check
- `bun run check:ci-shards` — CI shard validation
- `bun run check:agent-context` — agent context budget check
- `bun run i18n:check` — translation catalog completeness across all 18 locales
- `bun run typecheck:node` and `bun run typecheck:renderer` — TypeScript checks
- `bun run marketplace:build:plugins -- --check` — plugin catalog freshness
- `bun run mobile:build:chart-view -- --check` — mobile chart view bundle freshness
- `bun run build` — production desktop build

## Tests

- Desktop unit tests: `bun run test:desktop` (Vitest `node` and `renderer` projects).
- Comment moderation E2E: `bun scripts/comment-moderation-e2e.ts`.
- Mobile chart view E2E: `bun run test:mobile-chart-view` (requires local Chromium/Chrome).
- Prefer running targeted test suites for the area you changed before running the full suite.

## Account Service Environment Settings

Environment settings for the optional `apps/auth-api` Cloudflare Worker are documented in `apps/auth-api/README.md` and `apps/auth-api/.env.example`. Production secrets are configured via `wrangler secret put` — never commit plaintext credentials.

## Leaseweb Servers

Hosted-server infrastructure procedures are documented under `docs/architecture/servers.md` and `docs/runbooks/`. Always confirm target environment and backup status before modifying or retiring any hosted server.

## Joined Servers

When changing IPC handlers that operate on joined remote servers, verify permission checks and remote/local isolation following `src/main/ipc/AGENTS.md`.
