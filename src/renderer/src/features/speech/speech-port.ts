import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface SpeechPort {
  voice: Pick<
    KiyaHubDesktopApi["voice"],
    | "getSpeechSettings"
    | "getGeminiLiveStatus"
    | "setSpeechSettings"
    | "getSpeechModelStatus"
    | "getModelStatuses"
    | "downloadSpeechModel"
    | "onSpeechModelStatus"
    | "speak"
    | "warmSpeech"
    | "prepareAgent"
    | "keepRecording"
    | "getServer"
    | "onServerSettings"
  >;
  agent: Pick<KiyaHubDesktopApi["agent"], "readConversationPage" | "discardDraftAttachment">;
}

export function speechPort(): SpeechPort {
  return window.kiyahub;
}
