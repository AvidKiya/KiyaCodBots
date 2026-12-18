import { TelegramMark } from "../settings/brand-marks";
import type { SocialNetworkId } from "./social-networks";

const SOCIAL_MARKS = {
  telegram: TelegramMark,
} satisfies Record<SocialNetworkId, (props: { class?: string | undefined }) => unknown>;

export function SocialNetworkMark(props: { network: SocialNetworkId; class?: string | undefined }) {
  const Mark = SOCIAL_MARKS[props.network];
  return <Mark class={props.class} />;
}
