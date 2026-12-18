import { Button, Typography } from "heroui-native";
import { Linking, View } from "react-native";
import { SettingsContent } from "@/features/settings/components/settings-content";
import { useText } from "@/shared/lib/text";

const SPONSOR_TELEGRAM_URL = "https://t.me/Avid_Kiya";

const SPONSORS = [
  { name: "AvalAI", url: "https://docs.avalai.ir/en/" },
  { name: "Hooshvana", url: "https://hooshvana.ir/" },
  { name: "Liara AI", url: "https://developers.liara.ir/pages/ai" },
  { name: "Metis AI", url: "https://docs.metisai.ir/api/wrapper/" },
  { name: "GapGPT", url: "https://gapgpt.app/platform-v2/docs/quickstart" },
] as const;

export function SponsorsScreen() {
  const { t } = useText();
  const open = (url: string) => void Linking.openURL(url).catch(() => undefined);
  return (
    <SettingsContent>
      <View className="gap-3 rounded-xl border border-border bg-grouped p-4">
        <View className="flex-row flex-wrap items-center gap-2">
          <Typography.Heading type="h3">{t("mobile.settings.sponsors.heroTitle")}</Typography.Heading>
          <View className="rounded-full bg-control px-2 py-0.5">
            <Typography.Paragraph className="text-text-secondary">
              {t("mobile.settings.sponsors.status")}
            </Typography.Paragraph>
          </View>
        </View>
        <Typography.Paragraph className="text-text-secondary">
          {t("mobile.settings.sponsors.heroBody")}
        </Typography.Paragraph>
        <Button onPress={() => open(SPONSOR_TELEGRAM_URL)}>
          <Button.Label>{t("mobile.settings.sponsors.telegramCta")}</Button.Label>
        </Button>
        <Typography.Paragraph className="text-text-secondary">
          {t("mobile.settings.sponsors.telegramForProviders")}
        </Typography.Paragraph>
      </View>

      <Typography.Paragraph className="text-text-secondary">
        {t("mobile.settings.sponsors.forUsers")}
      </Typography.Paragraph>

      {SPONSORS.map((sponsor) => (
        <View key={sponsor.name} className="gap-2 rounded-xl border border-border bg-background p-4">
          <View className="flex-row flex-wrap items-center gap-2">
            <Typography.Heading type="h3">{sponsor.name}</Typography.Heading>
            <View className="rounded-full bg-accent px-2 py-0.5">
              <Typography.Paragraph className="text-white">
                {t("mobile.settings.sponsors.sponsorChip")}
              </Typography.Paragraph>
            </View>
          </View>
          <View className="flex-row flex-wrap gap-2">
            <Button size="sm" variant="secondary" onPress={() => open(sponsor.url)}>
              <Button.Label>{t("mobile.settings.sponsors.buyUsd")}</Button.Label>
            </Button>
            <Button size="sm" variant="secondary" onPress={() => open(sponsor.url)}>
              <Button.Label>{t("mobile.settings.sponsors.buyIrr")}</Button.Label>
            </Button>
          </View>
        </View>
      ))}

      <View className="gap-2 rounded-xl border border-border bg-grouped p-4">
        <Typography.Heading type="h3">{t("mobile.settings.sponsors.whyTitle")}</Typography.Heading>
        <Typography.Paragraph className="text-text-secondary">
          • {t("mobile.settings.sponsors.why1")}
        </Typography.Paragraph>
        <Typography.Paragraph className="text-text-secondary">
          • {t("mobile.settings.sponsors.why2")}
        </Typography.Paragraph>
        <Typography.Paragraph className="text-text-secondary">
          • {t("mobile.settings.sponsors.why3")}
        </Typography.Paragraph>
        <Button variant="secondary" onPress={() => open(SPONSOR_TELEGRAM_URL)}>
          <Button.Label>{t("mobile.settings.sponsors.telegramCta")}</Button.Label>
        </Button>
      </View>
    </SettingsContent>
  );
}
