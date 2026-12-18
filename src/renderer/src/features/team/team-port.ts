import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface TeamPort {
  servers: Pick<KiyaCodBotsDesktopApi["servers"], "onPresence" | "setTyping">;
}

export function teamPort(): TeamPort {
  return window.openbot;
}
