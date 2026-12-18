import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/computerUse";

export const messages = {
  "computerUse.permission.screenRecording.title": "Ekran Kaydı",
  "computerUse.permission.screenRecording.description": "KiyaCodBots'a uygulama pencerelerini görme imkânı verir.",
  "computerUse.permission.screenRecording.stillMissing":
    "Anahtar zaten açıksa KiyaCodBots'u − ile Ekran ve Sistem Ses Kaydı'ndan kaldırıp yeniden ekleyin. Ardından KiyaCodBots'u yeniden başlatın.",
  "computerUse.permission.screenRecording.pane": "Ekran ve Sistem Ses Kaydı",
  "computerUse.permission.accessibility.title": "Erişilebilirlik",
  "computerUse.permission.accessibility.description": "KiyaCodBots'a tıklama ve yazma imkânı verir.",
  "computerUse.permission.accessibility.stillMissing":
    "Anahtar zaten açıksa KiyaCodBots'u − ile Erişilebilirlik'ten kaldırıp yeniden ekleyin.",
  "computerUse.permission.accessibility.pane": "Erişilebilirlik",
  "computerUse.error.check": "KiyaCodBots, Bilgisayar Kullanımı'nı kontrol edemedi.",
  "computerUse.error.openSettings": "KiyaCodBots, Sistem Ayarları'nı açamadı.",
  "computerUse.error.startDriver": "Bilgisayar Kullanımı sürücüsü KiyaCodBots tarafından başlatılamadı.",
  "computerUse.checkAgain": "Yeniden kontrol et",
  "computerUse.checking": "Bilgisayar Kullanımı kontrol ediliyor",
  "computerUse.unavailable.title": "Bilgisayar Kullanımı henüz kullanılamıyor",
  "computerUse.permissions.title": "Sistem izinleri",
  "computerUse.permissions.description": "İzinleri macOS yönetir.",
  "computerUse.ready.title": "Bilgisayar Kullanımı kullanıma hazır",
  "computerUse.ready.description":
    "KiyaCodBots bu bilgisayardaki uygulamaları görebilir ve onlarla etkileşebilir. Bu sistem ek izin istemez.",
  "computerUse.limited.title": "Bilgisayar Kullanımı bu masaüstünde sınırlı",
  "computerUse.openSettingsFailed.title": "Sistem Ayarları açılamıyor",
  "computerUse.restartRequired.title": "Yeniden başlatma gerekli",
  "computerUse.restartRequired.description":
    "macOS hâlâ tıklamayı ve yazmayı engelliyor. Yeniden başlattıktan sonra yine olursa KiyaCodBots'u Erişilebilirlik'ten kaldırıp yeniden ekleyin.",
  "computerUse.restartRequired.action": "KiyaCodBots'u yeniden başlat",
  "computerUse.compact.title": "Bilgisayar Kullanımını etkinleştir",
  "computerUse.compact.description":
    "KiyaCodBots'un bu bilgisayardaki uygulamaları görmesine ve onlarla etkileşmesine izin verin.",
  "computerUse.granted": "İzin verildi",
  "computerUse.opening": "Açılıyor…",
  "computerUse.manage": "Yönet",
  "computerUse.grant": "Erişim ver",
  "computerUse.manageLabel": "{permission} iznini düzenle",
  "computerUse.grantLabel": "{permission} için izin ver",
  "computerUse.help.title": "{permission} iznini açın",
  "computerUse.help.enabled": "{permission} açık",
  "computerUse.help.enableApp": "{name} yanındaki anahtarı açın.",
  "computerUse.help.ifMissing": "Uygulama yoksa listeye sürükleyin.",
  "computerUse.help.select": "Alan seçmek için {shortcut} tuşlarına basın.",
  "computerUse.help.reopen": "macOS isterse {name} uygulamasını kapatıp yeniden açın.",
  "computerUse.help.dragLabel": "{name} uygulamasını Sistem Ayarları'na sürükleyin veya Finder'da göstermek için basın",
  "computerUse.help.showInFinder": "Finder'da göster",
  "computerUse.help.revealFailed": "Finder'da uygulama gösterilemedi.",
  "computerUse.help.dragFailed": "Uygulamayı sürükleme başarısız oldu.",
  "computerUse.highlight.working": "KiyaCodBots şu anda {title} üzerinde çalışıyor",
} as const satisfies PartialTranslation<typeof source>;
