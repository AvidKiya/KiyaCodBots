import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface RemoteDesktopPort {
  remoteDesktop: Pick<
    KiyaCodBotsDesktopApi["remoteDesktop"],
    "connect" | "disconnect" | "list" | "onEvent" | "selectDisplay"
  >;
}

export function remoteDesktopPort(): RemoteDesktopPort {
  return window.openbot;
}
