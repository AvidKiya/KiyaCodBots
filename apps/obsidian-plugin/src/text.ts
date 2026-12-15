import type { AppTranslate, MessageCatalog, TranslatedLocale } from "@kiyahub/i18n";
import { localeDirection, resolveLocale } from "@kiyahub/i18n/locale";
import { createTranslate } from "@kiyahub/i18n/message";
import { getLanguage } from "obsidian";

declare const KIYAHUB_CATALOGS: Record<TranslatedLocale, MessageCatalog>;

const locale = resolveLocale("system", getLanguage());
export const direction = localeDirection(locale);
export const t: AppTranslate = createTranslate({
  locale,
  sourceLocale: "en",
  source: KIYAHUB_CATALOGS.en,
  translation: KIYAHUB_CATALOGS[locale],
});
