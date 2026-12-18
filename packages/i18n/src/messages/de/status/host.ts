import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.registered": "Dieser KiyaCodBots wurde für den WebRTC-Zugriff registriert.",
  "status.host.keyRotated": "Serverschlüssel geändert. Gekoppelte Geräte bleiben gekoppelt.",
  "status.host.identityUpdated": "Serveridentität aktualisiert.",
  "status.host.starting": "WebRTC-Host wird gestartet…",
  "status.host.ready": "Dieser KiyaCodBots ist für WebRTC-Verbindungen bereit.",
  "status.host.signalLost": "Andere Geräte erreichen diesen KiyaCodBots gerade nicht. Er verbindet sich erneut.",
  "status.host.stopping": "Dieser KiyaCodBots wird auf privat gesetzt…",
  "status.host.private": "Dieser KiyaCodBots ist privat.",
  "status.host.removed":
    "Dieser KiyaCodBots wurde aus deinem Konto entfernt. Veröffentliche ihn erneut, um ihn zu teilen.",
} as const satisfies PartialTranslation<typeof source>;
