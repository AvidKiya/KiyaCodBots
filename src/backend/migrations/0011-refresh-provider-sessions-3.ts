import { refreshProviderSessionsForDynamicTools } from "./0009-refresh-provider-sessions-1";
import type { KiyaCodBotsMigration } from "./migration";

export const migration: KiyaCodBotsMigration = {
  version: 11,
  name: "refresh-provider-sessions-3",
  up: refreshProviderSessionsForDynamicTools,
};
