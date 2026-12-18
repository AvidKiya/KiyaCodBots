import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface BrowserDockPort {
  agent: Pick<KiyaCodBotsDesktopApi["agent"], "respondToBrowserSecret">;
  browserDock: Pick<
    KiyaCodBotsDesktopApi["browserDock"],
    "getPresentation" | "onPresentation" | "performAction" | "setFrame"
  >;
}

export function browserDockPort(): BrowserDockPort {
  return window.openbot;
}
