import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/computerUse";

export const messages = {
  "status.computerUse.driverNotStarted": "درایور کنترل رایانه آغاز به کار نکرد. {reason}",
  "status.computerUse.driverStoppedBeforeAnswer": "درایور کنترل رایانه پیش از پاسخ‌گویی متوقف شد.",
  "status.computerUse.driverNoAnswer": "درایور کنترل رایانه پاسخی نداد. {reason}",
  "status.computerUse.driverStopped": "درایور کنترل رایانه متوقف شد.",
  "status.computerUse.unsupported": "کنترل رایانه روی macOS، Windows و Linux در دسترس است.",
  "status.computerUse.driverMissing": "این نسخه از KiyaCodBots فاقد درایور کنترل رایانه است.",
  "status.computerUse.inputRefused":
    "در این محیط دسکتاپ امکان کلیک یا تایپ در سایر برنامه‌ها وجود ندارد. برای وب‌سایت‌ها از مرورگر داخلی KiyaCodBots استفاده کنید.",
  "status.computerUse.progressActing": "در حال کار با یک برنامه روی این رایانه…",
  "status.computerUse.progressDeciding": "در حال تصمیم‌گیری برای گام بعدی در برنامه…",
} as const satisfies PartialTranslation<typeof source>;
