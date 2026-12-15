import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface TerminalPort {
  terminal: KiyaHubDesktopApi["terminal"];
}

export function terminalPort(): TerminalPort {
  return window.kiyahub;
}
