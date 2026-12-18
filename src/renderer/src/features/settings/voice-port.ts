import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface VoicePort {
  voice: KiyaCodBotsDesktopApi["voice"];
}

export function voicePort(): VoicePort {
  return window.openbot;
}
