import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface DynamicIslandPort {
  agent: Pick<KiyaHubDesktopApi["agent"], "acknowledgeFailedTurn" | "onScopedEvent">;
  dynamicIsland: Pick<
    KiyaHubDesktopApi["dynamicIsland"],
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
  return window.kiyahub;
}
