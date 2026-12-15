import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface SettingsPort {
  getAgentDefaults: KiyaHubDesktopApi["getAgentDefaults"];
  getAgentMemoryLimitPreference: KiyaHubDesktopApi["getAgentMemoryLimitPreference"];
  getAnalyticsPreference: KiyaHubDesktopApi["getAnalyticsPreference"];
  getAppBehaviorPreference: KiyaHubDesktopApi["getAppBehaviorPreference"];
  getApprovalAutomation: KiyaHubDesktopApi["getApprovalAutomation"];
  getBusyMessageModePreference: KiyaHubDesktopApi["getBusyMessageModePreference"];
  getExternalLinkPreference: KiyaHubDesktopApi["getExternalLinkPreference"];
  listExternalLinkBrowsers: KiyaHubDesktopApi["listExternalLinkBrowsers"];
  chooseExternalLinkApp: KiyaHubDesktopApi["chooseExternalLinkApp"];
  onExternalLinkFallback: KiyaHubDesktopApi["onExternalLinkFallback"];
  getRemoteNetworkRoute: KiyaHubDesktopApi["getRemoteNetworkRoute"];
  getRemoteSessionReusePreference: KiyaHubDesktopApi["getRemoteSessionReusePreference"];
  onAgentMemoryLimitPreference: KiyaHubDesktopApi["onAgentMemoryLimitPreference"];
  onAnalyticsPreference: KiyaHubDesktopApi["onAnalyticsPreference"];
  onApprovalAutomation: KiyaHubDesktopApi["onApprovalAutomation"];
  onOpenSettings: KiyaHubDesktopApi["onOpenSettings"];
  onOpenUpdateSettings: KiyaHubDesktopApi["onOpenUpdateSettings"];
  setAnalyticsPreference: KiyaHubDesktopApi["setAnalyticsPreference"];
  setAppBehaviorPreference: KiyaHubDesktopApi["setAppBehaviorPreference"];
  setExternalLinkPreference: KiyaHubDesktopApi["setExternalLinkPreference"];
  setRemoteNetworkRoute: KiyaHubDesktopApi["setRemoteNetworkRoute"];
  setRemoteSessionReusePreference: KiyaHubDesktopApi["setRemoteSessionReusePreference"];
  agent: Pick<
    KiyaHubDesktopApi["agent"],
    | "listAgents"
    | "listChannels"
    | "updateAgent"
    | "listAgentNotificationLevels"
    | "setAgentNotificationLevel"
    | "getNotificationRules"
    | "setNotificationDefaults"
    | "setNotificationException"
    | "removeNotificationException"
    | "onScopedEvent"
    | "onSyncChanged"
  >;
  dynamicIsland: Pick<
    KiyaHubDesktopApi["dynamicIsland"],
    "getBuiltInDisplayGeometry" | "getPreference" | "onPreference" | "setPreference" | "setXWayland"
  >;
  notifications: Pick<KiyaHubDesktopApi["notifications"], "getPreference" | "openSettings" | "setPreference" | "test">;
  update: Pick<KiyaHubDesktopApi["update"], "getPreference" | "onPreference" | "setPreference">;
}

export function settingsPort(): SettingsPort {
  return window.kiyahub;
}
