import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";
import type { CompanySignInCalls } from "./features/servers/ServerCompanySignInSection";

export interface AppPort {
  getAppInfo: KiyaCodBotsDesktopApi["getAppInfo"];
  getAppAppearancePreference: KiyaCodBotsDesktopApi["getAppAppearancePreference"];
  getAppInterfaceSizePreference: KiyaCodBotsDesktopApi["getAppInterfaceSizePreference"];
  getAppLanguagePreference: KiyaCodBotsDesktopApi["getAppLanguagePreference"];
  getAppLogoColorPreference: KiyaCodBotsDesktopApi["getAppLogoColorPreference"];
  listInstalledFonts: KiyaCodBotsDesktopApi["listInstalledFonts"];
  onAppAppearancePreference: KiyaCodBotsDesktopApi["onAppAppearancePreference"];
  onAppInterfaceSizePreference: KiyaCodBotsDesktopApi["onAppInterfaceSizePreference"];
  onAppLanguagePreference: KiyaCodBotsDesktopApi["onAppLanguagePreference"];
  onAppLogoColorPreference: KiyaCodBotsDesktopApi["onAppLogoColorPreference"];
  openExternal: KiyaCodBotsDesktopApi["openExternal"];
  getSentMessageStats: KiyaCodBotsDesktopApi["getSentMessageStats"];
  reportRendererTiming: KiyaCodBotsDesktopApi["reportRendererTiming"];
  openUrl: KiyaCodBotsDesktopApi["openUrl"];
  openChatWindow: KiyaCodBotsDesktopApi["openChatWindow"];
  openEmailWindow: KiyaCodBotsDesktopApi["openEmailWindow"];
  openDashboardWindow: KiyaCodBotsDesktopApi["openDashboardWindow"];
  getChatWindows: KiyaCodBotsDesktopApi["getChatWindows"];
  onChatWindows: KiyaCodBotsDesktopApi["onChatWindows"];
  onQuitShortcutHint: KiyaCodBotsDesktopApi["onQuitShortcutHint"];
  setAppAppearancePreference: KiyaCodBotsDesktopApi["setAppAppearancePreference"];
  setAppInterfaceSizePreference: KiyaCodBotsDesktopApi["setAppInterfaceSizePreference"];
  setAppLanguagePreference: KiyaCodBotsDesktopApi["setAppLanguagePreference"];
  setAppLogoColorPreference: KiyaCodBotsDesktopApi["setAppLogoColorPreference"];
  agent: Pick<
    KiyaCodBotsDesktopApi["agent"],
    | "manageKiyaCodBotsMcp"
    | "getMemberMessageStats"
    | "readConversationPage"
    | "searchConversationMessages"
    | "searchConversationFiles"
    | "listRoutines"
    | "listAgents"
    | "onScopedEvent"
  >;
  agentTemplates: Pick<KiyaCodBotsDesktopApi["agentTemplates"], "onOpenLink" | "takePendingLink">;
  acpRegistry: KiyaCodBotsDesktopApi["acpRegistry"];
  hostedSites: KiyaCodBotsDesktopApi["hostedSites"];
  billing: KiyaCodBotsDesktopApi["billing"];
  credits: KiyaCodBotsDesktopApi["credits"];
  referral: KiyaCodBotsDesktopApi["referral"];
  license: KiyaCodBotsDesktopApi["license"];
  auth: CompanySignInCalls &
    Pick<
      KiyaCodBotsDesktopApi["auth"],
      | "listOwnerTransfers"
      | "acceptOwnerTransfer"
      | "declineOwnerTransfer"
      | "onOwnerTransfersChanged"
      | "listExtensionSignInRequests"
      | "answerExtensionSignInRequest"
      | "denyExtensionSignInRequest"
      | "unsnoozeExtensionSignIn"
      | "onExtensionSignInRequestsChanged"
    >;
  hostedServers: KiyaCodBotsDesktopApi["hostedServers"];
  routineFeed: KiyaCodBotsDesktopApi["routineFeed"];
  events: KiyaCodBotsDesktopApi["events"];
  plugins: Pick<KiyaCodBotsDesktopApi["plugins"], "onOpenListing" | "takePendingListing">;
  marketplace: Pick<KiyaCodBotsDesktopApi["marketplace"], "onOpenListing" | "takePendingListing">;
  emailLinks: Pick<KiyaCodBotsDesktopApi["emailLinks"], "onOpen" | "takePending" | "openInMainWindow">;
  servers: Pick<
    KiyaCodBotsDesktopApi["servers"],
    "onInvite" | "takePendingInvite" | "getOwnerTransfer" | "startOwnerTransfer" | "cancelOwnerTransfer"
  >;
}

export function appPort(): AppPort {
  return window.openbot;
}
