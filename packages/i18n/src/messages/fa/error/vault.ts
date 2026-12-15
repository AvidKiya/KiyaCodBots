import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/vault";

export const messages = {
  "error.vault.unavailable": "این رایانه حافظه امن ندارد و صندوقچه نمی‌تواند ذخیره کند.",
  "error.vault.unreadable": "فایل صندوقچه خواندنی نیست؛ برای استفاده مجدد بازنشانی‌اش کنید.",
  "error.vault.tooLarge": "صندوقچه پر است؛ چند مورد را حذف کنید.",
  "error.vault.itemMissing": "این مورد دیگر در صندوقچه نیست.",
  "error.vault.valueTooLong": "یکی از مقادیر بیش از حد طولانی است.",
  "error.vault.websiteInvalid": "یک نشانی وب HTTP یا HTTPS وارد کنید.",
  "error.vault.passwordRequired": "یک رمز عبور وارد کنید.",
  "error.vault.twoStepKeyInvalid": "کلید دومرحله‌ای یا لینک otpauth:// معتبر وارد کنید.",
  "error.vault.cardNumberInvalid": "شماره کارت معتبر وارد کنید.",
  "error.vault.securityCodeInvalid": "کد امنیتی ۳ یا ۴ رقمی وارد کنید.",
  "error.vault.expiryInvalid": "ماه و سال انقضای معتبر وارد کنید.",
  "error.vault.contactEmpty": "نام، نشانی، شماره تلفن یا ایمیل را وارد کنید.",
  "error.vault.contactMissing": "اطلاعات تماس صورت‌حساب دیگر در صندوقچه نیست.",
  "error.vault.apiKeyRequired": "یک کلید API وارد کنید.",
  "error.vault.apiKeyNameInvalid": "نام متغیر باید با حروف بزرگ انگلیسی، عدد و _ باشد، مانند OPENAI_API_KEY.",
  "error.vault.apiKeyNameTaken": "کلیدی با این نام متغیر از قبل در صندوقچه هست.",
  "error.vault.apiKeyAgentTaken": "یکی از عامل‌های انتخاب‌شده این نام متغیر را دارد.",
  "error.vault.agentsRequired": "حداقل یک عامل انتخاب کنید.",
  "error.vault.csvInvalid": "این فایل یک خروجی CSV رمز عبور معتبر نیست.",
  "error.vault.csvTooLarge": "حجم فایل CSV بیش از حد زیاد است.",
} as const satisfies PartialTranslation<typeof source>;
