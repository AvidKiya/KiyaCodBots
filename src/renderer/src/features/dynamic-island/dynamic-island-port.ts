import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface DynamicIslandPort {
  agent: Pick<KiyaCodBotsDesktopApi["agent"], "acknowledgeFailedTurn" | "onScopedEvent">;
  dynamicIsland: Pick<
    KiyaCodBotsDesktopApi["dynamicIsland"],
    | "getPreference"
    | "getPresentation"
    | "onAction"
    | "onGeometry"
    | "onPreference"
    | "onPresentation"
    | "onPublishWake"
    | "performAction"
    | "performHaptic"
    | "publishPresentation"
    | "requestPublishWake"
    | "setInteractive"
    | "setInputRegion"
  >;
}

export function dynamicIslandPort(): DynamicIslandPort {
  return window.openbot;
}
