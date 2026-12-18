import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface WrappedPort {
  agent: Pick<KiyaCodBotsDesktopApi["agent"], "getServerRecap">;
}

export function wrappedPort(): WrappedPort {
  return window.openbot;
}
