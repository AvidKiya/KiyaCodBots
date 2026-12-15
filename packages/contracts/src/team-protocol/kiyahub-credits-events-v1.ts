import { isDynamicRecord } from "../runtime-values";

export const KIYAHUB_CREDITS_EVENTS_CAPABILITY = "kiyahub-credits-events-v1";

export type KiyaHubCreditsEvent = { type: "kiyahub-credits-changed" };

export function kiyaHubCreditsEvent(value: unknown): KiyaHubCreditsEvent | null {
  if (!isDynamicRecord(value) || value.type !== "kiyahub-credits-changed") return null;
  return { type: "kiyahub-credits-changed" };
}
