import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.registered": "Questo KiyaHub è stato registrato per l’accesso WebRTC.",
  "status.host.keyRotated": "Chiave del server cambiata. I dispositivi associati restano associati.",
  "status.host.identityUpdated": "L’identità del server è stata aggiornata.",
  "status.host.starting": "Avvio dell’host WebRTC…",
  "status.host.ready": "Questo KiyaHub è pronto ad accettare connessioni WebRTC.",
  "status.host.signalLost": "Gli altri dispositivi non possono raggiungere questo KiyaHub ora. Si ricollega.",
  "status.host.stopping": "Rendo privato questo KiyaHub…",
  "status.host.private": "Questo KiyaHub è riservato.",
  "status.host.removed": "Questo KiyaHub è stato rimosso dal tuo account. Pubblicalo di nuovo per condividerlo.",
} as const satisfies PartialTranslation<typeof source>;
