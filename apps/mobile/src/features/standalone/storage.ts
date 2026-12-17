import * as FileSystem from "expo-file-system/legacy";
import * as SecureStore from "expo-secure-store";
import type { StandaloneConfig, StandaloneMessage } from "./types";

const CONFIG_KEY = "kiyabot_standalone_config_v2";
const API_KEY_PREFIX = "kiyabot_api_key_";
const RELAY_TOKEN_KEY = "kiyabot_relay_token_v1";
const HISTORY_FILE = `${FileSystem.documentDirectory ?? ""}kiyabot_standalone_history.json`;

export const DEFAULT_STANDALONE_CONFIG: StandaloneConfig = {
  activeProviderId: "avalai",
  customBaseUrl: "https://api.avalai.ir/v1",
  modelId: "gpt-4o-mini",
  activeCharacterId: "kiya",
  activeLocalModelPath: null,
  characterOverrides: {},
  relayServerUrl: "",
  relayRoomId: "",
};

function sanitizeKey(providerId: string): string {
  return `${API_KEY_PREFIX}${providerId.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
}

export async function loadStandaloneConfig(): Promise<StandaloneConfig> {
  try {
    const raw = await SecureStore.getItemAsync(CONFIG_KEY);
    if (!raw) return DEFAULT_STANDALONE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<StandaloneConfig>;
    return {
      ...DEFAULT_STANDALONE_CONFIG,
      ...parsed,
      characterOverrides: parsed.characterOverrides ?? {},
    };
  } catch {
    return DEFAULT_STANDALONE_CONFIG;
  }
}

export async function saveStandaloneConfig(config: StandaloneConfig): Promise<void> {
  await SecureStore.setItemAsync(CONFIG_KEY, JSON.stringify(config));
}

export async function loadProviderApiKey(providerId: string): Promise<string> {
  try {
    return (await SecureStore.getItemAsync(sanitizeKey(providerId))) ?? "";
  } catch {
    return "";
  }
}

export async function saveProviderApiKey(providerId: string, apiKey: string): Promise<void> {
  const key = sanitizeKey(providerId);
  const trimmed = apiKey.trim();
  if (!trimmed) {
    await SecureStore.deleteItemAsync(key);
    return;
  }
  await SecureStore.setItemAsync(key, trimmed);
}

export async function loadRelayToken(): Promise<string> {
  try {
    return (await SecureStore.getItemAsync(RELAY_TOKEN_KEY)) ?? "";
  } catch {
    return "";
  }
}

export async function saveRelayToken(token: string): Promise<void> {
  const trimmed = token.trim();
  if (!trimmed) {
    await SecureStore.deleteItemAsync(RELAY_TOKEN_KEY);
    return;
  }
  await SecureStore.setItemAsync(RELAY_TOKEN_KEY, trimmed);
}

export async function loadChatHistory(): Promise<StandaloneMessage[]> {
  try {
    if (!FileSystem.documentDirectory) return [];
    const info = await FileSystem.getInfoAsync(HISTORY_FILE);
    if (!info.exists) return [];
    const raw = await FileSystem.readAsStringAsync(HISTORY_FILE);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StandaloneMessage[]) : [];
  } catch {
    return [];
  }
}

export async function saveChatHistory(messages: readonly StandaloneMessage[]): Promise<void> {
  try {
    if (!FileSystem.documentDirectory) return;
    await FileSystem.writeAsStringAsync(HISTORY_FILE, JSON.stringify(messages.slice(-150)));
  } catch {
    // Ignore transient filesystem write failures during backgrounding.
  }
}
