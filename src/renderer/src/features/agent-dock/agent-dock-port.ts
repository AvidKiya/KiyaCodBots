import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface AgentDockPort {
  agentDock: KiyaHubDesktopApi["agentDock"];
  agent: Pick<KiyaHubDesktopApi["agent"], "respondToBrowserSecret" | "importAttachmentData" | "discardDraftAttachment">;
}

export function agentDockPort(): AgentDockPort {
  return window.kiyahub;
}
