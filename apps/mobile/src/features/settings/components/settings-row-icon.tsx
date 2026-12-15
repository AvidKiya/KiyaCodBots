import { useCSSVariable } from "uniwind";
import type { KiyaHubIcon } from "@/shared/ui/icons";

const TONE_COLORS = {
  muted: "--kiyahub-text-grouped-secondary",
  accent: "--kiyahub-accent",
  danger: "--kiyahub-danger-text",
} as const;

export function RowIcon({ icon: Icon, tone = "muted" }: { icon: KiyaHubIcon; tone?: keyof typeof TONE_COLORS }) {
  const color = String(useCSSVariable(TONE_COLORS[tone]));
  return <Icon size={20} color={color} />;
}
