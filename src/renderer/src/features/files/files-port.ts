import type { AttachmentDownloadProgress, KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface FilesPort {
  agent: Pick<KiyaCodBotsDesktopApi["agent"], "listAgents">;
  storage: Pick<KiyaCodBotsDesktopApi["storage"], "clear" | "deleteFile" | "getUsage" | "openFile"> &
    Partial<
      Pick<
        KiyaCodBotsDesktopApi["storage"],
        | "getRemovableRuntimes"
        | "removeRemovableRuntimes"
        | "getMachineMetrics"
        | "getDisk"
        | "getLibraryFolders"
        | "changeLibraryFolders"
      >
    >;
  hostAdmin?: Pick<KiyaCodBotsDesktopApi["hostAdmin"], "getMachineAlerts" | "setMachineAlerts">;
  backgroundProcesses?: Pick<KiyaCodBotsDesktopApi["backgroundProcesses"], "list" | "stop">;
  onLibraryFoldersChanged?: (serverId: string, listener: () => void) => () => void;
  onFileTransfer?: (listener: (progress: AttachmentDownloadProgress) => void) => () => void;
}

export function filesPort(): FilesPort {
  const api = window.openbot;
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
