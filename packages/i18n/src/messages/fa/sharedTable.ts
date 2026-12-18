import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/sharedTable";

export const messages = {
  "sharedTable.title": "جدول‌ها",
  "sharedTable.description":
    "اطلاعاتی که عامل‌ها بین کارها نگه می‌دارند، به‌همراه عاملی که هر مجموعه رکورد را آغاز کرده است",
  "sharedTable.close": "بستن جدول‌ها",
  "sharedTable.loading": "در حال بارگذاری جدول‌ها…",
  "sharedTable.empty":
    "هنوز جدولی وجود ندارد. وقتی کاری بین نوبت‌ها نیاز به ذخیره رکورد داشته باشد، عامل یک جدول می‌سازد و همه عامل‌ها می‌توانند از آن استفاده کنند.",
  "sharedTable.loadFailed": "بارگذاری جدول‌ها ممکن نشد.",
  "sharedTable.deleteFailed": "حذف این مورد ممکن نشد.",
  "sharedTable.madeOutside": "ساخته‌شده خارج از KiyaCodBots · هر عاملی می‌تواند آن را حذف کند",
  "sharedTable.keptBy": "نگهداری‌شده توسط {name}",
  "sharedTable.keptByDeleted": "نگهداری‌شده توسط عاملی که دیگر وجود ندارد",
  "sharedTable.deleteName": "حذف {name}",
  "sharedTable.confirmDelete": "برای همه عامل‌ها حذف شود؟ این رکوردها قابل بازیابی نیستند.",
  "sharedTable.notCounted": "شمرده‌نشده",
  "sharedTable.records": { one: "{count} رکورد", other: "{count} رکورد" },
} as const satisfies PartialTranslation<typeof source>;
