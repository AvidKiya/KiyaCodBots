import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface AccountPort {
  agent: Pick<KiyaHubDesktopApi["agent"], "getUsage">;
  auth: Pick<
    KiyaHubDesktopApi["auth"],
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
    | "updateName"
    | "verifyEmailCode"
  >;
}

export function accountPort(): AccountPort {
  return window.kiyahub;
}
