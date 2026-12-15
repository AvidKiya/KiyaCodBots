import type { AttachmentSummary, FilePreview, KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";
import type { AttachmentMediaSource } from "@kiyahub/ui/features/conversation/AttachmentCards";
import type { ChannelMemoriesApi } from "../conversation/memories-port";
import type { EventRoutinesApi } from "../conversation/routine-webhooks-api";
import type { ChannelRoutinesApi } from "../conversation/routines-port";
import type { ChannelFoldersApi } from "./channel-folders-port";

export interface ChannelsPort {
  agent: Pick<
    KiyaHubDesktopApi["agent"],
    | "channelCommand"
    | "chooseAttachments"
    | "listChannels"
    | "openAttachment"
    | "readChannel"
    | "respondToApproval"
    | "respondToBrowserSecret"
    | "respondToBrowserTakeover"
    | "respondToPrompt"
  > &
    ChannelMemoriesApi &
    ChannelRoutinesApi &
    Partial<Pick<KiyaHubDesktopApi["agent"], "discardDraftAttachment" | "downloadAttachments">> &
    Partial<Pick<KiyaHubDesktopApi["agent"], "deleteChannelMessage">> &
    Partial<Pick<KiyaHubDesktopApi["agent"], "setChannelImage">> &
    Partial<
      Pick<
        KiyaHubDesktopApi["agent"],
        "readMediaApproval" | "respondToMediaApproval" | "respondToCreditsHold" | "setCreditsAskMuted"
      >
    > &
    Partial<ChannelFoldersApi & Pick<KiyaHubDesktopApi["agent"], "chooseChannelFolder">> &
    Partial<
      Pick<
        KiyaHubDesktopApi["agent"],
        "clearChannelContext" | "compactChannelContext" | "channelCompactAvailability" | "deleteChannelHistory"
      >
    >;
  eventRoutines?: EventRoutinesApi | undefined;
  browser: Pick<KiyaHubDesktopApi["browser"], "capturePreview">;
  openUrl: KiyaHubDesktopApi["openUrl"];
  fileActions: "native" | "browser";
  previewAttachment?: (attachment: AttachmentSummary) => Promise<FilePreview>;
  attachmentMedia?: AttachmentMediaSource;
  visualPage?: (attachment: AttachmentSummary) => Promise<string>;
  importAttachments?: (files: File[]) => Promise<AttachmentSummary[]>;
  onAttachmentImport?: KiyaHubDesktopApi["agent"]["onAttachmentImport"];
}

export function channelsPort(): ChannelsPort {
  const api = window.kiyahub;
  return {
    agent: api.agent,
    browser: api.browser,
    openUrl: (url) => api.openUrl(url),
    fileActions: "native",
    onAttachmentImport: (listener) => api.agent.onAttachmentImport(listener),
  };
}
