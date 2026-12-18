export const SOCIAL_NETWORK_IDS = ["telegram"] as const;

export type SocialNetworkId = (typeof SOCIAL_NETWORK_IDS)[number];

export interface SocialNetwork {
  id: SocialNetworkId;
  name: string;
  handle: string;
  kind: "profile" | "community";
  compose: "text" | "link" | "copy";
}

export const SOCIAL_NETWORKS: Record<SocialNetworkId, SocialNetwork> = {
  telegram: { id: "telegram", name: "Telegram", handle: "@Avid_Kiya", kind: "community", compose: "link" },
};
