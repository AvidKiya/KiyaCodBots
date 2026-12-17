/**
 * KiyaBot Hardened Remote Relay Server (v2.0.0)
 * Cloudflare Workers + Durable Objects (Zero-Trust Ephemeral WebSocket Relay)
 *
 * Security model:
 *  - Fail-closed pairing: POST /api/pair requires RELAY_ADMIN_KEY (>= 16 chars).
 *    Returns 503 if unconfigured unless ALLOW_OPEN_PAIRING === "true" is explicitly set.
 *  - Separate 256-bit role-bound tokens for desktop and mobile.
 *    Only SHA-256 hashes are persisted in Durable Object storage.
 *  - Zero message persistence: frames are forwarded directly between paired sockets.
 *  - Single-device lock per role (max 1 desktop + 1 mobile per room — blocks hijacking).
 *  - Brute-force protection: per-room auth lockout (5 failures -> 15 min 429) +
 *    per-IP rate limiting on /api/pair (10 req/min).
 *  - Authenticated status, rotation & revocation endpoints (no room enumeration).
 *  - Automatic TTL expiration & storage wipe via Durable Object alarm().
 *  - Strict frame size (256 KB) & message rate limits (30/s burst, 600/min).
 *  - Strict Origin allowlist (when ALLOWED_ORIGINS is configured) & security headers.
 *  - Preferred secret delivery via Authorization header or Sec-WebSocket-Protocol
 *    (avoids leaking tokens in query strings/access logs).
 */

interface Env {
  RELAY_ROOMS: DurableObjectNamespace;
  /** Required secret: minimum 16 characters to authorize room creation/rotation/revocation. */
  RELAY_ADMIN_KEY?: string;
  /** Comma-separated allowed browser origins, e.g. "https://kiyahub.pages.dev". */
  ALLOWED_ORIGINS?: string;
  /** Set explicitly to "true" only for temporary local dev without RELAY_ADMIN_KEY. */
  ALLOW_OPEN_PAIRING?: string;
  /** Room lifetime in hours (1..168, default 24). */
  ROOM_TTL_HOURS?: string;
}

interface StoredRoomMeta {
  desktopTokenHash: string;
  mobileTokenHash: string;
  createdAt: number;
  expiresAt: number;
  failedAttempts: number;
  lockedUntil: number;
}

interface PeerMeta {
  role: "desktop" | "mobile";
  connectedAt: number;
  msgWindowStart: number;
  msgCount: number;
  minuteWindowStart: number;
  minuteCount: number;
}

const MAX_FRAME_BYTES = 256 * 1024;
const MAX_BURST_MSGS_PER_SEC = 30;
const MAX_MSGS_PER_MINUTE = 600;
const MAX_AUTH_FAILURES = 5;
const LOCKOUT_MS = 15 * 60 * 1000;
const DEFAULT_TTL_HOURS = 24;
const MIN_ADMIN_KEY_LEN = 16;
const MIN_TOKEN_LEN = 32;
const ROOM_ID_PATTERN = /^kb_[a-zA-Z0-9_-]{16,48}$/;
const PAIR_RATE_WINDOW_MS = 60_000;
const PAIR_RATE_MAX_PER_IP = 10;

// Best-effort isolate-local limiter on /api/pair (Durable Object enforces strict per-room limits).
const pairRateBuckets = new Map<string, { start: number; count: number }>();

const BASE_SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "Cross-Origin-Resource-Policy": "same-origin",
};

function parseAllowedOrigins(env: Env): string[] {
  if (!env.ALLOWED_ORIGINS?.trim()) return [];
  return env.ALLOWED_ORIGINS.split(",")
    .map((o) => o.trim().replace(/\/+$/, ""))
    .filter(Boolean);
}

function resolveCorsHeaders(request: Request, env: Env): Record<string, string> {
  const origin = request.headers.get("Origin");
  if (!origin) return {};
  const allowlist = parseAllowedOrigins(env);
  if (allowlist.length === 0) {
    // Allow same-origin and explicit KiyaHub website origin by default when unconfigured.
    const reqOrigin = new URL(request.url).origin;
    if (origin === reqOrigin || origin === "https://kiyahub.pages.dev") {
      return {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization, x-relay-key",
        Vary: "Origin",
      };
    }
    return {};
  }
  if (allowlist.includes(origin)) {
    return {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization, x-relay-key",
      Vary: "Origin",
    };
  }
  return {};
}

function isOriginAllowed(request: Request, env: Env): boolean {
  const origin = request.headers.get("Origin");
  // Native desktop (Electron) and mobile (React Native) requests typically omit Origin.
  if (!origin) return true;
  const allowlist = parseAllowedOrigins(env);
  const reqOrigin = new URL(request.url).origin;
  if (allowlist.length === 0) {
    return origin === reqOrigin || origin === "https://kiyahub.pages.dev";
  }
  return allowlist.includes(origin);
}

function jsonResponse(body: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...BASE_SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

function randomBase64Url(bytes = 32): string {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  let binary = "";
  for (let i = 0; i < buf.length; i += 1) {
    binary += String.fromCharCode(buf[i] ?? 0);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function isPeerMeta(value: unknown): value is PeerMeta {
  return (
    typeof value === "object" &&
    value !== null &&
    "role" in value &&
    (value.role === "desktop" || value.role === "mobile") &&
    "msgWindowStart" in value &&
    typeof value.msgWindowStart === "number" &&
    "msgCount" in value &&
    typeof value.msgCount === "number" &&
    "minuteWindowStart" in value &&
    typeof value.minuteWindowStart === "number" &&
    "minuteCount" in value &&
    typeof value.minuteCount === "number"
  );
}

function isRoomTokenPayload(value: unknown): value is {
  desktopTokenHash: string;
  mobileTokenHash: string;
  expiresAt: number;
} {
  return (
    typeof value === "object" &&
    value !== null &&
    "desktopTokenHash" in value &&
    typeof value.desktopTokenHash === "string" &&
    value.desktopTokenHash.length === 64 &&
    "mobileTokenHash" in value &&
    typeof value.mobileTokenHash === "string" &&
    value.mobileTokenHash.length === 64 &&
    "expiresAt" in value &&
    typeof value.expiresAt === "number"
  );
}

async function sha256Hex(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  const encoder = new TextEncoder();
  const ab = encoder.encode(a);
  const bb = encoder.encode(b);
  const len = Math.max(ab.length, bb.length);
  let diff = ab.length ^ bb.length;
  for (let i = 0; i < len; i += 1) {
    diff |= (ab[i] ?? 0) ^ (bb[i] ?? 0);
  }
  return diff === 0;
}

function checkPairRateLimit(ip: string): boolean {
  const now = Date.now();
  if (pairRateBuckets.size > 1000) {
    for (const [k, v] of pairRateBuckets) {
      if (now - v.start > PAIR_RATE_WINDOW_MS) pairRateBuckets.delete(k);
    }
  }
  const bucket = pairRateBuckets.get(ip);
  if (!bucket || now - bucket.start > PAIR_RATE_WINDOW_MS) {
    pairRateBuckets.set(ip, { start: now, count: 1 });
    return true;
  }
  if (bucket.count >= PAIR_RATE_MAX_PER_IP) return false;
  bucket.count += 1;
  return true;
}

function extractBearerOrSubprotocolToken(
  request: Request,
  url: URL,
): {
  token: string;
  acceptedProtocol: string | null;
} {
  const authHeader = request.headers.get("Authorization");
  if (authHeader?.toLowerCase().startsWith("bearer ")) {
    return { token: authHeader.slice(7).trim(), acceptedProtocol: null };
  }

  const protoHeader = request.headers.get("Sec-WebSocket-Protocol");
  if (protoHeader) {
    const parts = protoHeader.split(",").map((p) => p.trim());
    const authPart = parts.find((p) => p.startsWith("kiyabot-auth."));
    if (authPart) {
      return {
        token: authPart.slice("kiyabot-auth.".length).trim(),
        acceptedProtocol: parts.includes("kiyabot-v1") ? "kiyabot-v1" : null,
      };
    }
  }

  // Fallback query token for clients unable to set WS headers; never echoed or logged.
  return { token: url.searchParams.get("token")?.trim() ?? "", acceptedProtocol: null };
}

function computeTtlMs(env: Env): number {
  const parsed = Number(env.ROOM_TTL_HOURS ?? DEFAULT_TTL_HOURS);
  const hours = Number.isFinite(parsed) ? Math.min(168, Math.max(1, parsed)) : DEFAULT_TTL_HOURS;
  return hours * 3_600_000;
}

function landingHtml(): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="robots" content="noindex,nofollow" />
  <title>KiyaBot Private Relay</title>
  <style>
    body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0e0e10;color:#f5f5f7;font-family:system-ui,-apple-system,sans-serif;padding:24px}
    .card{max-width:460px;width:100%;padding:28px;border-radius:20px;background:#16161a;border:1px solid rgba(255,255,255,.09);box-shadow:0 24px 60px rgba(0,0,0,.55)}
    .pill{display:inline-flex;align-items:center;gap:8px;padding:4px 12px;border-radius:999px;background:rgba(94,217,142,.12);color:#5ed98e;font-size:.74rem;font-weight:700;letter-spacing:.03em;margin-bottom:14px}
    .dot{width:7px;height:7px;border-radius:999px;background:#5ed98e}
    h1{margin:0 0 8px;font-size:1.35rem;letter-spacing:-.02em}
    p{margin:0;color:#9ea0a8;line-height:1.65;font-size:.9rem}
  </style>
</head>
<body>
  <main class="card">
    <span class="pill"><span class="dot"></span>PRIVATE RELAY · ACTIVE</span>
    <h1>KiyaBot Zero-Trust Relay</h1>
    <p>This endpoint is private and locked. All room creation, status checks, and WebSocket sessions require cryptographic authentication. Messages are never stored.</p>
  </main>
</body>
</html>`;
}

export class RelayRoom implements DurableObject {
  private readonly state: DurableObjectState;
  private meta: StoredRoomMeta | null = null;
  private loaded = false;

  constructor(state: DurableObjectState) {
    this.state = state;
  }

  private async ensureLoaded(): Promise<void> {
    if (this.loaded) return;
    this.meta = (await this.state.storage.get<StoredRoomMeta>("roomMeta")) ?? null;
    this.loaded = true;
  }

  private async persistMeta(meta: StoredRoomMeta): Promise<void> {
    this.meta = meta;
    await this.state.storage.put("roomMeta", meta);
    await this.state.storage.setAlarm(meta.expiresAt);
  }

  private closeAllSockets(code: number, reason: string): void {
    for (const sock of this.state.getWebSockets()) {
      try {
        sock.close(code, reason);
      } catch {
        // Socket may already be closed.
      }
    }
  }

  private countRoles(): { desktop: number; mobile: number } {
    let desktop = 0;
    let mobile = 0;
    for (const sock of this.state.getWebSockets()) {
      const attachment = sock.deserializeAttachment();
      const m = isPeerMeta(attachment) ? attachment : null;
      if (m?.role === "desktop") desktop += 1;
      else if (m?.role === "mobile") mobile += 1;
    }
    return { desktop, mobile };
  }

  private broadcast(payload: unknown, exclude?: WebSocket): void {
    const encoded = JSON.stringify(payload);
    for (const sock of this.state.getWebSockets()) {
      if (sock === exclude) continue;
      try {
        sock.send(encoded);
      } catch {
        // Runtime cleans up stale socket.
      }
    }
  }

  private async verifyRoleToken(
    token: string,
    expectedRole?: "desktop" | "mobile",
  ): Promise<"desktop" | "mobile" | null> {
    if (!this.meta || token.length < MIN_TOKEN_LEN) return null;
    const now = Date.now();
    if (this.meta.lockedUntil > now) return null;

    const hash = await sha256Hex(token);
    const matchesDesktop = timingSafeEqual(this.meta.desktopTokenHash, hash);
    const matchesMobile = timingSafeEqual(this.meta.mobileTokenHash, hash);

    if (expectedRole === "desktop" && matchesDesktop) return "desktop";
    if (expectedRole === "mobile" && matchesMobile) return "mobile";
    if (!expectedRole) {
      if (matchesDesktop) return "desktop";
      if (matchesMobile) return "mobile";
    }
    return null;
  }

  private async recordAuthFailure(): Promise<Response> {
    if (!this.meta) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }
    const now = Date.now();
    const failures = this.meta.failedAttempts + 1;
    const lockedUntil = failures >= MAX_AUTH_FAILURES ? now + LOCKOUT_MS : this.meta.lockedUntil;
    await this.persistMeta({
      ...this.meta,
      failedAttempts: failures >= MAX_AUTH_FAILURES ? 0 : failures,
      lockedUntil,
    });
    if (lockedUntil > now) {
      return jsonResponse({ error: "Room temporarily locked due to repeated invalid auth attempts" }, 429, {
        "Retry-After": String(Math.ceil((lockedUntil - now) / 1000)),
      });
    }
    return jsonResponse({ error: "Forbidden" }, 403);
  }

  async alarm(): Promise<void> {
    await this.ensureLoaded();
    if (!this.meta || Date.now() >= this.meta.expiresAt) {
      this.closeAllSockets(4003, "Room expired");
      this.meta = null;
      await this.state.storage.deleteAll();
      return;
    }
    await this.state.storage.setAlarm(this.meta.expiresAt);
  }

  async fetch(request: Request): Promise<Response> {
    await this.ensureLoaded();
    const url = new URL(request.url);
    const now = Date.now();

    if (this.meta && now >= this.meta.expiresAt) {
      this.closeAllSockets(4003, "Room expired");
      this.meta = null;
      await this.state.storage.deleteAll();
    }

    // Internal init from Worker after admin authorization.
    if (request.method === "POST" && url.pathname === "/init") {
      if (this.meta) {
        return jsonResponse({ error: "Room already initialized" }, 409);
      }
      const rawBody = await request.json().catch(() => null);
      if (!isRoomTokenPayload(rawBody) || rawBody.expiresAt <= now) {
        return jsonResponse({ error: "Invalid room init payload" }, 400);
      }
      await this.persistMeta({
        desktopTokenHash: rawBody.desktopTokenHash,
        mobileTokenHash: rawBody.mobileTokenHash,
        createdAt: now,
        expiresAt: rawBody.expiresAt,
        failedAttempts: 0,
        lockedUntil: 0,
      });
      return jsonResponse({ ok: true });
    }

    // Internal token rotation from Worker after admin authorization.
    if (request.method === "POST" && url.pathname === "/rotate") {
      if (!this.meta) return jsonResponse({ error: "Room not found" }, 404);
      const rawBody = await request.json().catch(() => null);
      if (!isRoomTokenPayload(rawBody) || rawBody.expiresAt <= now) {
        return jsonResponse({ error: "Invalid rotation payload" }, 400);
      }
      this.closeAllSockets(4002, "Tokens rotated");
      await this.persistMeta({
        desktopTokenHash: rawBody.desktopTokenHash,
        mobileTokenHash: rawBody.mobileTokenHash,
        createdAt: now,
        expiresAt: rawBody.expiresAt,
        failedAttempts: 0,
        lockedUntil: 0,
      });
      return jsonResponse({ ok: true });
    }

    // Authenticated room revocation (admin or desktop token verified by Worker).
    if (request.method === "DELETE" && url.pathname === "/revoke") {
      const isAdmin = request.headers.get("x-internal-admin") === "1";
      if (!isAdmin) {
        const token = request.headers.get("x-presented-token") ?? "";
        const verified = await this.verifyRoleToken(token, "desktop");
        if (!verified) return this.recordAuthFailure();
      }
      this.closeAllSockets(4001, "Room revoked");
      this.meta = null;
      await this.state.storage.deleteAll();
      return jsonResponse({ ok: true, revoked: true });
    }

    // Authenticated room status (never leaks room existence or peer count publicly).
    if (request.method === "GET" && url.pathname === "/status") {
      if (!this.meta) return jsonResponse({ error: "Unauthorized" }, 401);
      const isAdmin = request.headers.get("x-internal-admin") === "1";
      if (!isAdmin) {
        const token = request.headers.get("x-presented-token") ?? "";
        const verified = await this.verifyRoleToken(token);
        if (!verified) return this.recordAuthFailure();
      }
      return jsonResponse({
        ok: true,
        peers: this.countRoles(),
        expiresAt: this.meta.expiresAt,
      });
    }

    // WebSocket upgrade path.
    if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
      return jsonResponse({ error: "Expected WebSocket upgrade" }, 426);
    }

    if (!this.meta) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    if (this.meta.lockedUntil > now) {
      return jsonResponse({ error: "Room temporarily locked" }, 429, {
        "Retry-After": String(Math.ceil((this.meta.lockedUntil - now) / 1000)),
      });
    }

    const roleParam = url.searchParams.get("role");
    if (roleParam !== "desktop" && roleParam !== "mobile") {
      return jsonResponse({ error: "Invalid role; expected desktop or mobile" }, 400);
    }

    const { token, acceptedProtocol } = extractBearerOrSubprotocolToken(request, url);
    const verifiedRole = await this.verifyRoleToken(token, roleParam);
    if (!verifiedRole) {
      return this.recordAuthFailure();
    }

    // Single-device lock per role prevents rogue second client from hijacking an active slot.
    const activePeers = this.countRoles();
    if (activePeers[verifiedRole] >= 1) {
      return jsonResponse({ error: `Slot already occupied for role: ${verifiedRole}` }, 409);
    }

    if (this.meta.failedAttempts > 0) {
      await this.persistMeta({ ...this.meta, failedAttempts: 0, lockedUntil: 0 });
    }

    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    this.state.acceptWebSocket(server);
    server.serializeAttachment({
      role: verifiedRole,
      connectedAt: now,
      msgWindowStart: now,
      msgCount: 0,
      minuteWindowStart: now,
      minuteCount: 0,
    } satisfies PeerMeta);

    const peers = this.countRoles();
    server.send(
      JSON.stringify({
        type: "welcome",
        role: verifiedRole,
        peers,
        expiresAt: this.meta.expiresAt,
        time: now,
      }),
    );
    this.broadcast({ type: "peer_joined", role: verifiedRole, peers, time: now }, server);

    const headers = new Headers(BASE_SECURITY_HEADERS);
    if (acceptedProtocol) {
      headers.set("Sec-WebSocket-Protocol", acceptedProtocol);
    }
    return new Response(null, { status: 101, webSocket: client, headers });
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    const byteLength = typeof message === "string" ? new TextEncoder().encode(message).byteLength : message.byteLength;
    if (byteLength > MAX_FRAME_BYTES) {
      try {
        ws.close(1009, "Frame exceeds 256 KB limit");
      } catch {
        // Ignore closed socket.
      }
      return;
    }

    const now = Date.now();
    const attachment = ws.deserializeAttachment();
    const meta: PeerMeta = isPeerMeta(attachment)
      ? attachment
      : {
          role: "mobile",
          connectedAt: now,
          msgWindowStart: now,
          msgCount: 0,
          minuteWindowStart: now,
          minuteCount: 0,
        };

    if (now - meta.msgWindowStart >= 1000) {
      meta.msgWindowStart = now;
      meta.msgCount = 0;
    }
    if (now - meta.minuteWindowStart >= 60_000) {
      meta.minuteWindowStart = now;
      meta.minuteCount = 0;
    }
    meta.msgCount += 1;
    meta.minuteCount += 1;
    ws.serializeAttachment(meta);

    if (meta.msgCount > MAX_BURST_MSGS_PER_SEC || meta.minuteCount > MAX_MSGS_PER_MINUTE) {
      try {
        ws.close(1008, "Rate limit exceeded");
      } catch {
        // Ignore closed socket.
      }
      return;
    }

    if (typeof message === "string" && (message === "ping" || message === '{"type":"ping"}')) {
      ws.send(JSON.stringify({ type: "pong", time: now }));
      return;
    }

    for (const peer of this.state.getWebSockets()) {
      if (peer === ws) continue;
      try {
        peer.send(message);
      } catch {
        // Ignore closed peer.
      }
    }
  }

  async webSocketClose(ws: WebSocket): Promise<void> {
    const attachment = ws.deserializeAttachment();
    const meta = isPeerMeta(attachment) ? attachment : null;
    this.broadcast(
      {
        type: "peer_left",
        role: meta?.role ?? "unknown",
        peers: this.countRoles(),
        time: Date.now(),
      },
      ws,
    );
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const cors = resolveCorsHeaders(request, env);

    if (!isOriginAllowed(request, env)) {
      return jsonResponse({ error: "Origin not allowed" }, 403);
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: { ...BASE_SECURITY_HEADERS, ...cors } });
    }

    if (url.pathname === "/" && request.method === "GET") {
      return new Response(landingHtml(), {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
          "Content-Security-Policy":
            "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'",
          ...BASE_SECURITY_HEADERS,
        },
      });
    }

    if (url.pathname === "/health" && request.method === "GET") {
      const adminConfigured =
        typeof env.RELAY_ADMIN_KEY === "string" && env.RELAY_ADMIN_KEY.length >= MIN_ADMIN_KEY_LEN;
      return jsonResponse(
        {
          ok: true,
          service: "kiyabot-relay",
          version: "2.0.0",
          authRequired: adminConfigured || env.ALLOW_OPEN_PAIRING !== "true",
        },
        200,
        cors,
      );
    }

    const adminConfigured = typeof env.RELAY_ADMIN_KEY === "string" && env.RELAY_ADMIN_KEY.length >= MIN_ADMIN_KEY_LEN;

    const hasValidAdminKey = (): boolean => {
      if (!adminConfigured || !env.RELAY_ADMIN_KEY) return false;
      const provided = request.headers.get("x-relay-key")?.trim() ?? "";
      return provided.length > 0 && timingSafeEqual(provided, env.RELAY_ADMIN_KEY);
    };

    // Room creation — FAIL-CLOSED unless strong RELAY_ADMIN_KEY is configured (or explicit dev override).
    if (url.pathname === "/api/pair" && request.method === "POST") {
      const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
      if (!checkPairRateLimit(ip)) {
        return jsonResponse({ error: "Too many pairing requests" }, 429, {
          ...cors,
          "Retry-After": "60",
        });
      }

      if (!adminConfigured && env.ALLOW_OPEN_PAIRING !== "true") {
        return jsonResponse(
          {
            error:
              "Relay locked: set RELAY_ADMIN_KEY (min 16 chars) via `npx wrangler secret put RELAY_ADMIN_KEY` before creating rooms.",
          },
          503,
          cors,
        );
      }
      if (adminConfigured && !hasValidAdminKey()) {
        return jsonResponse({ error: "Unauthorized" }, 401, cors);
      }

      const roomId = `kb_${randomBase64Url(16)}`;
      const desktopToken = randomBase64Url(32);
      const mobileToken = randomBase64Url(32);
      const expiresAt = Date.now() + computeTtlMs(env);

      const [desktopTokenHash, mobileTokenHash] = await Promise.all([sha256Hex(desktopToken), sha256Hex(mobileToken)]);

      const stub = env.RELAY_ROOMS.get(env.RELAY_ROOMS.idFromName(roomId));
      const initRes = await stub.fetch("https://relay.internal/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ desktopTokenHash, mobileTokenHash, expiresAt }),
      });
      if (!initRes.ok) {
        return jsonResponse({ error: "Failed to initialize room" }, 500, cors);
      }

      const wsBase = url.origin.replace(/^http/, "ws");
      return jsonResponse(
        {
          ok: true,
          roomId,
          desktopToken,
          mobileToken,
          token: mobileToken,
          expiresAt,
          desktopWsUrl: `${wsBase}/ws/${roomId}?role=desktop`,
          mobileWsUrl: `${wsBase}/ws/${roomId}?role=mobile`,
          pairUri: `kiyabot://pair?relay=${encodeURIComponent(url.origin)}&room=${encodeURIComponent(roomId)}&token=${encodeURIComponent(mobileToken)}`,
        },
        201,
        cors,
      );
    }

    // Room status (authenticated by admin key or valid room bearer token).
    const statusMatch = url.pathname.match(/^\/api\/rooms\/([^/]+)\/status$/);
    if (statusMatch && request.method === "GET") {
      const roomId = statusMatch[1] ?? "";
      if (!ROOM_ID_PATTERN.test(roomId)) {
        return jsonResponse({ error: "Invalid roomId format" }, 400, cors);
      }
      const isAdmin = hasValidAdminKey();
      const { token } = extractBearerOrSubprotocolToken(request, url);
      if (!isAdmin && !token) {
        return jsonResponse({ error: "Unauthorized" }, 401, cors);
      }
      const stub = env.RELAY_ROOMS.get(env.RELAY_ROOMS.idFromName(roomId));
      const res = await stub.fetch("https://relay.internal/status", {
        headers: {
          ...(isAdmin ? { "x-internal-admin": "1" } : {}),
          ...(token ? { "x-presented-token": token } : {}),
        },
      });
      const data = await res.text();
      return new Response(data, {
        status: res.status,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
          ...BASE_SECURITY_HEADERS,
          ...cors,
        },
      });
    }

    // Room token rotation (admin only).
    const rotateMatch = url.pathname.match(/^\/api\/rooms\/([^/]+)\/rotate$/);
    if (rotateMatch && request.method === "POST") {
      const roomId = rotateMatch[1] ?? "";
      if (!ROOM_ID_PATTERN.test(roomId)) {
        return jsonResponse({ error: "Invalid roomId format" }, 400, cors);
      }
      if (!adminConfigured || !hasValidAdminKey()) {
        return jsonResponse({ error: "Unauthorized" }, 401, cors);
      }
      const desktopToken = randomBase64Url(32);
      const mobileToken = randomBase64Url(32);
      const expiresAt = Date.now() + computeTtlMs(env);
      const [desktopTokenHash, mobileTokenHash] = await Promise.all([sha256Hex(desktopToken), sha256Hex(mobileToken)]);
      const stub = env.RELAY_ROOMS.get(env.RELAY_ROOMS.idFromName(roomId));
      const res = await stub.fetch("https://relay.internal/rotate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ desktopTokenHash, mobileTokenHash, expiresAt }),
      });
      if (!res.ok) {
        return jsonResponse({ error: "Room not found" }, res.status, cors);
      }
      return jsonResponse({ ok: true, roomId, desktopToken, mobileToken, expiresAt }, 200, cors);
    }

    // Room revocation (admin key or desktop bearer token).
    const roomMatch = url.pathname.match(/^\/api\/rooms\/([^/]+)$/);
    if (roomMatch && request.method === "DELETE") {
      const roomId = roomMatch[1] ?? "";
      if (!ROOM_ID_PATTERN.test(roomId)) {
        return jsonResponse({ error: "Invalid roomId format" }, 400, cors);
      }
      const isAdmin = hasValidAdminKey();
      const { token } = extractBearerOrSubprotocolToken(request, url);
      if (!isAdmin && !token) {
        return jsonResponse({ error: "Unauthorized" }, 401, cors);
      }
      const stub = env.RELAY_ROOMS.get(env.RELAY_ROOMS.idFromName(roomId));
      const res = await stub.fetch("https://relay.internal/revoke", {
        method: "DELETE",
        headers: {
          ...(isAdmin ? { "x-internal-admin": "1" } : {}),
          ...(token ? { "x-presented-token": token } : {}),
        },
      });
      const data = await res.text();
      return new Response(data, {
        status: res.status,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
          ...BASE_SECURITY_HEADERS,
          ...cors,
        },
      });
    }

    // WebSocket upgrade route.
    const wsMatch = url.pathname.match(/^\/ws\/([^/]+)$/);
    if (wsMatch) {
      const roomId = wsMatch[1] ?? "";
      if (!ROOM_ID_PATTERN.test(roomId)) {
        return jsonResponse({ error: "Invalid roomId format" }, 400);
      }
      const stub = env.RELAY_ROOMS.get(env.RELAY_ROOMS.idFromName(roomId));
      return stub.fetch(request);
    }

    return jsonResponse({ error: "Not found" }, 404, cors);
  },
};
