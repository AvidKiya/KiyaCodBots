import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface ComputerUsePort {
  computerUse: KiyaHubDesktopApi["computerUse"];
  remoteDesktop: Pick<KiyaHubDesktopApi["remoteDesktop"], "checkSetup">;
  update: Pick<KiyaHubDesktopApi["update"], "getStatus" | "restartWhenIdle">;
}

export function computerUsePort(): ComputerUsePort {
  return window.kiyahub;
}
