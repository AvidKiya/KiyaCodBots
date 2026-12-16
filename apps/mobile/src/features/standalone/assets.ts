import type { KiyaBotCharacterId } from "@kiyahub/brand/kiyabot-characters";
import type { ImageSourcePropType } from "react-native";

// Bundled 512x512 WebP portraits so all 6 KiyaBot orbital characters render offline in Android APK.
export const KIYABOT_MOBILE_AVATARS: Record<KiyaBotCharacterId, ImageSourcePropType> = {
  kiya: require("../../../assets/characters/kiya-orchestrator.webp"),
  nova: require("../../../assets/characters/nova-coder.webp"),
  sayeh: require("../../../assets/characters/sayeh-research.webp"),
  artin: require("../../../assets/characters/artin-creative.webp"),
  radar: require("../../../assets/characters/radar-security.webp"),
  soroush: require("../../../assets/characters/soroush-automation.webp"),
};
