import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface OnboardingPort {
  getSetupState: KiyaHubDesktopApi["getSetupState"];
  saveSetup: KiyaHubDesktopApi["saveSetup"];
  onSetupState: KiyaHubDesktopApi["onSetupState"];
  servers: Pick<KiyaHubDesktopApi["servers"], "previewInvite">;
  openUrl: KiyaHubDesktopApi["openUrl"];
  getAnalyticsDefault: KiyaHubDesktopApi["getAnalyticsDefault"];
}

export function onboardingPort(): OnboardingPort {
  return window.kiyahub;
}
