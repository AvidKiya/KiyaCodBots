import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface WrappedPort {
  agent: Pick<KiyaHubDesktopApi["agent"], "getServerRecap">;
}

export function wrappedPort(): WrappedPort {
  return window.kiyahub;
}
