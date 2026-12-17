/**
 * KiyaBot Self-Hosted Remote Relay Server (Cloudflare Workers + Durable Objects)
 *
 * Ephemeral, zero-database WebSocket relay that links a user's KiyaBot Desktop
 * and KiyaBot Mobile over Cloudflare's global edge using a per-room bearer token.
 * Messages pass through directly between paired peers and are never persisted.
 */

interface Env {
  RELAY_ROOMS: DurableObjectNamespace;
  /** Optional secret: when set, POST /api/pair requires header `x-relay-key`. */
  RELAY_ADMIN_KEY?: string;
}

interface PeerMeta {
  role: "desktop" | "mobile";
  connectedAt: number;
}

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, x-relay-key",
};

const MAX_FRAME_BYTES = 256 * 1024;
const ROOM_ID_PATTERN = /^[a-zA-Z0-9_-]{8,64}$/;

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...CORS_HEADERS,
    },
  });
}

function randomBase64Url(bytes = 24): string {
  const buf = new Uint8Array(bytes);
  crypto.getRandomValues(buf);
  let binary = "";
  for (let i = 0; i < buf.length; i += 1) {
    binary += String.fromCharCode(buf[i]!);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sha256Hex(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function landingHtml(origin: string): string {
  const wsBase = origin.replace(/^http/, "ws");
  return `<!doctype html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>KiyaBot Relay Server</title>
  <style>
    body{margin:0;min-height:100vh;display:grid;place-items:center;background:#020608;color:#eefaf7;font-family:system-ui,-apple-system,sans-serif;padding:24px}
    .card{max-width:560px;width:100%;padding:28px;border-radius:22px;background:rgba(7,19,26,.85);border:1px solid rgba(20,241,198,.28);box-shadow:0 24px 60px rgba(0,0,0,.6)}
    h1{margin:0 0 8px;font-size:1.5rem;color:#14f1c6}
    p{color:#93b5c0;line-height:1.7;font-size:.95rem}
    code{display:block;direction:ltr;text-align:left;background:#02090d;border:1px solid rgba(0,212,255,.25);padding:10px 12px;border-radius:10px;color:#00d4ff;margin:10px 0;font-size:.82rem;overflow-x:auto}
    .badge{display:inline-block;padding:4px 10px;border-radius:999px;background:rgba(20,241,198,.14);color:#14f1c6;font-size:.75rem;font-weight:700;margin-bottom:12px}
  </style>
</head>
<body>
  <main class="card">
    <span class="badge">Online · Cloudflare Edge</span>
    <h1>KiyaBot Remote Relay Server</h1>
    <p>سرور رله‌ی اختصاصی شما برای اتصال امن موبایل و دسکتاپ کیابات آماده است. هیچ پیامی در سرور ذخیره نمی‌شود.</p>
    <code>GET  ${origin}/health</code>
    <code>POST ${origin}/api/pair</code>
    <code>WSS  ${wsBase}/ws/&lt;roomId&gt;?token=&lt;token&gt;&amp;role=desktop|mobile</code>
  </main>
</body>
</html>`;
}

export class RelayRoom implements DurableObject {
  private readonly state: DurableObjectState;
  private tokenHash: string | null = null;
  private loaded = false;

  constructor(state: DurableObjectState) {
    this.state = state;
  }

  private async ensureLoaded(): Promise<void> {
    if (this.loaded) return;
    this.tokenHash = (await this.state.storage.get<string>("tokenHash")) ?? null;
    this.loaded = true;
  }

  private broadcast(payload: unknown, exclude?: WebSocket): void {
    const encoded = JSON.stringify(payload);
    for (const sock of this.state.getWebSockets()) {
      if (sock === exclude) continue;
      try {
        sock.send(encoded);
      } catch {
        // Stale socket; runtime will fire webSocketClose.
      }
    }
  }

  private countRoles(): { desktop: number; mobile: number } {
    let desktop = 0;
    let mobile = 0;
    for (const sock of this.state.getWebSockets()) {
      const meta = sock.deserializeAttachment() as PeerMeta | null;
      if (meta?.role === "desktop") desktop += 1;
      else if (meta?.role === "mobile") mobile += 1;
    }
    return { desktop, mobile };
  }

  async fetch(request: Request): Promise<Response> {
    await this.ensureLoaded();
    const url = new URL(request.url);

    if (request.method === "POST" && url.pathname === "/init") {
      const body = (await request.json().catch(() => ({}))) as { tokenHash?: string };
      if (!body.tokenHash || body.tokenHash.length !== 64) {
        return jsonResponse({ error: "Invalid tokenHash" }, 400);
      }
      if (this.tokenHash) {
        return jsonResponse({ error: "Room already initialized" }, 409);
      }
      this.tokenHash = body.tokenHash;
      await this.state.storage.put("tokenHash", body.tokenHash);
      return jsonResponse({ ok: true });
    }

    if (url.pathname === "/status") {
      return jsonResponse({ ok: true, peers: this.countRoles() });
    }

    if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
      return jsonResponse({ error: "Expected WebSocket upgrade" }, 426);
    }

    const token = url.searchParams.get("token") ?? "";
    const roleParam = url.searchParams.get("role");
    const role: "desktop" | "mobile" = roleParam === "desktop" ? "desktop" : "mobile";

    if (!this.tokenHash || !token) {
      return jsonResponse({ error: "Missing or uninitialized room token" }, 401);
    }
    const presentedHash = await sha256Hex(token);
    if (!timingSafeEqual(this.tokenHash, presentedHash)) {
      return jsonResponse({ error: "Invalid room token" }, 403);
    }

    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    this.state.acceptWebSocket(server);
    server.serializeAttachment({ role, connectedAt: Date.now() } satisfies PeerMeta);

    const peers = this.countRoles();
    server.send(JSON.stringify({ type: "welcome", role, peers, time: Date.now() }));
    this.broadcast({ type: "peer_joined", role, peers, time: Date.now() }, server);

    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    if (typeof message === "string") {
      if (message.length > MAX_FRAME_BYTES) {
        ws.send(JSON.stringify({ type: "error", message: "Frame exceeds 256 KB limit" }));
        return;
      }
      if (message === "ping" || message === '{"type":"ping"}') {
        ws.send(JSON.stringify({ type: "pong", time: Date.now() }));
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
      return;
    }

    if (message.byteLength > MAX_FRAME_BYTES) return;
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
    const meta = ws.deserializeAttachment() as PeerMeta | null;
    this.broadcast(
      { type: "peer_left", role: meta?.role ?? "unknown", peers: this.countRoles(), time: Date.now() },
      ws,
    );
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (url.pathname === "/" && request.method === "GET") {
      return new Response(landingHtml(url.origin), {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    if (url.pathname === "/health") {
      return jsonResponse({
        ok: true,
        service: "kiyabot-relay",
        version: "1.0.0",
        mode: env.RELAY_ADMIN_KEY ? "protected" : "open-pairing",
        time: Date.now(),
      });
    }

    if (url.pathname === "/api/pair" && request.method === "POST") {
      if (env.RELAY_ADMIN_KEY) {
        const provided = request.headers.get("x-relay-key") ?? "";
        if (!timingSafeEqual(provided, env.RELAY_ADMIN_KEY)) {
          return jsonResponse({ error: "Unauthorized: invalid x-relay-key" }, 401);
        }
      }
      const roomId = `kb_${randomBase64Url(12)}`;
      const token = randomBase64Url(28);
      const tokenHash = await sha256Hex(token);
      const stub = env.RELAY_ROOMS.get(env.RELAY_ROOMS.idFromName(roomId));
      const initRes = await stub.fetch("https://relay.internal/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tokenHash }),
      });
      if (!initRes.ok) {
        return jsonResponse({ error: "Failed to initialize room" }, 500);
      }
      const wsBase = url.origin.replace(/^http/, "ws");
      return jsonResponse(
        {
          ok: true,
          roomId,
          token,
          desktopWsUrl: `${wsBase}/ws/${roomId}?role=desktop&token=${encodeURIComponent(token)}`,
          mobileWsUrl: `${wsBase}/ws/${roomId}?role=mobile&token=${encodeURIComponent(token)}`,
          pairUri: `kiyabot://pair?relay=${encodeURIComponent(url.origin)}&room=${encodeURIComponent(roomId)}&token=${encodeURIComponent(token)}`,
        },
        201,
      );
    }

    const wsMatch = url.pathname.match(/^\/ws\/([^/]+)$/);
    if (wsMatch) {
      const roomId = wsMatch[1] ?? "";
      if (!ROOM_ID_PATTERN.test(roomId)) {
        return jsonResponse({ error: "Invalid roomId format" }, 400);
      }
      const stub = env.RELAY_ROOMS.get(env.RELAY_ROOMS.idFromName(roomId));
      return stub.fetch(request);
    }

    const statusMatch = url.pathname.match(/^\/api\/rooms\/([^/]+)\/status$/);
    if (statusMatch) {
      const roomId = statusMatch[1] ?? "";
      if (!ROOM_ID_PATTERN.test(roomId)) {
        return jsonResponse({ error: "Invalid roomId format" }, 400);
      }
      const stub = env.RELAY_ROOMS.get(env.RELAY_ROOMS.idFromName(roomId));
      return stub.fetch("https://relay.internal/status");
    }

    return jsonResponse({ error: "Not found" }, 404);
  },
};
