# `@kiyahub/relay-server` (v2.0.0)

Zero-trust self-hosted Cloudflare Workers + Durable Objects WebSocket relay for linking **KiyaBot Desktop** and **KiyaBot Mobile**.

- **Fail-closed pairing:** returns `503` until `RELAY_ADMIN_KEY` (min 16 chars) is configured.
- **Role-bound 256-bit tokens:** separate desktop & mobile secrets, stored only as SHA-256 hashes.
- **Single-device slot lock (`409`), brute-force lockout (`429`), rate limits & TTL `alarm()` wipe.**
- **Authenticated `/status`, instant `DELETE` revocation & `POST /rotate` key rotation.**

```bash
npx wrangler login
npx wrangler secret put RELAY_ADMIN_KEY --config apps/relay-server/wrangler.jsonc
npx wrangler deploy --config apps/relay-server/wrangler.jsonc
```

Full Persian & English documentation: [`docs/cloudflare-remote-server.md`](../../docs/cloudflare-remote-server.md)
