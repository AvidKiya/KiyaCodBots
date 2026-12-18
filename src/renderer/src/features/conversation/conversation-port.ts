import type { DeleteSharedTableInput, KiyaCodBotsDesktopApi, SharedTable } from "@openbot/contracts/ipc";

export interface ConversationPort {
  dynamicIsland: Pick<KiyaCodBotsDesktopApi["dynamicIsland"], "openBrowserTakeover">;
  agent: Pick<
    KiyaCodBotsDesktopApi["agent"],
    | "addPreviewPage"
    | "getAgentEmailSend"
    | "updateAgentEmailSend"
    | "readAgentSessionSettings"
    | "listAgentNotificationLevels"
    | "askSideQuestion"
    | "saveSkillSuggestion"
    | "retryTurn"
    | "setAgentSessionSetting"
    | "resetAgentSessionSetting"
    | "onScopedEvent"
    | "deleteConversationMessage"
    | "deleteTable"
    | "listMemories"
    | "listPinnedMessages"
    | "listRoutines"
    | "listTables"
    | "markConversationRead"
    | "markConversationUnread"
    | "readConversationPage"
    | "releaseFilePreview"
    | "searchConversationMessages"
    | "sendMessage"
    | "setMessagePinned"
    | "withdrawFeedback"
  >;
  browser: Pick<
    KiyaCodBotsDesktopApi["browser"],
    | "capturePreview"
    | "closeWindow"
    | "finishLocalSignIn"
    | "onLiveViewEvent"
    | "onWindowEvent"
    | "openLocalSignIn"
    | "sendLiveViewInput"
    | "startLiveView"
    | "stopLiveView"
  >;
  servers: Pick<
    KiyaCodBotsDesktopApi["servers"],
    | "listDirectThreads"
    | "markDirectRead"
    | "onDirectMessage"
    | "onDirectTyping"
    | "readDirectConversationPage"
    | "sendDirectMessage"
    | "setDirectTyping"
  >;
  storage: Pick<KiyaCodBotsDesktopApi["storage"], "openLocation">;
  hostAdmin: Pick<KiyaCodBotsDesktopApi["hostAdmin"], "getAgentAccess">;
  browserDock: Pick<KiyaCodBotsDesktopApi["browserDock"], "publishPresentation" | "onAction" | "onShown">;
}

export function conversationPort(): ConversationPort {
  return window.openbot;
}

export function releaseFilePreviewPage(pageUrl: string | undefined): void {
  if (!pageUrl) return;
  void conversationPort()
    .agent.releaseFilePreview(pageUrl)
    .catch(() => undefined);
}

export interface SharedTableCalls {
  listTables(): Promise<SharedTable[]>;
  deleteTable(input: DeleteSharedTableInput): Promise<void>;
}
