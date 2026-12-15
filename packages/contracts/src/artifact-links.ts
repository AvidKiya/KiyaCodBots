export const DASHBOARD_ARTIFACT_DESCRIPTION = "KiyaHub Dashboard [dashboard-pages-v1]";
export const KIYAHUB_ARTIFACT_ORIGIN = "https://kiyahub.app";
export const KIYAHUB_ARTIFACT_PATH_PREFIX = "/artifacts/";

const ARTIFACT_LABEL_PATTERN = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/u;

function isLoopbackOrigin(url: URL): boolean {
  return url.protocol === "http:" && (url.hostname === "127.0.0.1" || url.hostname === "localhost");
}

export function isArtifactLabel(value: string): boolean {
  return ARTIFACT_LABEL_PATTERN.test(value);
}

export function artifactShareOrigin(apiOrigin: string): string {
  const url = URL.parse(apiOrigin);
  return url !== null && url.origin === apiOrigin && isLoopbackOrigin(url) ? apiOrigin : KIYAHUB_ARTIFACT_ORIGIN;
}

export function artifactLabel(hostname: string): string | null {
  const label = hostname.split(".")[0] ?? "";
  return isArtifactLabel(label) ? label : null;
}

export function artifactPublicUrl(apiOrigin: string, hostname: string): string | null {
  const label = artifactLabel(hostname);
  return label === null ? null : `${artifactShareOrigin(apiOrigin)}${KIYAHUB_ARTIFACT_PATH_PREFIX}${label}`;
}

export function isArtifactPublicUrl(value: string): boolean {
  const url = URL.parse(value);
  if (url === null || !url.pathname.startsWith(KIYAHUB_ARTIFACT_PATH_PREFIX)) return false;
  if (!isArtifactLabel(url.pathname.slice(KIYAHUB_ARTIFACT_PATH_PREFIX.length))) return false;
  return url.origin === KIYAHUB_ARTIFACT_ORIGIN || isLoopbackOrigin(url);
}
