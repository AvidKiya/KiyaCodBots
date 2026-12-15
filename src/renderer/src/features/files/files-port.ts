import type { AttachmentDownloadProgress, KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface FilesPort {
  agent: Pick<KiyaHubDesktopApi["agent"], "listAgents">;
  storage: Pick<KiyaHubDesktopApi["storage"], "clear" | "deleteFile" | "getUsage" | "openFile"> &
    Partial<
      Pick<
        KiyaHubDesktopApi["storage"],
        | "getRemovableRuntimes"
        | "removeRemovableRuntimes"
        | "getMachineMetrics"
        | "getDisk"
        | "getLibraryFolders"
        | "changeLibraryFolders"
      >
    >;
  hostAdmin?: Pick<KiyaHubDesktopApi["hostAdmin"], "getMachineAlerts" | "setMachineAlerts">;
  backgroundProcesses?: Pick<KiyaHubDesktopApi["backgroundProcesses"], "list" | "stop">;
  onLibraryFoldersChanged?: (serverId: string, listener: () => void) => () => void;
  onFileTransfer?: (listener: (progress: AttachmentDownloadProgress) => void) => () => void;
}

export function filesPort(): FilesPort {
  const api = window.kiyahub;
  return {
    agent: api.agent,
    storage: api.storage,
    hostAdmin: api.hostAdmin,
    backgroundProcesses: api.backgroundProcesses,
    onFileTransfer: api.agent.onAttachmentDownload,
    onLibraryFoldersChanged: (serverId, listener) =>
      api.agent.onScopedEvent((scoped) => {
        if (scoped.serverId === serverId && scoped.event.type === "library-folders-changed") listener();
      }),
  };
}
