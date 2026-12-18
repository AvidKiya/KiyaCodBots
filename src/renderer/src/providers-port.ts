import type { KiyaCodBotsDesktopApi } from "@openbot/contracts/ipc";

export interface ProvidersPort {
  cancelProviderCodeLogin: KiyaCodBotsDesktopApi["cancelProviderCodeLogin"];
  connectProvider: KiyaCodBotsDesktopApi["connectProvider"];
  connectProviderInMainlandChina: KiyaCodBotsDesktopApi["connectProviderInMainlandChina"];
  cancelProviderSignIn: KiyaCodBotsDesktopApi["cancelProviderSignIn"];
  refreshAgentProviders: KiyaCodBotsDesktopApi["refreshAgentProviders"];
  setProviderOn: KiyaCodBotsDesktopApi["setProviderOn"];
  restartProvider: KiyaCodBotsDesktopApi["restartProvider"];
  cancelProviderRestart: KiyaCodBotsDesktopApi["cancelProviderRestart"];
  chooseInstalledCli: KiyaCodBotsDesktopApi["chooseInstalledCli"];
  startProviderCodeLogin: KiyaCodBotsDesktopApi["startProviderCodeLogin"];
  providerRuntimes: KiyaCodBotsDesktopApi["providerRuntimes"];
  connectProviderAccount: KiyaCodBotsDesktopApi["connectProviderAccount"];
  connectProviderAccountKey: KiyaCodBotsDesktopApi["connectProviderAccountKey"];
  cancelProviderAccountSignIn: KiyaCodBotsDesktopApi["cancelProviderAccountSignIn"];
  renameProviderAccount: KiyaCodBotsDesktopApi["renameProviderAccount"];
  removeProviderAccount: KiyaCodBotsDesktopApi["removeProviderAccount"];
  setProviderAccountPool: KiyaCodBotsDesktopApi["setProviderAccountPool"];
  setLiveVoiceAccount: KiyaCodBotsDesktopApi["setLiveVoiceAccount"];
  signOutProvider: KiyaCodBotsDesktopApi["signOutProvider"];
  providerUsageResets: KiyaCodBotsDesktopApi["providerUsageResets"];
  resetProviderUsage: KiyaCodBotsDesktopApi["resetProviderUsage"];
  providerAdmin: KiyaCodBotsDesktopApi["providerAdmin"];
}

export function providersPort(): ProvidersPort {
  return window.openbot;
}
