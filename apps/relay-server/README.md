# `@kiyahub/relay-server`

Self-hosted Cloudflare Workers + Durable Objects WebSocket relay for linking **KiyaBot Desktop** and **KiyaBot Mobile**.

- Ephemeral room relay (zero message persistence)
- Per-room SHA-256 hashed pairing token
- Optional `RELAY_ADMIN_KEY` secret to restrict room creation

```bash
npx wrangler login
npx wrangler deploy --config apps/relay-server/wrangler.jsonc
```

Full Persian & English documentation: [`docs/cloudflare-remote-server.md`](../../docs/cloudflare-remote-server.md)
