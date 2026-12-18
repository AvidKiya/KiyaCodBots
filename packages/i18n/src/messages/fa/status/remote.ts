import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/remote";

export const messages = {
  "status.remote.setupMacOnly": "تنظیم مجوزها فقط روی macOS در دسترس است.",
  "status.remote.setupInstallHost": "مؤلفه میزبان دسکتاپ از راه دور را نصب کنید و دوباره بررسی نمایید.",
  "status.remote.setupUpdateRuntime": "برای بررسی مجوزهای macOS، زمان اجرای دسکتاپ از راه دور را به‌روزرسانی کنید.",
  "status.remote.setupCheckFailed": "Sunshine نتوانست بررسی مجوزها را کامل کند. نشست میزبان را بررسی نمایید.",
  "status.remote.setupServiceFailed":
    "سرویس دسکتاپ از راه دور آغاز نشد. بررسی کنید که کاربر macOS نشست گرافیکی فعال داشته باشد.",
  "status.remote.connectingSunshine": "در حال اتصال از طریق Sunshine…",
  "status.remote.switchingMonitor": "در حال تغییر نمایشگر اشتراکی…",
  "status.remote.controlConnected": "کنترل از راه دور متصل شد.",
  "status.remote.controlFailed": "کنترل از راه دور ناموفق بود.",
  "status.remote.stagePreferences": "در حال بارگذاری ترجیحات محلی گفتگو: {reason}",
  "status.remote.stageConnection": "در حال اتصال به دسکتاپ: {reason}",
  "status.remote.stageCompatibility": "در حال بررسی سازگاری دسکتاپ: {reason}",
  "status.remote.stageAgents": "در حال بارگذاری عامل‌ها: {reason}",
  "status.remote.stageReads": "در حال بارگذاری وضعیت خوانده‌شده: {reason}",
  "status.remote.suspendedDetail": "پیش از اتصال، اپلیکیشن موبایل یا دسکتاپ KiyaCodBots را به‌روزرسانی کنید.\n{detail}",
  "status.remote.cooldownDetail": "اتصال پس از {limit} تلاش ناموفق بود. تلاش مجدد در {minutes}:{seconds}.\n{detail}",
  "status.remote.cooldown": "اتصال پس از {limit} تلاش ناموفق بود. تلاش مجدد در {minutes}:{seconds}.",
  "status.remote.connectionLostDetail": {
    one: "اتصال قطع شد. تلاش مجدد تا {count} ثانیه.\n{detail}",
    other: "اتصال قطع شد. تلاش مجدد تا {count} ثانیه.\n{detail}",
  },
  "status.remote.connectionLost": {
    one: "اتصال قطع شد. تلاش مجدد تا {count} ثانیه.",
    other: "اتصال قطع شد. تلاش مجدد تا {count} ثانیه.",
  },
  "status.remote.attemptFailedDetail": {
    one: "تلاش برای اتصال ناموفق بود. تلاش مجدد تا {count} ثانیه.\n{detail}",
    other: "تلاش برای اتصال ناموفق بود. تلاش مجدد تا {count} ثانیه.\n{detail}",
  },
  "status.remote.attemptFailed": {
    one: "تلاش برای اتصال ناموفق بود. تلاش مجدد تا {count} ثانیه.",
    other: "تلاش برای اتصال ناموفق بود. تلاش مجدد تا {count} ثانیه.",
  },
  "status.remote.reconnectingDetail": {
    one: "در حال اتصال مجدد {attempt}/{count}\n{detail}",
    other: "در حال اتصال مجدد {attempt}/{count}\n{detail}",
  },
  "status.remote.reconnecting": {
    one: "در حال اتصال مجدد {attempt}/{count}",
    other: "در حال اتصال مجدد {attempt}/{count}",
  },
  "status.remote.messageCut":
    "[{size} مگابایت از این پیام روی این دستگاه نمایش داده نمی‌شود. برای مشاهده کامل روی رایانه سرور بازش کنید.]",
} as const satisfies PartialTranslation<typeof source>;
