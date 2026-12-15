import type { KiyaHubDesktopApi } from "@kiyahub/contracts/ipc";

export interface ProvidersPort {
  cancelProviderCodeLogin: KiyaHubDesktopApi["cancelProviderCodeLogin"];
  connectProvider: KiyaHubDesktopApi["connectProvider"];
  connectProviderInMainlandChina: KiyaHubDesktopApi["connectProviderInMainlandChina"];
  cancelProviderSignIn: KiyaHubDesktopApi["cancelProviderSignIn"];
  refreshAgentProviders: KiyaHubDesktopApi["refreshAgentProviders"];
  setProviderOn: KiyaHubDesktopApi["setProviderOn"];
  restartProvider: KiyaHubDesktopApi["restartProvider"];
  cancelProviderRestart: KiyaHubDesktopApi["cancelProviderRestart"];
  chooseInstalledCli: KiyaHubDesktopApi["chooseInstalledCli"];
  startProviderCodeLogin: KiyaHubDesktopApi["startProviderCodeLogin"];
  providerRuntimes: KiyaHubDesktopApi["providerRuntimes"];
  connectProviderAccount: KiyaHubDesktopApi["connectProviderAccount"];
  connectProviderAccountKey: KiyaHubDesktopApi["connectProviderAccountKey"];
  cancelProviderAccountSignIn: KiyaHubDesktopApi["cancelProviderAccountSignIn"];
  renameProviderAccount: KiyaHubDesktopApi["renameProviderAccount"];
  removeProviderAccount: KiyaHubDesktopApi["removeProviderAccount"];
  setProviderAccountPool: KiyaHubDesktopApi["setProviderAccountPool"];
  setLiveVoiceAccount: KiyaHubDesktopApi["setLiveVoiceAccount"];
  signOutProvider: KiyaHubDesktopApi["signOutProvider"];
  providerUsageResets: KiyaHubDesktopApi["providerUsageResets"];
  resetProviderUsage: KiyaHubDesktopApi["resetProviderUsage"];
  providerAdmin: KiyaHubDesktopApi["providerAdmin"];
}

export function providersPort(): ProvidersPort {
  return window.kiyahub;
}
