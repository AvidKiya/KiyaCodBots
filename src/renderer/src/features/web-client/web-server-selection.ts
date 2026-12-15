export function readWebServerSelection(accountId: string): string | null {
  try {
    return window.localStorage.getItem(`kiyahub.web.selected-server:${accountId}`);
  } catch {
    return null;
  }
}

export function writeWebServerSelection(accountId: string, hostId: string): void {
  try {
    window.localStorage.setItem(`kiyahub.web.selected-server:${accountId}`, hostId);
  } catch {}
}
