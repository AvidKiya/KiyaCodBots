import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Не удалось запустить KiyaCodBots",
  "startup.failedBody":
    "{message}\n\nВаши локальные данные не сброшены и не перезаписаны. Шаги восстановления описаны в руководстве по устранению неполадок.",
  "startup.damagedDataBody":
    "Данные KiyaCodBots на этом компьютере повреждены, и KiyaCodBots не может их открыть. Ваши локальные данные не были сброшены или перезаписаны.\n\nНе удаляйте папку данных KiyaCodBots. Сделайте её копию, прежде чем пробовать снова. Если KiyaCodBots не откроется после нескольких попыток, он покажет окно восстановления. Там можно экспортировать диагностику и отправить файл вместе с отчётом.",
  "startup.archiveChangedTitle": "Файлы KiyaCodBots изменены",
  "startup.archiveChangedBody":
    "Другая программа изменила файл KiyaCodBots app.asar. Сейчас KiyaCodBots работает, но после выхода он больше не запустится.\n\nЧтобы исправить это, установите KiyaCodBots заново. Ваши локальные данные сохранятся.",
  "startup.archiveChangedDownload": "Скачать KiyaCodBots",
  "startup.filesDamagedBody":
    "Некоторые файлы KiyaCodBots повреждены или отсутствуют.\n\nЧтобы исправить это, установите KiyaCodBots заново. Ваши локальные данные сохранятся.",
  "startup.newerDataUpdatingTitle": "Обновление KiyaCodBots",
  "startup.newerDataUpdatingBody":
    "Более новая версия KiyaCodBots сохранила ваши данные. KiyaCodBots устанавливает последнюю версию и затем откроется снова.\n\nВаши локальные данные не были сброшены или перезаписаны.",
  "startup.newerDataTitle": "Установите последнюю версию KiyaCodBots",
  "startup.newerDataBody":
    "Более новая версия KiyaCodBots сохранила ваши данные, и эта версия ({version}) не может их открыть. Установите последнюю версию, чтобы открыть данные.\n\nВаши локальные данные не были сброшены или перезаписаны.",
  "startup.newerDataDownload": "Скачать KiyaCodBots",
  "startup.newerDataGuide": "Открыть руководство",
  "startup.newerDataQuit": "Выйти",
  "startup.newerDataLoopTitle": "Последняя версия KiyaCodBots не открылась",
  "startup.newerDataLoopBody":
    "Более новая версия KiyaCodBots сохранила ваши данные, и эта версия ({version}) не может их открыть. KiyaCodBots {loopVersion} несколько раз подряд останавливался до открытия, поэтому он не будет установлен снова.\n\nУстановите версию новее {loopVersion}, когда она появится. Чтобы получить помощь, откройте руководство.\n\nВаши локальные данные не были сброшены или перезаписаны.",
  "startup.newerDataReleases": "Показать версии",
  "startup.windowBlockedTitle": "KiyaCodBots не смог открыть окно",
  "startup.windowBlockedBody":
    "Вероятно, защитная программа на этом компьютере остановила окно KiyaCodBots. Установите последнюю версию KiyaCodBots и запустите его снова. Если KiyaCodBots всё ещё не открывается, добавьте KiyaCodBots.exe в доверенные программы в защитной программе. У интеллектуального управления приложениями в «Безопасности Windows» нет такой настройки.\n\nВаши локальные данные не были сброшены или перезаписаны.",
  "startup.windowBlockedUpdatingBody":
    "Вероятно, защитная программа на этом компьютере остановила окно KiyaCodBots. KiyaCodBots устанавливает последнюю версию и затем откроется снова.\n\nВаши локальные данные не были сброшены или перезаписаны.",
  "startup.recoveryWindowTitle": "Восстановление KiyaCodBots",
  "startup.recoveryTitle": "KiyaCodBots не открылся",
  "startup.recoveryBody": {
    one: "KiyaCodBots {version} остановился до открытия {count} раз подряд. Ваши локальные данные не сброшены и не перезаписаны.",
    few: "KiyaCodBots {version} остановился до открытия {count} раза подряд. Ваши локальные данные не сброшены и не перезаписаны.",
    many: "KiyaCodBots {version} остановился до открытия {count} раз подряд. Ваши локальные данные не сброшены и не перезаписаны.",
    other:
      "KiyaCodBots {version} остановился до открытия {count} раза подряд. Ваши локальные данные не сброшены и не перезаписаны.",
  },
  "startup.recoveryHint":
    "Попробуйте снова или установите последнюю версию, которая открывалась. Чтобы получить помощь, экспортируйте диагностику и отправьте файл вместе с отчётом.",
  "startup.recoveryHintLatest":
    "KiyaCodBots не нашёл более раннюю версию, которая может открыть ваши данные. Попробуйте снова или установите последнюю версию. Чтобы получить помощь, экспортируйте диагностику и отправьте файл вместе с отчётом.",
  "startup.recoveryHintDamagedData":
    "Данные KiyaCodBots на этом компьютере повреждены. Другая версия KiyaCodBots тоже не сможет их открыть. Не удаляйте папку данных: откройте её и сделайте копию. Затем экспортируйте диагностику и отправьте файл вместе с отчётом.",
  "startup.recoveryRetry": "Повторить",
  "startup.recoveryPreviousVersion": "Скачать прошлую версию",
  "startup.recoveryLatestVersion": "Скачать последнюю версию",
  "startup.recoveryExportDiagnostics": "Экспорт диагностики",
  "startup.recoveryOpenDataFolder": "Открыть папку данных",
  "startup.recoveryQuit": "Выйти",
  "startup.recoveryDiagnosticsSaved": "Файл диагностики сохранён.",
  "startup.recoveryActionFailed": "KiyaCodBots не удалось выполнить это действие.",
  "startup.databaseCheckTitle": "Проверка базы данных",
  "startup.databaseCheckBody":
    "KiyaCodBots проверяет ваши данные перед запуском. Для большой базы данных это может занять несколько минут.",
} as const satisfies PartialTranslation<typeof source>;
