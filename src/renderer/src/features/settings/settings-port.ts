import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface SettingsPort {
  getAgentDefaults: KiyaCodBotsDesktopApi["getAgentDefaults"];
  getAgentMemoryLimitPreference: KiyaCodBotsDesktopApi["getAgentMemoryLimitPreference"];
  getAnalyticsPreference: KiyaCodBotsDesktopApi["getAnalyticsPreference"];
  getAppInfo: KiyaCodBotsDesktopApi["getAppInfo"];
  getAppBehaviorPreference: KiyaCodBotsDesktopApi["getAppBehaviorPreference"];
  getApprovalAutomation: KiyaCodBotsDesktopApi["getApprovalAutomation"];
  getBusyMessageModePreference: KiyaCodBotsDesktopApi["getBusyMessageModePreference"];
  getExternalLinkPreference: KiyaCodBotsDesktopApi["getExternalLinkPreference"];
  listExternalLinkBrowsers: KiyaCodBotsDesktopApi["listExternalLinkBrowsers"];
  chooseExternalLinkApp: KiyaCodBotsDesktopApi["chooseExternalLinkApp"];
  onExternalLinkFallback: KiyaCodBotsDesktopApi["onExternalLinkFallback"];
  getRemoteNetworkRoute: KiyaCodBotsDesktopApi["getRemoteNetworkRoute"];
  getRemoteSessionReusePreference: KiyaCodBotsDesktopApi["getRemoteSessionReusePreference"];
  onAgentMemoryLimitPreference: KiyaCodBotsDesktopApi["onAgentMemoryLimitPreference"];
  onAnalyticsPreference: KiyaCodBotsDesktopApi["onAnalyticsPreference"];
  onApprovalAutomation: KiyaCodBotsDesktopApi["onApprovalAutomation"];
  onOpenSettings: KiyaCodBotsDesktopApi["onOpenSettings"];
  onTelemetryPreference: KiyaCodBotsDesktopApi["onTelemetryPreference"];
  onOpenUpdateSettings: KiyaCodBotsDesktopApi["onOpenUpdateSettings"];
  setAnalyticsPreference: KiyaCodBotsDesktopApi["setAnalyticsPreference"];
  setAppBehaviorPreference: KiyaCodBotsDesktopApi["setAppBehaviorPreference"];
  setExternalLinkPreference: KiyaCodBotsDesktopApi["setExternalLinkPreference"];
  setRemoteNetworkRoute: KiyaCodBotsDesktopApi["setRemoteNetworkRoute"];
  setRemoteSessionReusePreference: KiyaCodBotsDesktopApi["setRemoteSessionReusePreference"];
  setTelemetryPreference: KiyaCodBotsDesktopApi["setTelemetryPreference"];
  agent: Pick<
    KiyaCodBotsDesktopApi["agent"],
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
    KiyaCodBotsDesktopApi["dynamicIsland"],
    "getBuiltInDisplayGeometry" | "getPreference" | "onPreference" | "setPreference" | "setXWayland"
  >;
  notifications: Pick<
    KiyaCodBotsDesktopApi["notifications"],
    "getPreference" | "openSettings" | "setPreference" | "test"
  >;
  update: Pick<KiyaCodBotsDesktopApi["update"], "getPreference" | "onPreference" | "setPreference">;
}

export function settingsPort(): SettingsPort {
  return window.openbot;
}
