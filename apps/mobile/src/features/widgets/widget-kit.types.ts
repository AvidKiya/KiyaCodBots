import type { WidgetPropsSet } from "./model/widget-props";

export const WIDGET_NAMES = {
  needsYou: "KiyaHubNeedsYou",
  favoriteAgents: "KiyaHubFavoriteAgents",
  recentChats: "KiyaHubRecentChats",
  routines: "KiyaHubRoutines",
  agentActions: "KiyaHubAgentActions",
} as const;

export interface WidgetKitConfiguration {
  agents: { name: string; value: string }[];
}

export interface WidgetKit {
  dir: string;
  update(set: Partial<WidgetPropsSet>, now: number): void;
  configure(options: WidgetKitConfiguration): void;
}

export type WidgetKitLoader = () => WidgetKit | null;
