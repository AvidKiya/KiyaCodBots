import { isMobileConnectDevelopmentHost } from "@kiyahub/contracts/mobile-connect";

const GEMINI_LIVE_ORIGIN = "wss://generativelanguage.googleapis.com";

export function buildContentSecurityPolicy(
  packaged: boolean,
  developmentSignalUrl?: string,
  selfHostedSignalOrigin?: string | null,
): string {
  const selfHostedSignalSource = selfHostedSignalOrigin ? ` ${selfHostedSignalOrigin}` : "";
  const developmentSources = packaged
    ? ""
    : ` http://localhost:* ws://localhost:*${developmentSignalSource(developmentSignalUrl)}`;
  const developmentImageSources = packaged ? "" : " http://127.0.0.1:* http://localhost:*";

  return [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: kiyahub-attachment: kiyahub-remote-attachment: kiyahub-avatar: kiyahub-remote-avatar: kiyahub-server-logo: kiyahub-remote-server-logo: https:${developmentImageSources}`,
    "font-src 'self' data:",
    "media-src 'self' blob: kiyahub-attachment: kiyahub-remote-attachment:",
    `connect-src 'self' kiyahub-attachment: kiyahub-remote-attachment: https://analytics.kiyahub.app ws://127.0.0.1:* wss://*.kiyahub.app ${GEMINI_LIVE_ORIGIN}${selfHostedSignalSource}${developmentSources}`,
    "object-src 'none'",
    "frame-src 'self' kiyahub-attachment: kiyahub-remote-attachment: kiyahub-visual: kiyahub-remote-visual: https://*.kiyahub.app http://127.0.0.1:* http://localhost:*",
    "base-uri 'none'",
  ].join("; ");
}

export function readSelfHostedSignalOrigin(
  authApiUrl: string | undefined,
  signalUrl: string | undefined,
): string | null {
  if (!signalUrl) return null;
  if (!authApiUrl) throw new Error("KIYAHUB_REMOTE_SIGNAL_URL needs KIYAHUB_AUTH_API_URL.");
  const url = new URL(signalUrl);
  if (url.protocol !== "wss:" || url.username !== "" || url.password !== "") {
    throw new Error("KIYAHUB_REMOTE_SIGNAL_URL must be a wss: URL without credentials.");
  }
  return url.origin;
}

function developmentSignalSource(value: string | undefined): string {
  if (!value) return "";
  try {
    const url = new URL(value);
    if (
      url.protocol !== "ws:" ||
      !isMobileConnectDevelopmentHost(url.hostname) ||
      url.username !== "" ||
      url.password !== ""
    ) {
      return "";
    }
    return ` ${url.origin}`;
  } catch {
    return "";
  }
}
