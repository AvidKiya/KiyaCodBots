import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface SidebarPort {
  agent: Pick<
    KiyaHubDesktopApi["agent"],
    "getSidebarLayout" | "mutateSidebarLayout" | "getSidebarPins" | "setSidebarPins" | "seedSidebarPins"
  >;
  storage: Pick<KiyaHubDesktopApi["storage"], "getDisk" | "getMachineMetrics">;
  hostAdmin: Pick<KiyaHubDesktopApi["hostAdmin"], "getMachineAlerts">;
}

export type SidebarCardsPort = Pick<SidebarPort, "storage" | "hostAdmin">;

export function sidebarPort(): SidebarPort {
  return window.kiyahub;
}
