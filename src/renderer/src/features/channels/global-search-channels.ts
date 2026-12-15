import { coordinatorText } from "@kiyahub/contracts/coordinator-text";
import type { ChannelSummary } from "@kiyahub/contracts/ipc";
import type { GlobalSearchChannel } from "@kiyahub/ui/components/GlobalSearch";

export function globalSearchChannels(
  channels: ChannelSummary[],
  localize: (text: string) => string,
): GlobalSearchChannel[] {
  return channels
    .filter((channel) => !channel.archived)
    .map((channel) => ({
      id: channel.id,
      name: channel.name,
      detail: channel.lastMessage
        ? `${channel.lastMessage.authorName}: ${coordinatorText(channel.lastMessage.author, channel.lastMessage.text, localize)}`
        : undefined,
    }));
}
