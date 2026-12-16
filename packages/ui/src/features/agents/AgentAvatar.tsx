import { kiyabotCharacterForSeed } from "@kiyahub/brand/kiyabot-characters";
import type { AvatarMood } from "@kiyahub/brand/bloub-avatar-motion";
import type { AgentStepActivity, AvatarColor, AvatarHue } from "@kiyahub/contracts/ipc";
import type { ExpressionId } from "@norbert_bodziony/bloub";
import type { PlushTransition } from "@norbert_bodziony/bloub/plush";
import { createEffect, createMemo, createSignal, Show } from "solid-js";
import { useAmbientMotion } from "../../ambient-motion";
import type { AvatarMotion, SupportedAvatarSilhouetteId } from "../../bloub-avatar";
import type { AgentProfile } from "../../data";

const BUSY_MOODS: ReadonlySet<AvatarMood> = new Set(["working", "connecting"]);

interface AgentAvatarProps {
  agent?: Pick<AgentProfile, "avatarSeed" | "avatarHue" | "avatarColor" | "avatarUrl"> | undefined;
  seed?: string | undefined;
  hue?: AvatarHue | null;
  color?: AvatarColor | null | undefined;
  url?: string | null | undefined;
  motion?: AvatarMotion;
  mood?: AvatarMood;
  animationOffset?: number;
  shape?: SupportedAvatarSilhouetteId;
  expression?: ExpressionId;
  transition?: PlushTransition;
  followPointer?: boolean;
  workingFaces?: boolean;
  activity?: AgentStepActivity | null | undefined;
  eyeScale?: number;
  paused?: boolean;
  class?: string;
  style?: Record<string, string>;
}

/**
 * KiyaBot Orbital-Bot Avatar (by KiyaHub).
 * Renders the user's custom uploaded photo when set, otherwise maps every agent
 * deterministically to one of the 6 bespoke 3D KiyaBot orbital robot characters
 * with a mood-reactive Aurora Orbital Glass glow ring.
 */
export function AgentAvatar(props: AgentAvatarProps) {
  const seed = createMemo(() => props.seed ?? props.agent?.avatarSeed ?? "kiya");
  const motion = () => props.motion ?? "hover";
  const url = createMemo(() => (props.url !== undefined ? props.url : (props.agent?.avatarUrl ?? null)));
  const mood = (): AvatarMood => props.mood ?? "idle";
  const character = createMemo(() => kiyabotCharacterForSeed(seed()));
  const [imageFailed, setImageFailed] = createSignal(false);
  createEffect(
    () => url(),
    () => {
      setImageFailed(false);
    },
  );
  const ambientMotion = useAmbientMotion();
  const isBusy = () => BUSY_MOODS.has(mood()) && ambientMotion() && props.paused !== true;
  const className = () => `agent-avatar kiyabot-orb-avatar agent-avatar-motion-${motion()} ${props.class ?? ""}`;
  const customStyle = (): Record<string, string> => ({
    ...props.style,
    "--kiyabot-orb-accent": character().accent,
    "--kiyabot-orb-glow": character().glow,
    ...(isBusy() ? { "--agent-avatar-breathe": "0.04" } : {}),
  });

  return (
    <Show
      when={url() && !imageFailed()}
      fallback={
        <span
          class={`${className()} kiyabot-orb-character`}
          style={customStyle()}
          data-avatar="kiyabot-orb"
          data-character={character().id}
          data-mood={mood()}
          data-busy={isBusy() ? "true" : undefined}
          aria-hidden="true"
        >
          <img
            src={character().avatarDataUri}
            alt=""
            draggable={false}
            class="kiyabot-orb-image"
          />
          <span class="kiyabot-orb-ring" aria-hidden="true" />
        </span>
      }
    >
      <span
        class={`${className()} agent-avatar-custom`}
        style={customStyle()}
        data-avatar="image"
        data-mood={mood()}
        data-breathe={isBusy() ? "0.03" : undefined}
        aria-hidden="true"
      >
        <img src={url() ?? ""} alt="" draggable={false} onError={() => setImageFailed(true)} />
      </span>
    </Show>
  );
}
