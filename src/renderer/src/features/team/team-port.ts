import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface TeamPort {
  servers: Pick<KiyaHubDesktopApi["servers"], "onPresence" | "setTyping">;
}

export function teamPort(): TeamPort {
  return window.kiyahub;
}
