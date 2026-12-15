import { NOTIFICATION_SOUNDS, type NotificationSound } from "@kiyahub/contracts/notification-relay";
import type { MobileTextKey } from "@kiyahub/i18n/mobile";
import * as Notifications from "expo-notifications";
import { currentText } from "@/shared/lib/text";

export function androidChannelId(sound: NotificationSound | null): string {
  if (sound === null || sound === "default") return `kiyahub.sound.${sound ?? "none"}`;
  return `kiyahub.sound.${sound}.v2`;
}

const SOUND_FILES: Readonly<Record<Exclude<NotificationSound, "default">, string>> = {
  kiyahub: "kiyahub_task.wav",
  warm: "kiyahub_warm.wav",
  mech: "kiyahub_mech.wav",
  bubble: "kiyahub_bubble.wav",
  press: "kiyahub_press.wav",
};

const SOUND_LABELS = {
  kiyahub: "mobile.settings.notifications.sound.kiyahub",
  warm: "mobile.settings.notifications.sound.warm",
  mech: "mobile.settings.notifications.sound.mech",
  bubble: "mobile.settings.notifications.sound.bubble",
  press: "mobile.settings.notifications.sound.press",
  default: "mobile.settings.notifications.sound.defaultAndroid",
} as const satisfies Record<NotificationSound, MobileTextKey>;

export async function createAndroidChannels(): Promise<void> {
  const { t } = currentText();
  for (const sound of Object.keys(SOUND_FILES)) {
    await Notifications.deleteNotificationChannelAsync(`kiyahub.sound.${sound}`);
  }
  for (const sound of NOTIFICATION_SOUNDS) {
    await Notifications.setNotificationChannelAsync(androidChannelId(sound), {
      name: t("mobile.settings.notifications.channel", { sound: t(SOUND_LABELS[sound]) }),
      importance: Notifications.AndroidImportance.HIGH,
      ...(sound === "default" ? {} : { sound: SOUND_FILES[sound] }),
    });
  }
  await Notifications.setNotificationChannelAsync(androidChannelId(null), {
    name: t("mobile.settings.notifications.channelSilent"),
    importance: Notifications.AndroidImportance.HIGH,
    sound: null,
    enableVibrate: false,
  });
}
