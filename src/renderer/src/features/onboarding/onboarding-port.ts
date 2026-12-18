import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface OnboardingPort {
  getSetupState: KiyaCodBotsDesktopApi["getSetupState"];
  saveSetup: KiyaCodBotsDesktopApi["saveSetup"];
  onSetupState: KiyaCodBotsDesktopApi["onSetupState"];
  servers: Pick<KiyaCodBotsDesktopApi["servers"], "previewInvite">;
  openUrl: KiyaCodBotsDesktopApi["openUrl"];
  getAnalyticsDefault: KiyaCodBotsDesktopApi["getAnalyticsDefault"];
}

export function onboardingPort(): OnboardingPort {
  return window.openbot;
}
