import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface ComputerUsePort {
  computerUse: KiyaCodBotsDesktopApi["computerUse"];
  remoteDesktop: Pick<KiyaCodBotsDesktopApi["remoteDesktop"], "checkSetup">;
  update: Pick<KiyaCodBotsDesktopApi["update"], "getStatus" | "restartWhenIdle">;
}

export function computerUsePort(): ComputerUsePort {
  return window.openbot;
}
