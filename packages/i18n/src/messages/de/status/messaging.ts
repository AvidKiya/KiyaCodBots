import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "Wird bearbeitet…",
  "status.messaging.queued": "Wartet, bis eine frühere Anfrage fertig ist. Die Antwort erscheint hier.",
  "status.messaging.busy": "Zu viele Anfragen warten. Versuche es später erneut.",
  "status.messaging.requestRefused":
    "Eine Nachricht von {name} hat den Agenten nicht erreicht, weil zu viele Anfragen warteten. Sende sie erneut, wenn der Agent frei ist.",
  "status.messaging.failed":
    "KiyaCodBots konnte diese Anfrage nicht abschließen. Der KiyaCodBots-Host hat die Details.",
  "status.messaging.stalled":
    "Der Agent zeigte lange keinen Fortschritt, deshalb hat KiyaCodBots diese Anfrage beendet. Sende die Nachricht erneut.",
  "status.messaging.noAnswer": "KiyaCodBots wurde ohne schriftliche Antwort fertig.",
  "status.messaging.noAgent": "Hier kann noch kein Agent antworten. Füge den Slack Orchestrator in KiyaCodBots hinzu.",
  "status.messaging.delegated": "Ein Teamkollege arbeitet daran. Die Antwort erscheint hier.",
  "status.messaging.delegatedBehindOtherWork":
    "Ein Teamkollege beginnt damit, sobald er seine aktuelle Arbeit beendet hat. Die Antwort erscheint hier.",
  "status.messaging.delegatedTo": "Teamkollege {agent} arbeitet daran. Die Antwort erscheint hier.",
  "status.messaging.delegatedToBusy":
    "Teamkollege {agent} beginnt damit, sobald die aktuelle Arbeit beendet ist. Die Antwort erscheint hier.",
  "status.messaging.stopped": "Gestoppt.",
  "status.messaging.stop": "Stoppen",
  "status.messaging.approvalTitle": "KiyaCodBots bittet um Genehmigung, um fortzufahren.",
  "status.messaging.approvalTitleTeammate": "Teamkollege {agent} bittet um Genehmigung, um fortzufahren.",
  "status.messaging.approvalCommand": "Einen Befehl ausführen",
  "status.messaging.approvalFileChange": "Dateien ändern",
  "status.messaging.approvalPermissions": "Weitere Berechtigungen erhalten",
  "status.messaging.approve": "Genehmigen",
  "status.messaging.deny": "Ablehnen",
  "status.messaging.approvedBy": "Von {user} genehmigt.",
  "status.messaging.deniedBy": "Von {user} abgelehnt.",
  "status.messaging.answeredOnHost": "Auf dem KiyaCodBots-Host beantwortet.",
  "status.messaging.requestInactive": "Diese Anfrage ist nicht mehr aktiv.",
  "status.messaging.onlyRequester": "Nur {user} kann dies tun. Der KiyaCodBots-Host kann ebenfalls antworten.",
  "status.messaging.hostOnly": "Nur der KiyaCodBots-Host kann diese Anfrage beantworten.",
  "status.messaging.filesSkipped": "Einige Dateien wurden nicht gesendet: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "Antwortet in Slack und fragt das Team",
  "status.messaging.discordNoAgent":
    "Hier kann noch kein Agent antworten. Füge den Discord Orchestrator in KiyaCodBots hinzu.",
  "status.messaging.discordOrchestratorName": "Discord Orchestrator",
  "status.messaging.discordOrchestratorTitle": "Antwortet in Discord und fragt das Team",
  "status.messaging.integrationsSection": "Integrationen",
  "status.messaging.signInReceived":
    "KiyaCodBots hat die Slack-Installation empfangen. Du kannst diesen Tab schließen.",
  "status.messaging.signInUnknown":
    "KiyaCodBots hat diese Slack-Installation nicht gestartet. Starte sie erneut in KiyaCodBots.",
  "status.messaging.telegramNoAgent":
    "Hier kann noch kein Agent antworten. Öffne in KiyaCodBots Marktplatz > Apps > Telegram und klicke auf Agenten hinzufügen.",
  "status.messaging.telegramLinked":
    "KiyaCodBots ist mit diesem Chat verbunden. Erwähne {bot} oder antworte auf eine Nachricht von KiyaCodBots, um die Agenten zu fragen.",
  "status.messaging.telegramNotLinked":
    "KiyaCodBots ist nicht mit diesem Chat verbunden. Öffne zum Verbinden die KiyaCodBots-App, gehe zu Marketplace → Apps → Telegram und wähle „Zu Gruppe hinzufügen“ oder „Direkten Chat öffnen“.",
  "status.messaging.telegramLinkTaken":
    "Ein anderes KiyaCodBots-Konto ist mit diesem Chat verbunden. Um ihn mit deinem KiyaCodBots zu verbinden, trenne ihn zuerst im anderen Konto: Marketplace → Apps → Telegram → „Trennen“.",
  "status.messaging.telegramLinkLimit":
    "Dieser KiyaCodBots-Server hat die maximale Anzahl an Telegram-Chats. Um diesen Chat zu verbinden, trenne in KiyaCodBots einen anderen Chat: Marketplace → Apps → Telegram.",
  "status.messaging.telegramLinkExpired":
    "Dieser Link ist abgelaufen oder wurde schon verwendet. Gehe in KiyaCodBots zu Marketplace → Apps → Telegram und wähle erneut „Direkten Chat öffnen“ oder „Zu Gruppe hinzufügen“.",
  "status.messaging.telegramLinkFailed":
    "KiyaCodBots konnte diesen Chat nicht verbinden. Warte ein paar Minuten. Gehe dann in KiyaCodBots zu Marketplace → Apps → Telegram und wähle erneut „Zu Gruppe hinzufügen“ oder „Direkten Chat öffnen“.",
  "status.messaging.telegramLinkRefusedGroup":
    "KiyaCodBots konnte diese Gruppe nicht verbinden. Mögliche Ursachen: Der Link ist abgelaufen, der KiyaCodBots-Server hat die maximale Anzahl an Chats, oder ein anderes KiyaCodBots-Konto ist mit dieser Gruppe verbunden. Gehe in KiyaCodBots zu Marketplace → Apps → Telegram und wähle erneut „Zu Gruppe hinzufügen“.",
  "status.messaging.telegramOrchestratorName": "Telegram-Orchestrator",
  "status.messaging.telegramOrchestratorTitle": "Antwortet in Telegram und fragt das Team",
  "status.messaging.whatsappNoAgent":
    "Hier kann noch kein Agent antworten. Füge den WhatsApp-Orchestrator in KiyaCodBots hinzu.",
  "status.messaging.whatsappApprovalMenu": "Antworte 1 zum Genehmigen oder 2 zum Ablehnen.",
  "status.messaging.whatsappStopMenu": "Antworte „stop“, um zu stoppen.",
  "status.messaging.whatsappPairingCode":
    "Diese Nummer antwortet nur Personen, die ihr Besitzer zugelassen hat. Gib dem Besitzer diesen Code: {code}",
  "status.messaging.whatsappPairingApproved": "Du kannst jetzt Anfragen an diese Nummer senden.",
  "status.messaging.whatsappOwnChat": "Nachricht an dich selbst",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *KiyaCodBots ist verbunden*\n\nSchreib hier, um deine Agenten zu fragen. Der WhatsApp Orchestrator antwortet oder gibt die Arbeit an den passenden Agenten.\n\nSende *stop*, um eine Anfrage zu stoppen.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *KiyaCodBots ist verbunden*\n\nDie Personen, die du in KiyaCodBots erlaubst, können dieser Nummer jetzt schreiben. Eine neue Person bekommt einen Code: Genehmige ihn in KiyaCodBots unter Anfragen.\n\nSende *stop*, um eine Anfrage zu stoppen.",
  "status.messaging.whatsappOtherKiyaCodBots":
    "Ein anderer KiyaCodBots ist mit dieser WhatsApp-Nummer verknüpft, darum bekommst du vielleicht zwei Antworten. Öffne dazu in WhatsApp auf deinem Handy „Verknüpfte Geräte“ und melde den KiyaCodBots ab, den du nicht nutzt.",
  "status.messaging.whatsappPaused":
    "KiyaCodBots antwortet hier 10 Minuten lang nicht: In kurzer Zeit kamen zu viele Nachrichten. Wenn ein anderer KiyaCodBots mit dieser Nummer verknüpft ist, öffne in WhatsApp auf deinem Handy „Verknüpfte Geräte“ und melde den KiyaCodBots ab, den du nicht nutzt.",
  "status.messaging.whatsappNotDelivered":
    "WhatsApp hat diese Antwort nicht angenommen, daher hat die Person sie nicht erhalten.",
  "status.messaging.whatsappPartlyDelivered":
    "WhatsApp hat diese Antwort nicht vollständig angenommen, daher hat die Person nur einen Teil erhalten.",
  "status.messaging.whatsappOrchestratorName": "WhatsApp-Orchestrator",
  "status.messaging.whatsappOrchestratorTitle": "Antwortet in WhatsApp und fragt das Team",
} as const satisfies PartialTranslation<typeof source>;
