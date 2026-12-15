import type { AppThemePalette } from "@kiyahub/contracts/app-appearance";

function clear(color: string, percent: number): string {
  return `color-mix(in srgb, ${color} ${percent}%, transparent)`;
}

function mix(color: string, other: string, percent: number): string {
  return `color-mix(in srgb, ${color}, ${other} ${percent}%)`;
}

function paletteTokens({ scheme, colors }: AppThemePalette): Record<string, string> {
  const raised = scheme === "light" ? mix(colors.canvas, "#ffffff", 70) : colors.surface;
  const tabsBar = scheme === "light" ? mix(colors.canvas, colors.surface, 30) : colors.surface;
  return {
    "--kiyahub-bg-canvas": colors.canvas,
    "--kiyahub-bg-canvas-clear": clear(colors.canvas, 0),
    "--kiyahub-bg-frame": colors.frame,
    "--kiyahub-bg-sidebar": colors.sidebar,
    "--kiyahub-bg-native-sidebar": colors.sidebar,
    "--kiyahub-bg-sheet": raised,
    "--kiyahub-bg-sheet-inset": colors.frame,
    "--kiyahub-bg-grouped": raised,
    "--kiyahub-bg-surface": raised,
    "--kiyahub-bg-surface-raised": mix(raised, colors.text, 3),
    "--kiyahub-bg-control": raised,
    "--kiyahub-bg-control-hover": mix(raised, colors.text, 4),
    "--kiyahub-bg-control-active": mix(raised, colors.text, 8),
    "--kiyahub-tabs-bar-bg": tabsBar,
    "--kiyahub-tabs-pill-bg": scheme === "light" ? raised : mix(colors.surface, colors.text, 8),
    "--kiyahub-marketplace-detail-bg": colors.frame,
    "--kiyahub-bg-overlay": clear(colors.canvas, 92),
    "--kiyahub-bg-glass": clear(raised, 76),
    "--kiyahub-scroll-edge-overlay": clear(colors.canvas, 72),

    "--kiyahub-border": clear(colors.border, 35),
    "--kiyahub-border-strong": clear(colors.border, 50),
    "--kiyahub-border-grouped": colors.border,
    "--kiyahub-dialog-ring": clear(colors.border, 70),
    "--kiyahub-image-outline": clear(colors.border, 60),
    "--kiyahub-hover": clear(colors.text, 5),

    "--kiyahub-text-primary": colors.text,
    "--kiyahub-text-secondary": mix(colors.text, colors.textMuted, 25),
    "--kiyahub-text-muted": colors.textMuted,
    "--kiyahub-text-dim": mix(colors.textMuted, colors.canvas, 30),
    "--kiyahub-text-placeholder": colors.textMuted,
    "--kiyahub-text-readable": colors.textMuted,
    "--kiyahub-text-grouped-secondary": colors.textMuted,
    "--kiyahub-settings-text-muted": colors.textMuted,

    "--kiyahub-surface-light": colors.text,
    "--kiyahub-text-on-light": colors.canvas,
    "--kiyahub-text-muted-on-light": clear(colors.canvas, 64),
    "--kiyahub-text-dim-on-light": clear(colors.canvas, 40),
    "--kiyahub-border-on-light": clear(colors.canvas, 16),

    "--kiyahub-accent": colors.accent,
    "--kiyahub-accent-hover": mix(colors.accent, colors.text, 15),
    "--kiyahub-accent-text": colors.accent,
    "--kiyahub-accent-soft": clear(colors.accent, 16),
    "--kiyahub-accent-strong": clear(colors.accent, 34),
    "--kiyahub-text-on-accent": colors.accentForeground,

    "--kiyahub-success": colors.success,
    "--kiyahub-success-text": colors.success,
    "--kiyahub-success-soft": clear(colors.success, 14),
    "--kiyahub-success-wash": clear(colors.success, 6),
    "--kiyahub-warning": colors.warning,
    "--kiyahub-warning-text": colors.warning,
    "--kiyahub-warning-soft": clear(colors.warning, 14),
    "--kiyahub-danger": colors.danger,
    "--kiyahub-danger-hover": mix(colors.danger, colors.text, 15),
    "--kiyahub-danger-text": colors.danger,
    "--kiyahub-danger-soft": clear(colors.danger, 14),
    "--kiyahub-danger-soft-hover": clear(colors.danger, 22),
    "--kiyahub-danger-focus": clear(colors.danger, 36),
    "--kiyahub-danger-border": clear(colors.danger, 45),
  };
}

let applied: string[] = [];

export function applyThemePalette(palette: AppThemePalette | null): void {
  const style = document.documentElement.style;
  for (const name of applied) style.removeProperty(name);
  applied = [];
  if (palette === null) return;
  for (const [name, value] of Object.entries(paletteTokens(palette))) {
    style.setProperty(name, value);
    applied.push(name);
  }
}
