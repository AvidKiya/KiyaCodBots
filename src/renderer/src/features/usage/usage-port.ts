import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface UsagePort {
  agent: Pick<KiyaCodBotsDesktopApi["agent"], "getHostAnalytics" | "listAgents" | "onScopedEvent">;
  servers: Pick<KiyaCodBotsDesktopApi["servers"], "onEvent">;
}

export function usagePort(): UsagePort {
  return window.openbot;
}
