import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/window";

export const messages = {
  "window.localHostTitle": "Локальный хост KiyaCodBots",
  "window.localClientTitle": "Локальный клиент KiyaCodBots",
  "window.computerUsePermissionTitle": "Включение управления компьютером",
  "window.rendererStoppedTitle": "KiyaCodBots перестал работать",
  "window.rendererStoppedBody":
    "Окно несколько раз останавливалось. Ваши чаты сохранены, а агенты продолжают работать.",
  "window.rendererStoppedReload": "Перезагрузить",
} as const satisfies PartialTranslation<typeof source>;
