import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/computerUse";

export const messages = {
  "error.computerUse.noAppToDrag": "این ساخت KiyaCodBots برنامه‌ای برای کشیدن ندارد.",
  "error.computerUse.helpWindowChanged": "پنجره راهنمای مجوز پیش از شروع کشیدن تغییر کرد.",
  "error.computerUse.noAppToShow": "این ساخت KiyaCodBots برنامه‌ای برای نمایش ندارد.",
  "error.computerUse.noDriver": "این رایانه درایور Computer Use ندارد.",
  "error.computerUse.socketPathTooLong": "مسیر سوکت Computer Use برابر {length} نویسه است؛ سقف سیستم {limit} است.",
  "error.computerUse.socketDirectoryNotDirectory": "پوشه سوکت {path} یک دایرکتوری نیست.",
  "error.computerUse.socketDirectoryOtherOwner": "پوشه سوکت {path} متعلق به کاربر دیگری است.",
  "error.computerUse.socketDirectoryShared": "پوشه سوکت {path} برای سایر کاربران باز است.",
  "error.computerUse.socketNotReady": "ظرف {seconds} ثانیه اتصال را نپذیرفت. {reason}",
  "error.computerUse.stoppedByUser": "کاربر Computer Use را برای این عامل متوقف کرد؛ در این نوبت دوباره اجرا نکنید.",
} as const satisfies PartialTranslation<typeof source>;
