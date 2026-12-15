import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";
import type { CompanySignInCalls } from "./features/servers/ServerCompanySignInSection";

export interface AppPort {
  getAppInfo: KiyaHubDesktopApi["getAppInfo"];
  getAppAppearancePreference: KiyaHubDesktopApi["getAppAppearancePreference"];
  getAppInterfaceSizePreference: KiyaHubDesktopApi["getAppInterfaceSizePreference"];
  getAppLanguagePreference: KiyaHubDesktopApi["getAppLanguagePreference"];
  getAppLogoColorPreference: KiyaHubDesktopApi["getAppLogoColorPreference"];
  listInstalledFonts: KiyaHubDesktopApi["listInstalledFonts"];
  onAppAppearancePreference: KiyaHubDesktopApi["onAppAppearancePreference"];
  onAppInterfaceSizePreference: KiyaHubDesktopApi["onAppInterfaceSizePreference"];
  onAppLanguagePreference: KiyaHubDesktopApi["onAppLanguagePreference"];
  onAppLogoColorPreference: KiyaHubDesktopApi["onAppLogoColorPreference"];
  openExternal: KiyaHubDesktopApi["openExternal"];
  getSentMessageStats: KiyaHubDesktopApi["getSentMessageStats"];
  reportRendererTiming: KiyaHubDesktopApi["reportRendererTiming"];
  openUrl: KiyaHubDesktopApi["openUrl"];
  openChatWindow: KiyaHubDesktopApi["openChatWindow"];
  openEmailWindow: KiyaHubDesktopApi["openEmailWindow"];
  openDashboardWindow: KiyaHubDesktopApi["openDashboardWindow"];
  getChatWindows: KiyaHubDesktopApi["getChatWindows"];
  onChatWindows: KiyaHubDesktopApi["onChatWindows"];
  onQuitShortcutHint: KiyaHubDesktopApi["onQuitShortcutHint"];
  setAppAppearancePreference: KiyaHubDesktopApi["setAppAppearancePreference"];
  setAppInterfaceSizePreference: KiyaHubDesktopApi["setAppInterfaceSizePreference"];
  setAppLanguagePreference: KiyaHubDesktopApi["setAppLanguagePreference"];
  setAppLogoColorPreference: KiyaHubDesktopApi["setAppLogoColorPreference"];
  agent: Pick<
    KiyaHubDesktopApi["agent"],
    | "getMemberMessageStats"
    | "readConversationPage"
    | "searchConversationMessages"
    | "searchConversationFiles"
    | "listRoutines"
    | "listAgents"
    | "onScopedEvent"
  >;
  agentTemplates: Pick<KiyaHubDesktopApi["agentTemplates"], "onOpenLink" | "takePendingLink">;
  acpRegistry: KiyaHubDesktopApi["acpRegistry"];
  hostedSites: KiyaHubDesktopApi["hostedSites"];
  billing: KiyaHubDesktopApi["billing"];
  credits: KiyaHubDesktopApi["credits"];
  referral: KiyaHubDesktopApi["referral"];
  license: KiyaHubDesktopApi["license"];
  auth: CompanySignInCalls &
    Pick<
      KiyaHubDesktopApi["auth"],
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
  hostedServers: KiyaHubDesktopApi["hostedServers"];
  routineFeed: KiyaHubDesktopApi["routineFeed"];
  events: KiyaHubDesktopApi["events"];
  plugins: Pick<KiyaHubDesktopApi["plugins"], "onOpenListing" | "takePendingListing">;
  marketplace: Pick<KiyaHubDesktopApi["marketplace"], "onOpenListing" | "takePendingListing">;
  servers: Pick<
    KiyaHubDesktopApi["servers"],
    "onInvite" | "takePendingInvite" | "getOwnerTransfer" | "startOwnerTransfer" | "cancelOwnerTransfer"
  >;
}

export function appPort(): AppPort {
  return window.kiyahub;
}
