import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface SpeechPort {
  selectionSpeech: KiyaCodBotsDesktopApi["selectionSpeech"];
  voice: Pick<
    KiyaCodBotsDesktopApi["voice"],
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
  agent: Pick<KiyaCodBotsDesktopApi["agent"], "readConversationPage" | "discardDraftAttachment">;
}

export function speechPort(): SpeechPort {
  return window.openbot;
}
