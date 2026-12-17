import type { KiyaBotCharacterId, KiyaBotCharacterOverridesMap } from "@kiyahub/brand/kiyabot-characters";

export type StandaloneTab = "chat" | "personas" | "providers" | "local";

export interface StandaloneMessage {
  readonly id: string;
  readonly role: "user" | "assistant";
  readonly content: string;
  readonly createdAt: number;
  readonly characterId?: KiyaBotCharacterId;
  readonly providerName?: string;
}

export interface StandaloneConfig {
  readonly activeProviderId: string;
  readonly customBaseUrl: string;
  readonly modelId: string;
  readonly activeCharacterId: KiyaBotCharacterId;
  readonly activeLocalModelPath: string | null;
  readonly characterOverrides: KiyaBotCharacterOverridesMap;
  readonly relayServerUrl: string;
  readonly relayRoomId: string;
}

export interface DownloadedGgufModel {
  readonly modelId: string;
  readonly filename: string;
  readonly localUri: string;
  readonly bytes: number;
}
