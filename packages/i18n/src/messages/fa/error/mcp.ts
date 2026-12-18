import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/mcp";

export const messages = {
  "error.mcp.managementFailed":
    "KiyaCodBots نتوانست دسترسی MCP را به‌روزرسانی کند. نام اتصال، مجوزها و محدودیت‌ها را بررسی و دوباره تلاش کنید.",
  "error.mcp.linkUnavailable": "این سرور نمی‌تواند با سرورهای دیگر پیوند بخورد. ابتدا آن را در حساب خود منتشر کنید.",
  "error.mcp.redirectByName": "این نشانی از طریق نام قابل دسترس نیست.",
  "error.mcp.redirectNotSignIn": "این نشانی بخشی از فرآیند ورود نیست.",
  "error.mcp.redirectRefused": "ورود رد شد؛ به KiyaCodBots بازگردید و دوباره تلاش کنید.",
  "error.mcp.redirectNoSignIn": "این ورود دیگر فعال نیست؛ دوباره شروعش کنید.",
  "error.mcp.redirectNotWaiting":
    "این نسخه KiyaCodBots منتظر این ورود نیست؛ اگر از وب یا موبایل شروع کرده‌اید نشانی کامل صفحه را در آن پنجره بچسبانید.",
  "error.mcp.redirectSignedIn": "ورود در KiyaCodBots انجام شد؛ می‌توانید این پنجره را ببندید.",
  "error.mcp.redirectNotSaved": "ورود کامل نشد؛ برای دیدن دلیل به KiyaCodBots بازگردید.",
  "error.mcp.signInFileUnreadable": "فایل ورود MCP خواندنی نیست.",
  "error.mcp.signInFileTooLarge": "فایل ورود MCP بیش از حد بزرگ است.",
  "error.mcp.unsupported": "سرورهای MCP توسط این سرور پشتیبانی نمی‌شوند.",
  "error.mcp.signInOnHost": "ورود به سرور MCP فقط روی رایانه میزبان انجام می‌شود.",
  "error.mcp.signInPageOnServer": "این صفحه ورود فقط روی سرور باز می‌شود؛ از مالک یا مدیر بخواهید وارد شود.",
  "error.mcp.signInPageOnServerSwitch": "برای ورود ابتدا به این سرور سوئیچ کنید.",
  "error.mcp.signInAppUnsupported": "این سرور از برنامه‌های ورود پشتیبانی نمی‌کند؛ میزبان را به‌روز کنید.",
  "error.mcp.redirectRelayed": "ورود به سرور منتقل شد؛ می‌توانید این پنجره را ببندید.",
  "error.mcp.relayEnded": "این ورود پایان یافت؛ دوباره شروعش کنید.",
  "error.mcp.signInLinkNotReady": "صفحه ورود هنوز آماده نیست؛ لحظاتی بعد تلاش کنید.",
  "error.mcp.relayNoState": "صفحه ورود این سرور از نشانی بازگشت محافظت نمی‌کند و باز نمی‌شود.",
  "error.mcp.relayAddressInvalid": "این نشانی پایانی ورود نیست؛ نشانی کامل را از مرورگر کپی کنید.",
} as const satisfies PartialTranslation<typeof source>;
