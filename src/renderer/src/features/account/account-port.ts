import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface AccountPort {
  agent: Pick<KiyaCodBotsDesktopApi["agent"], "getUsage">;
  auth: Pick<
    KiyaCodBotsDesktopApi["auth"],
    | "cancelAccountDeletion"
    | "cancelMobileConnect"
    | "createMobileConnect"
    | "createMobileConnectLink"
    | "getAccountDeletion"
    | "getMobileConnectLink"
    | "getState"
    | "listAccountSessions"
    | "listMobileConnectedDevices"
    | "logout"
    | "onEvent"
    | "openCompanySignIn"
    | "openHumanCheck"
    | "requestEmailCode"
    | "retry"
    | "scheduleAccountDeletion"
    | "revokeAccountSession"
    | "revokeMobileConnectedDevice"
    | "revokeMobileConnectLink"
    | "updateAvatar"
    | "updateChatColor"
    | "updateFollowUpPreferences"
    | "updateName"
    | "verifyEmailCode"
  >;
}

export function accountPort(): AccountPort {
  return window.openbot;
}
