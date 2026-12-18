import { Badge, Button, Text } from "@openbot/ui";
import { For } from "solid-js";
import { useText } from "../../text";
import { IRANIAN_PROVIDER_PRESETS } from "../custom-providers/custom-provider-presets";
import { PageHeader, type PageHeaderFrame } from "../window/PageHeader";
import { SPONSOR_TELEGRAM_URL } from "./sponsors";
import "./sponsors.css";

export interface SponsorsPageProps {
  headerFrame?: PageHeaderFrame | undefined;
  onClose: () => void;
  onOpenLink: (url: string) => void;
}

export function SponsorsPage(props: SponsorsPageProps) {
  const { t } = useText();
  const openTelegram = () => props.onOpenLink(SPONSOR_TELEGRAM_URL);
  return (
    <section
      class="hosted-pricing-page sponsors-page"
      aria-labelledby="sponsors-title"
      onKeyDown={(event) => {
        if (event.key === "Escape" || event.defaultPrevented) return;
        if (event.target instanceof Node && !event.currentTarget.contains(event.target)) return;
        event.preventDefault();
        props.onClose();
      }}
    >
      <PageHeader
        class="hosted-pricing-header"
        title={t("sponsors.title")}
        headingId="sponsors-title"
        frame={props.headerFrame}
        onBack={() => props.onClose()}
      />
      <div class="hosted-pricing-scroll sponsors-page-body">
        <section class="sponsors-hero">
          <div class="sponsors-hero-head">
            <h2 class="sponsors-hero-title">{t("sponsors.heroTitle")}</h2>
            <Badge variant="secondary">{t("sponsors.status")}</Badge>
          </div>
          <Text variant="body" tone="muted">
            {t("sponsors.heroBody")}
          </Text>
          <div class="sponsors-hero-actions">
            <Button type="button" onClick={openTelegram}>
              {t("sponsors.telegramCta")}
            </Button>
          </div>
          <Text variant="caption" tone="muted">
            {t("sponsors.telegramForProviders")}
          </Text>
        </section>

        <section class="sponsors-grid-section" aria-label={t("sponsors.title")}>
          <Text variant="caption" tone="muted">
            {t("sponsors.forUsers")}
          </Text>
          <div class="sponsors-grid">
            <For each={IRANIAN_PROVIDER_PRESETS}>
              {(preset) => (
                <article class="sponsors-card">
                  <div class="sponsors-card-head">
                    <span class="sponsors-card-name">{preset.name}</span>
                    <Badge variant="success-light">{t("sponsors.sponsorChip")}</Badge>
                  </div>
                  <div class="sponsors-card-badges">
                    <For each={preset.badges}>{(badge) => <Badge variant={badge.variant}>{t(badge.key)}</Badge>}</For>
                  </div>
                  <Text variant="caption" tone="muted" class="sponsors-card-description">
                    {t(preset.descriptionKey)}
                  </Text>
                  <div class="sponsors-card-actions">
                    <Button type="button" size="sm" variant="outline" onClick={() => props.onOpenLink(preset.docsUrl)}>
                      {t("sponsors.buyUsd")}
                    </Button>
                    <Button type="button" size="sm" variant="outline" onClick={() => props.onOpenLink(preset.docsUrl)}>
                      {t("sponsors.buyIrr")}
                    </Button>
                  </div>
                </article>
              )}
            </For>
          </div>
        </section>

        <section class="sponsors-why">
          <h3 class="sponsors-section-title">{t("sponsors.whyTitle")}</h3>
          <ul class="sponsors-why-list">
            <li>{t("sponsors.why1")}</li>
            <li>{t("sponsors.why2")}</li>
            <li>{t("sponsors.why3")}</li>
          </ul>
          <div class="sponsors-cta">
            <Text>{t("sponsors.telegramForProviders")}</Text>
            <Button type="button" variant="outline" onClick={openTelegram}>
              {t("sponsors.telegramCta")}
            </Button>
          </div>
        </section>
      </div>
    </section>
  );
}
