import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface VoicePort {
  voice: KiyaHubDesktopApi["voice"];
}

export function voicePort(): VoicePort {
  return window.kiyahub;
}
