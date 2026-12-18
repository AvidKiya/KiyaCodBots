import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/dialog";

export const messages = {
  "dialog.chooseSiteDirectory": "انتخاب پوشه سایت ایستا",
  "dialog.chooseAgentFolder": "انتخاب پوشه برای {agent}",
  "dialog.chooseChannelFolder": "انتخاب پوشه برای {channel}",
  "dialog.chooseAgentExclusion": "انتخاب پوشه‌ای که {agent} نباید تغییر دهد",
  "dialog.chooseSkill": "انتخاب پوشه یا فایل ZIP مهارت",
  "dialog.filter.skillPackages": "بسته‌های مهارت",
  "dialog.filter.images": "تصاویر",
  "dialog.filter.supportedFiles": "فایل‌های پشتیبانی‌شده",
  "dialog.filter.attachment": "پیوست",
  "dialog.filter.zipArchive": "آرشیو ZIP",
  "dialog.filter.jsonDocument": "سند JSON",
  "dialog.chooseAgentExport": "انتخاب فایل خروجی عامل",
  "dialog.chooseHermesFolder": "انتخاب پوشه Hermes",
  "dialog.filter.agentExports": "خروجی‌های عامل",
  "dialog.chooseVaultCsv": "انتخاب فایل خروجی گذرواژه‌ها",
  "dialog.filter.csv": "فایل‌های CSV",
  "dialog.saveExportSkill": "ذخیره مهارت خروجی",
  "dialog.saveTransfer": "ذخیره فایل انتقال",
  "dialog.chooseTransfer": "انتخاب فایل انتقال",
  "dialog.filter.transfer": "فایل‌های انتقال KiyaCodBots",
  "dialog.saveWorkflow": "ذخیره فایل گردش‌کار",
  "dialog.filter.workflow": "فایل‌های گردش‌کار KiyaCodBots",
  "dialog.chooseExternalLinkApp": "انتخاب مرورگر",
  "dialog.filter.applications": "برنامه‌ها",
} as const satisfies PartialTranslation<typeof source>;
