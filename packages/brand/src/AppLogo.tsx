import { createEffect, createSignal, flush, onCleanup } from "solid-js";
import {
  APP_LOGO_CORNER,
  APP_LOGO_SIZE,
  KIYAHUB_HEX_INNER,
  KIYAHUB_HEX_OUTER,
  KIYAHUB_K_ARMS,
  KIYAHUB_K_STEM,
  KIYAHUB_NODES,
} from "./app-logo-shape";

export type AppLogoAnimation = "none" | "blink" | "look-around" | "surprised";
export type AppLogoVariant = "production" | "dev" | "preview";

export interface AppLogoProps {
  variant: AppLogoVariant;
  animation?: AppLogoAnimation;
  interactive?: boolean;
  pointerArea?: HTMLElement | undefined;
  class?: string;
}

const TILT_RANGE = { x: 2.8, y: 2.2 };
const AREA_TILT_RANGE = { x: 7, y: 5.5 };
const PULSE_PERIOD = 4_800;
const PULSE_DURATION = 420;
const FIRST_PULSE_DELAY = 2_112;

export function AppLogo(props: AppLogoProps) {
  const [clickReaction, setClickReaction] = createSignal(false);
  const [easterEgg, setEasterEgg] = createSignal(false);
  const [blinking, setBlinking] = createSignal(false);
  const className = () => ["app-logo", props.class].filter(Boolean).join(" ");
  const animation = () => props.animation ?? "none";
  let clickReactionTimer: number | undefined;
  let easterEggTimer: number | undefined;
  let logoElement: SVGSVGElement | undefined;
  let rapidClicks: number[] = [];

  function shouldReduceMotion(): boolean {
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  }

  function setEmblemOffset(x: number, y: number): void {
    const range = props.pointerArea ? AREA_TILT_RANGE : TILT_RANGE;
    logoElement?.style.setProperty("--app-logo-eye-x", `${x * range.x}%`);
    logoElement?.style.setProperty("--app-logo-eye-y", `${y * range.y}%`);
  }

  function resetEmblemOffset(): void {
    setEmblemOffset(0, 0);
  }

  function lookAt(event: PointerEvent, area: Element): void {
    if (!props.interactive || shouldReduceMotion()) return;
    if (event.pointerType && event.pointerType !== "mouse") return;
    const logo = logoElement?.getBoundingClientRect();
    if (!logo) return;
    const bounds = area.getBoundingClientRect();
    const centerX = logo.left + logo.width / 2;
    const centerY = logo.top + logo.height / 2;
    const reachX = Math.max(centerX - bounds.left, bounds.right - centerX);
    const reachY = Math.max(centerY - bounds.top, bounds.bottom - centerY);
    const x = Math.max(-1, Math.min(1, (event.clientX - centerX) / reachX));
    const y = Math.max(-1, Math.min(1, (event.clientY - centerY) / reachY));
    setEmblemOffset(x, y);
  }

  function handlePointerMove(event: PointerEvent): void {
    if (!props.pointerArea && logoElement) lookAt(event, logoElement);
  }

  function handlePointerLeave(): void {
    if (!props.pointerArea) resetEmblemOffset();
  }

  function triggerClickReaction(): void {
    if (!props.interactive || shouldReduceMotion()) return;
    window.clearTimeout(clickReactionTimer);
    flush(() => setClickReaction(false));
    void logoElement?.getBoundingClientRect();
    flush(() => setClickReaction(true));
    clickReactionTimer = window.setTimeout(() => setClickReaction(false), 360);
  }

  function registerRapidClick(): void {
    if (!props.interactive || shouldReduceMotion()) return;
    const now = performance.now();
    rapidClicks = [...rapidClicks.filter((time) => now - time < 900), now];
    if (rapidClicks.length < 5) return;

    rapidClicks = [];
    window.clearTimeout(easterEggTimer);
    flush(() => setEasterEgg(false));
    void logoElement?.getBoundingClientRect();
    flush(() => setEasterEgg(true));
    easterEggTimer = window.setTimeout(() => setEasterEgg(false), 1200);
  }

  function handleClick(): void {
    triggerClickReaction();
    registerRapidClick();
  }

  function handleKeyDown(event: KeyboardEvent): void {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    triggerClickReaction();
  }

  createEffect(
    () => props.pointerArea,
    (area) => {
      if (!area) return;
      const handleAreaPointerMove = (event: PointerEvent) => lookAt(event, area);
      const handleAreaClick = (event: MouseEvent) => {
        if (event.target instanceof Node && logoElement?.contains(event.target)) return;
        handleClick();
      };
      area.addEventListener("pointermove", handleAreaPointerMove);
      area.addEventListener("pointerleave", resetEmblemOffset);
      area.addEventListener("click", handleAreaClick);
      return () => {
        area.removeEventListener("pointermove", handleAreaPointerMove);
        area.removeEventListener("pointerleave", resetEmblemOffset);
        area.removeEventListener("click", handleAreaClick);
      };
    },
  );

  createEffect(
    () => animation() === "blink",
    (pulses) => {
      if (!pulses) return;
      let pulseEndTimer: number | undefined;
      let pulseInterval: number | undefined;
      const pulse = () => {
        if (shouldReduceMotion()) return;
        setBlinking(true);
        pulseEndTimer = window.setTimeout(() => setBlinking(false), PULSE_DURATION);
      };
      const firstPulseTimer = window.setTimeout(() => {
        pulse();
        pulseInterval = window.setInterval(pulse, PULSE_PERIOD);
      }, FIRST_PULSE_DELAY);
      return () => {
        window.clearTimeout(firstPulseTimer);
        window.clearInterval(pulseInterval);
        window.clearTimeout(pulseEndTimer);
        setBlinking(false);
      };
    },
  );

  onCleanup(() => {
    globalThis.clearTimeout(clickReactionTimer);
    globalThis.clearTimeout(easterEggTimer);
  });

  return (
    <svg
      ref={(element) => (logoElement = element)}
      class={className()}
      data-animation={animation()}
      data-blink={blinking() ? "" : undefined}
      data-click-reaction={clickReaction() ? "wink" : undefined}
      data-easter-egg={easterEgg() ? "party" : undefined}
      data-interactive={props.interactive ? "true" : undefined}
      data-variant={props.variant}
      viewBox={`0 0 ${APP_LOGO_SIZE} ${APP_LOGO_SIZE}`}
      aria-hidden={props.interactive ? undefined : "true"}
      aria-label={props.interactive ? "Animate KiyaHub logo" : undefined}
      role={props.interactive ? "button" : undefined}
      tabindex={props.interactive ? 0 : undefined}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
    >
      <rect
        class="app-logo-background"
        width={APP_LOGO_SIZE}
        height={APP_LOGO_SIZE}
        rx={APP_LOGO_CORNER}
        ry={APP_LOGO_CORNER}
      />
      <rect
        class="app-logo-rim"
        x={2}
        y={2}
        width={APP_LOGO_SIZE - 4}
        height={APP_LOGO_SIZE - 4}
        rx={APP_LOGO_CORNER - 2}
        ry={APP_LOGO_CORNER - 2}
      />
      <g class="app-logo-eye-motion">
        <path class="app-logo-hex" d={KIYAHUB_HEX_OUTER} />
        <path class="app-logo-hex-inner" d={KIYAHUB_HEX_INNER} />
        <path class="app-logo-eye app-logo-eye-left" d={KIYAHUB_K_STEM} />
        <path class="app-logo-eye app-logo-eye-right" d={KIYAHUB_K_ARMS} />
        {KIYAHUB_NODES.map((node) => (
          <circle class="app-logo-node" cx={node.cx} cy={node.cy} r={node.r} />
        ))}
      </g>
    </svg>
  );
}
