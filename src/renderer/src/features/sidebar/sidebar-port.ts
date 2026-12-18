import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface SidebarPort {
  agent: Pick<
    KiyaCodBotsDesktopApi["agent"],
    "getSidebarLayout" | "mutateSidebarLayout" | "getSidebarPins" | "setSidebarPins" | "seedSidebarPins"
  >;
  storage: Pick<KiyaCodBotsDesktopApi["storage"], "getDisk" | "getMachineMetrics">;
  hostAdmin: Pick<KiyaCodBotsDesktopApi["hostAdmin"], "getMachineAlerts">;
}

export type SidebarCardsPort = Pick<SidebarPort, "storage" | "hostAdmin">;

export function sidebarPort(): SidebarPort {
  return window.openbot;
}
