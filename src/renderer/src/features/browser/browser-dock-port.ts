import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface BrowserDockPort {
  agent: Pick<KiyaHubDesktopApi["agent"], "respondToBrowserSecret">;
  browserDock: Pick<
    KiyaHubDesktopApi["browserDock"],
    "getPresentation" | "onPresentation" | "performAction" | "setFrame"
  >;
}

export function browserDockPort(): BrowserDockPort {
  return window.kiyahub;
}
