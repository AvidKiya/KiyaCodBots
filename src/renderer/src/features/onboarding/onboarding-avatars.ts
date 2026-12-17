import { KIYABOT_CHARACTERS } from "@kiyahub/brand/kiyabot-characters";
import type { AvatarHue } from "@kiyahub/contracts/ipc";

const KIYABOT_JEWEL_HUES: readonly AvatarHue[] = [150, 185, 280, 320, 55, 150];

export type OnboardingAvatarVariant = {
  seed: string;
  hue: AvatarHue;
  animationOffset: number;
};

export function onboardingSessionSeed(): string {
  return `kiyabot-${randomUnit().toString(36).slice(2, 8)}-${Date.now().toString(36)}`;
}

export function createOnboardingAvatarVariant(sessionSeed: string, slot: string): OnboardingAvatarVariant {
  const index = randomInt(KIYABOT_CHARACTERS.length);
  const character = KIYABOT_CHARACTERS[index];
  return {
    seed: `${character?.id ?? "kiya"}:${sessionSeed}:${slot}`,
    hue: KIYABOT_JEWEL_HUES[index] ?? 150,
    animationOffset: index * 0.35 + randomUnit() * 0.5,
  };
}

export function createOnboardingTeam(sessionSeed: string, count: number): OnboardingAvatarVariant[] {
  return Array.from({ length: count }, (_, index) => {
    const character = KIYABOT_CHARACTERS[index % KIYABOT_CHARACTERS.length];
    return {
      seed: `${character?.id ?? "kiya"}:${sessionSeed}:team-${index}`,
      hue: KIYABOT_JEWEL_HUES[index % KIYABOT_JEWEL_HUES.length] ?? 150,
      animationOffset: index * 0.42,
    };
  });
}

function randomInt(maxExclusive: number): number {
  return Math.floor(randomUnit() * maxExclusive);
}

function randomUnit(): number {
  try {
    const values = new Uint32Array(1);
    if (globalThis.crypto?.getRandomValues) {
      globalThis.crypto.getRandomValues(values);
      return (values[0] ?? 0) / 0x1_0000_0000;
    }
  } catch {}
  return Math.random();
}
