import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface RemoteDesktopPort {
  remoteDesktop: Pick<
    KiyaHubDesktopApi["remoteDesktop"],
    "connect" | "disconnect" | "list" | "onEvent" | "selectDisplay"
  >;
}

export function remoteDesktopPort(): RemoteDesktopPort {
  return window.kiyahub;
}
