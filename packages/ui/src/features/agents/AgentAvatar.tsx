import { type AvatarMood, avatarMoodPresentation } from "@kiyahub/brand/bloub-avatar-motion";
import {
  KIYABOT_STYLE_EVENT,
  kiyabotCharacterForSeed,
  readCharacterOverridesFromStorage,
  resolveKiyaBotCharacter,
} from "@kiyahub/brand/kiyabot-characters";
import type { AgentStepActivity, AvatarColor, AvatarHue } from "@kiyahub/contracts/ipc";
import type { ExpressionId } from "@norbert_bodziony/bloub";
import { PlushBot, type PlushState, type PlushTransition } from "@norbert_bodziony/bloub/plush";
import { createEffect, createMemo, createSignal, onSettled, Show } from "solid-js";
import { useAmbientMotion } from "../../ambient-motion";
import {
  AVATAR_EXPRESSIONS,
  type AvatarMotion,
  avatarHeadColor,
  type SupportedAvatarSilhouetteId,
} from "../../bloub-avatar";
import type { AgentProfile } from "../../data";

const AVATAR_FPS = 30;
const BACKGROUND_AVATAR_FPS = 24;
const WORKING_FACE_MIN_MS = 3200;
const WORKING_FACE_MAX_MS = 6500;
const BUSY_MOODS: ReadonlySet<AvatarMood> = new Set(["working", "connecting"]);
const STATIC_MOTIONS: ReadonlySet<AvatarMotion> = new Set(["idle", "hover"]);
const HOVER_GROUP = ".agent-row, .agent-card, .kiyabot-hub-char-card, .first-agent-suggestion-card";

type HoverReaction = { state: PlushState; expression: ExpressionId };
const HOVER_REACTIONS: readonly HoverReaction[] = [
  { state: "wink", expression: "heureux" },
  { state: "wide", expression: "curieux" },
  { state: "idle", expression: "heureux" },
  { state: "notify", expression: "attentif" },
];
const FALLBACK_HOVER: HoverReaction = { state: "wink", expression: "heureux" };

const PLUSH_BODY_STYLE: Record<string, string> = {
  width: "100%",
  height: "100%",
};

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
  /** Disable the KiyaBot orbital halo ring when embedding inside ultra-tiny pickers. */
  hideOrbit?: boolean;
  class?: string;
  style?: Record<string, string>;
}

/**
 * KiyaBot Live 3D Orbital Plush Avatar (by KiyaHub).
 * Renders a real-time soft-body 3D PlushBot with pointer-tracking eyes, blinking,
 * breathing, playful hover winks, live mood morphing, AND user-customizable colors,
 * silhouettes, and animated orbital halo geometry synced live across the app.
 */
export function AgentAvatar(props: AgentAvatarProps) {
  let element: HTMLSpanElement | undefined;
  const seed = createMemo(() => props.seed ?? props.agent?.avatarSeed ?? "kiya");
  const motion = (): AvatarMotion => props.motion ?? "hover";
  const url = createMemo(() => (props.url !== undefined ? props.url : (props.agent?.avatarUrl ?? null)));
  const mood = (): AvatarMood => props.mood ?? "idle";
  const [overrides, setOverrides] = createSignal(readCharacterOverridesFromStorage());
  const baseCharacter = createMemo(() => kiyabotCharacterForSeed(seed()));
  const character = createMemo(() => resolveKiyaBotCharacter(baseCharacter(), overrides()[baseCharacter().id]));
  const ambientMotion = useAmbientMotion();
  const [imageFailed, setImageFailed] = createSignal(false);
  const [interacting, setInteracting] = createSignal(false);
  const [hoverReaction, setHoverReaction] = createSignal<HoverReaction | null>(null);
  const [workingFace, setWorkingFace] = createSignal<ExpressionId | null>(null);
  const [prefersReduced, setPrefersReduced] = createSignal(false);
  const [documentFocused, setDocumentFocused] = createSignal(true);

  createEffect(
    () => url(),
    () => {
      setImageFailed(false);
    },
  );

  const moodInfo = createMemo(() => avatarMoodPresentation(mood()));
  const isBusy = () => BUSY_MOODS.has(mood()) && ambientMotion() && props.paused !== true;
  const resolvedShape = createMemo<SupportedAvatarSilhouetteId>(() => props.shape ?? character().plushShape);
  const resolvedColor = createMemo(() => {
    const customOverride = overrides()[baseCharacter().id];
    if (customOverride?.plushColor) return character().plushColor;
    if (props.color) return props.color;
    if (props.hue !== undefined && props.hue !== null) return avatarHeadColor(seed(), props.hue, null);
    if (props.agent?.avatarColor) return props.agent.avatarColor;
    if (props.agent?.avatarHue !== undefined && props.agent?.avatarHue !== null) {
      return avatarHeadColor(seed(), props.agent.avatarHue, null);
    }
    return character().plushColor;
  });

  const resolvedState = createMemo<PlushState>(() => {
    if (mood() === "asleep") return "asleep";
    if (mood() === "failed") return "failed";
    if (mood() === "connecting") return "notify";
    const reaction = hoverReaction();
    if (interacting() && reaction) return reaction.state;
    if (mood() === "working" || props.activity) return "thinking";
    return "idle";
  });

  const resolvedExpression = createMemo<ExpressionId>(() => {
    if (props.expression) return props.expression;
    const reaction = hoverReaction();
    if (interacting() && reaction) return reaction.expression;
    const face = workingFace();
    if (mood() === "working" && props.workingFaces && face) return face;
    return moodInfo().expression ?? character().restingExpression;
  });

  const animated = () =>
    !props.paused &&
    !prefersReduced() &&
    ((props.followPointer && documentFocused()) ||
      isBusy() ||
      !STATIC_MOTIONS.has(motion()) ||
      interacting() ||
      ambientMotion());

  const frameRate = () => (interacting() || props.followPointer || isBusy() ? AVATAR_FPS : BACKGROUND_AVATAR_FPS);

  createEffect(
    () => mood() === "working" && Boolean(props.workingFaces) && !prefersReduced() && ambientMotion(),
    (cycling) => {
      if (!cycling) return;
      let timer = 0;
      const tick = () => {
        timer = window.setTimeout(
          () => {
            const choices = AVATAR_EXPRESSIONS.filter((id) => id !== workingFace());
            setWorkingFace(choices[Math.floor(Math.random() * choices.length)] ?? "attentif");
            tick();
          },
          WORKING_FACE_MIN_MS + Math.random() * (WORKING_FACE_MAX_MS - WORKING_FACE_MIN_MS),
        );
      };
      tick();
      return () => window.clearTimeout(timer);
    },
  );

  onSettled(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const syncReduced = () => setPrefersReduced(media?.matches ?? false);
    const syncFocus = () => setDocumentFocused(document.hasFocus());
    const syncOverrides = () => setOverrides(readCharacterOverridesFromStorage());
    syncReduced();
    syncFocus();
    syncOverrides();
    media?.addEventListener?.("change", syncReduced);
    window.addEventListener("focus", syncFocus);
    window.addEventListener("blur", syncFocus);
    window.addEventListener(KIYABOT_STYLE_EVENT, syncOverrides);
    window.addEventListener("storage", syncOverrides);

    const group = element?.closest<HTMLElement>(HOVER_GROUP);
    const target = group ?? element;
    const onEnter = () => {
      if (!interacting()) {
        const choices = HOVER_REACTIONS.filter((r) => r !== hoverReaction());
        setHoverReaction(choices[Math.floor(Math.random() * choices.length)] ?? FALLBACK_HOVER);
      }
      setInteracting(true);
    };
    const onLeave = () => setInteracting(false);
    target?.addEventListener("pointerenter", onEnter);
    target?.addEventListener("pointerleave", onLeave);

    return () => {
      media?.removeEventListener?.("change", syncReduced);
      window.removeEventListener("focus", syncFocus);
      window.removeEventListener("blur", syncFocus);
      window.removeEventListener(KIYABOT_STYLE_EVENT, syncOverrides);
      window.removeEventListener("storage", syncOverrides);
      target?.removeEventListener("pointerenter", onEnter);
      target?.removeEventListener("pointerleave", onLeave);
    };
  });

  const className = () => `agent-avatar kiyabot-live-avatar agent-avatar-motion-${motion()} ${props.class ?? ""}`;
  const customStyle = (): Record<string, string> => ({
    ...props.style,
    "--kiyabot-orb-accent": character().accent,
    "--kiyabot-orb-secondary": character().orbitSecondary,
    "--kiyabot-orb-glow": character().glow,
    ...(isBusy() ? { "--agent-avatar-breathe": "0.035" } : {}),
  });

  return (
    <Show
      when={url() && !imageFailed()}
      fallback={
        <span
          ref={element}
          class={`${className()} agent-avatar-bloub kiyabot-plush-3d`}
          style={customStyle()}
          data-avatar="kiyabot-live-3d"
          data-character={character().id}
          data-orbit={character().orbitStyle}
          data-mood={mood()}
          data-busy={isBusy() ? "true" : undefined}
          aria-hidden="true"
        >
          <Show when={!props.hideOrbit}>
            <span class="kiyabot-orbit-halo kiyabot-orbit-back" aria-hidden="true" />
          </Show>
          <span class="kiyabot-plush-stage" aria-hidden="true">
            <Show
              when={!prefersReduced()}
              fallback={
                <PlushBot
                  size={100}
                  shape={resolvedShape()}
                  color={resolvedColor()}
                  expression={resolvedExpression()}
                  state={resolvedState()}
                  frozenAt={0}
                  eyeScale={props.eyeScale ?? 1.12}
                  ariaLabel=""
                  class="bloub-avatar-svg"
                  style={PLUSH_BODY_STYLE}
                />
              }
            >
              <PlushBot
                size={100}
                shape={resolvedShape()}
                color={resolvedColor()}
                expression={resolvedExpression()}
                state={resolvedState()}
                transition={props.transition ?? "pop"}
                paused={!animated()}
                fps={frameRate()}
                autoPause
                initialPhase={props.animationOffset ?? avatarAnimationPhase(seed())}
                follow={props.followPointer ?? true}
                eyeScale={props.eyeScale ?? 1.12}
                ariaLabel=""
                class="bloub-avatar-svg"
                style={PLUSH_BODY_STYLE}
              />
            </Show>
          </span>
          <Show when={!props.hideOrbit}>
            <span class="kiyabot-orbit-halo kiyabot-orbit-front" aria-hidden="true">
              <span class="kiyabot-orbit-dot" aria-hidden="true" />
            </span>
          </Show>
        </span>
      }
    >
      <span
        ref={element}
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

function avatarAnimationPhase(seed: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return ((hash >>> 0) / 0x100000000) * 1.4;
}
