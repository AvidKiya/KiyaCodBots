import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface TerminalPort {
  terminal: KiyaCodBotsDesktopApi["terminal"];
}

export function terminalPort(): TerminalPort {
  return window.openbot;
}
