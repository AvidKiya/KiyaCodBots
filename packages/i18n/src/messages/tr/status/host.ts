import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.registered": "Bu KiyaHub, WebRTC üzerinden erişim için kaydedildi.",
  "status.host.keyRotated": "Sunucu anahtarı değiştirildi. Eşlenmiş cihazlar eşli kalır.",
  "status.host.identityUpdated": "Sunucunun kimliği yenilendi.",
  "status.host.starting": "WebRTC ana makinesi açılıyor…",
  "status.host.ready": "Bu KiyaHub, WebRTC bağlantılarını kabul etmeye hazır.",
  "status.host.signalLost": "Diğer cihazlar şu anda bu KiyaHub'a ulaşamıyor. Yeniden bağlanıyor.",
  "status.host.stopping": "Bu KiyaHub özel yapılıyor…",
  "status.host.private": "Bu KiyaHub özel.",
  "status.host.removed": "Bu KiyaHub hesabınızdan kaldırıldı. Paylaşmak için yeniden yayımlayın.",
} as const satisfies PartialTranslation<typeof source>;
