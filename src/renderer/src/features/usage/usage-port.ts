import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface UsagePort {
  agent: Pick<KiyaHubDesktopApi["agent"], "getHostAnalytics" | "listAgents" | "onScopedEvent">;
  servers: Pick<KiyaHubDesktopApi["servers"], "onEvent">;
}

export function usagePort(): UsagePort {
  return window.kiyahub;
}
