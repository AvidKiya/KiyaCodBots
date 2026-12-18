import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/notification";

export const messages = {
  "notification.needsInput": "نیاز به پاسخ شما دارد.",
  "notification.needsApproval": "نیاز به تایید شما دارد.",
  "notification.needsBrowserStep": "لازم است یک مرحله را در مرورگر کامل کنید.",
  "notification.waitsForSignIn": "منتظر ورود به {provider} است.",
  "notification.needsApprovalFor": "نیاز به تایید شما: {action}",
  "notification.finished": "کار به پایان رسید.",
  "notification.workflowApproval": "یک مرحله منتظر تایید شماست.",
  "notification.workflowOutput": "یک گردش‌کار خروجی جدید دارد.",
  "notification.failed": "با خطا متوقف شد.",
  "notification.subagentFailed": "یک زیرعامل با خطا متوقف شد.",
  "notification.subagentFailedFor": "یک زیرعامل با خطا متوقف شد: {task}",
  "notification.channelTitle": "{agent} در {channel}",
  "notification.channelMessage": "پیامی ارسال کرد.",
  "notification.usageLimit.title": "سهمیه حساب {provider} به پایان رسید",
  "notification.usageLimit.body": {
    one: "{count} عامل در انتظار است. KiyaCodBots بعداً دوباره تلاش می‌کند.",
    other: "{count} عامل در انتظار هستند. KiyaCodBots بعداً دوباره تلاش می‌کند.",
  },
  "notification.usageLimit.bodyResets": {
    one: "{count} عامل در انتظار است. بازنشانی در {reset}.",
    other: "{count} عامل در انتظار هستند. بازنشانی در {reset}.",
  },
  "notification.machineAlert.disk": "{server}: فضای دیسک {percent} پر است",
  "notification.machineAlert.memory": "{server}: مصرف حافظه {percent} است",
  "notification.machineAlert.cpu": "{server}: مصرف پردازنده {percent} است",
  "notification.machineAlert.body": "از سطح هشدار {level} عبور کرده است. به تنظیمات سرور › فضای ذخیره‌سازی بروید.",
  "notification.test": "اعلان‌ها به‌درستی کار می‌کنند.",
  "notification.welcome": "هر زمان عاملی به شما نیاز داشته باشد، KiyaCodBots اینجا اطلاع می‌دهد.",
  "notification.toast.region": "اعلان‌ها",
  "notification.toast.close": "بستن اعلان",
} as const satisfies PartialTranslation<typeof source>;
