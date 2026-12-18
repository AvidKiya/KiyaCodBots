import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/provider";

export const messages = {
  "status.provider.downloadStopped": "دانلود متوقف شد. دوباره تلاش کنید.",
  "status.provider.downloadFailed": "دانلود ناموفق بود. دوباره تلاش کنید.",
  "status.provider.updateWaiting": "به‌روزرسانی پس از پایان نوبت فعلی آغاز می‌شود.",
  "status.provider.confirmContinue": "ادامه",
  "status.provider.confirmCancel": "انصراف",
  "status.provider.retryUnreachable": "{provider} نمی‌تواند به سرور متصل شود. تلاش {attempt} از {maxAttempts}.",
  "status.provider.retryServerError": "سرور {provider} شلوغ است یا خطا دارد. تلاش {attempt} از {maxAttempts}.",
  "status.provider.retryUnreachableAgain": "{provider} به سرور متصل نشد و دوباره تلاش می‌کند.",
  "status.provider.retryServerErrorAgain": "سرور {provider} شلوغ است یا خطا دارد. {provider} دوباره تلاش می‌کند.",
  "status.provider.modelRetryUnreachable": "{provider} به ارائه‌دهنده مدل متصل نشد. تلاش مجدد: {attempt}.",
  "status.provider.modelRetryServerError": "ارائه‌دهنده مدل شلوغ است یا خطا دارد. تلاش مجدد {provider}: {attempt}.",
  "status.provider.modelRetryOutOfMemory":
    "حافظه سرور مدل برای این گفتگو پر شد. تلاش مجدد {provider}: {attempt}. گفتگوی جدید حافظه کمتری می‌برد.",
  "status.provider.modelRetryRateLimited": "محدودیت نرخ درخواست ارائه‌دهنده مدل. تلاش مجدد {provider}: {attempt}.",
  "status.provider.endpointRetryNotFound":
    "KiyaCodBots نشانی {host} برای «{provider}» را پیدا نکرد. تلاش مجدد: {attempt}.",
  "status.provider.endpointRetryRefused": "«{provider}» در {host} اتصال را نمی‌پذیرد. تلاش مجدد: {attempt}.",
  "status.provider.endpointRetryCertificate": "گواهی امنیتی «{provider}» در {host} معتبر نیست. تلاش مجدد: {attempt}.",
  "status.provider.endpointRetryUnreachable": "KiyaCodBots به «{provider}» در {host} متصل نشد. تلاش مجدد: {attempt}.",
  "status.provider.modelRetryRecovered": "ارائه‌دهنده مدل دوباره پاسخ می‌دهد.",
  "status.provider.modelAttemptRetried": "مدل پیش از اتمام متوقف شد. {provider} دوباره تلاش کرد.",
  "status.provider.retryRecovered": "{provider} دوباره از سرور پاسخ می‌گیرد.",
  "status.provider.claudeFastModeNeedsUsageCredits":
    "Claude با سرعت استاندارد پاسخ داد. حالت سریع با اشتراک Claude نیازمند اعتبار مصرفی است.",
  "status.provider.claudeFastModeNotOnPlan": "Claude با سرعت استاندارد پاسخ داد. طرح فعلی شما شامل حالت سریع نیست.",
  "status.provider.claudeFastModeNotFirstParty":
    "Claude با سرعت استاندارد پاسخ داد. حالت سریع فقط با کلید API یا اشتراک مستقیم Anthropic کار می‌کند.",
  "status.provider.claudeFastModeModelNotAllowed":
    "Claude با سرعت استاندارد پاسخ داد. این مدل روی حساب شما از حالت سریع پشتیبانی نمی‌کند.",
  "status.provider.claudeFastModeTurnedOff":
    "Claude با سرعت استاندارد پاسخ داد. حالت سریع در تنظیمات Claude Code یا سازمان شما خاموش است.",
  "status.provider.claudeFastModeUnavailable":
    "Claude با سرعت استاندارد پاسخ داد. حالت سریع برای این نوبت در دسترس نبود.",
  "status.provider.claudeOwnApiKey":
    "Claude Code از کلید API شخصی Anthropic استفاده می‌کند و هزینه آن از اعتبار API محاسبه می‌شود، نه اشتراک Claude.",
  "status.provider.accountRemovesAfterTurn": "این حساب پس از پایان نوبت‌های در حال اجرا حذف می‌شود.",
} as const satisfies PartialTranslation<typeof source>;
