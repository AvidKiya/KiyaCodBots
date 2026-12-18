import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface AgentDockPort {
  agentDock: KiyaCodBotsDesktopApi["agentDock"];
  agent: Pick<
    KiyaCodBotsDesktopApi["agent"],
    "respondToBrowserSecret" | "importAttachmentData" | "discardDraftAttachment"
  >;
}

export function agentDockPort(): AgentDockPort {
  return window.openbot;
}
