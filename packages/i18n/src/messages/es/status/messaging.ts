import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "Trabajando en ello…",
  "status.messaging.queued": "En espera hasta que termine una solicitud anterior. La respuesta llegará aquí.",
  "status.messaging.busy": "Hay demasiadas solicitudes en espera. Inténtalo más tarde.",
  "status.messaging.requestRefused":
    "Un mensaje de {name} no llegó al agente porque había demasiadas solicitudes en espera. Envíalo de nuevo cuando el agente esté libre.",
  "status.messaging.failed": "KiyaHub no pudo completar esta solicitud. El host de KiyaHub tiene los detalles.",
  "status.messaging.stalled":
    "El agente no mostró progreso durante mucho tiempo, así que KiyaHub terminó esta solicitud. Envía el mensaje de nuevo.",
  "status.messaging.noAnswer": "KiyaHub terminó sin una respuesta escrita.",
  "status.messaging.noAgent": "Aún no puede responder ningún agente aquí. Añade el Orquestador de Slack en KiyaHub.",
  "status.messaging.delegated": "Un compañero está trabajando en ello. La respuesta llegará aquí.",
  "status.messaging.delegatedBehindOtherWork":
    "Un compañero empezará en cuanto termine su trabajo actual. La respuesta llegará aquí.",
  "status.messaging.delegatedTo": "El compañero {agent} está trabajando en ello. La respuesta llegará aquí.",
  "status.messaging.delegatedToBusy":
    "El compañero {agent} empezará en cuanto termine su trabajo actual. La respuesta llegará aquí.",
  "status.messaging.stopped": "Detenido.",
  "status.messaging.stop": "Detener",
  "status.messaging.approvalTitle": "KiyaHub pide aprobación para continuar.",
  "status.messaging.approvalTitleTeammate": "El compañero {agent} pide aprobación para continuar.",
  "status.messaging.approvalCommand": "Ejecutar un comando",
  "status.messaging.approvalFileChange": "Cambiar archivos",
  "status.messaging.approvalPermissions": "Obtener más permisos",
  "status.messaging.approve": "Aprobar",
  "status.messaging.deny": "Rechazar",
  "status.messaging.approvedBy": "Aprobado por {user}.",
  "status.messaging.deniedBy": "Rechazado por {user}.",
  "status.messaging.answeredOnHost": "Respondido en el host de KiyaHub.",
  "status.messaging.requestInactive": "Esta solicitud ya no está activa.",
  "status.messaging.onlyRequester": "Solo {user} puede hacerlo. El host de KiyaHub también puede responder.",
  "status.messaging.hostOnly": "Solo el host de KiyaHub puede responder a esta solicitud.",
  "status.messaging.filesSkipped": "Algunos archivos no se enviaron: {names}.",
  "status.messaging.orchestratorName": "Orquestador de Slack",
  "status.messaging.orchestratorTitle": "Responde en Slack y consulta al equipo",
  "status.messaging.discordNoAgent":
    "Aún no puede responder ningún agente aquí. Añade el Orquestador de Discord en KiyaHub.",
  "status.messaging.discordOrchestratorName": "Orquestador de Discord",
  "status.messaging.discordOrchestratorTitle": "Responde en Discord y consulta al equipo",
  "status.messaging.integrationsSection": "Integraciones",
  "status.messaging.signInReceived": "KiyaHub recibió la instalación de Slack. Puedes cerrar esta pestaña.",
  "status.messaging.signInUnknown": "KiyaHub no inició esta instalación de Slack. Iníciala de nuevo en KiyaHub.",
  "status.messaging.telegramNoAgent":
    "Aún no hay ningún agente que pueda responder aquí. En KiyaHub, abre Marketplace > Apps > Telegram y haz clic en Añadir agente.",
  "status.messaging.telegramLinked":
    "KiyaHub está conectado a este chat. Menciona a {bot} o responde a un mensaje de KiyaHub para consultar a los agentes.",
  "status.messaging.telegramNotLinked":
    "KiyaHub no está conectado a este chat. Para conectarlo, abre la app de KiyaHub, ve a Marketplace → Apps → Telegram y selecciona «Añadir a un grupo» o «Abrir un chat directo».",
  "status.messaging.telegramLinkTaken":
    "Otra cuenta de KiyaHub está conectada a este chat. Para conectarlo a tu KiyaHub, primero desconéctalo en la otra cuenta: Marketplace → Apps → Telegram → «Desconectar».",
  "status.messaging.telegramLinkLimit":
    "Este servidor de KiyaHub tiene el número máximo de chats de Telegram. Para conectar este chat, desconecta otro chat en KiyaHub: Marketplace → Apps → Telegram.",
  "status.messaging.telegramLinkExpired":
    "Este enlace caducó o ya se usó. En KiyaHub, ve a Marketplace → Apps → Telegram y selecciona otra vez «Abrir un chat directo» o «Añadir a un grupo».",
  "status.messaging.telegramLinkFailed":
    "KiyaHub no pudo conectar este chat. Espera unos minutos. Después, en KiyaHub, ve a Marketplace → Apps → Telegram y selecciona otra vez «Añadir a un grupo» o «Abrir un chat directo».",
  "status.messaging.telegramLinkRefusedGroup":
    "KiyaHub no pudo conectar este grupo. Causas posibles: el enlace caducó, el servidor de KiyaHub tiene el número máximo de chats u otra cuenta de KiyaHub está conectada a este grupo. En KiyaHub, ve a Marketplace → Apps → Telegram y selecciona otra vez «Añadir a un grupo».",
  "status.messaging.telegramOrchestratorName": "Orquestador de Telegram",
  "status.messaging.telegramOrchestratorTitle": "Responde en Telegram y consulta al equipo",
  "status.messaging.whatsappNoAgent":
    "Aún no hay ningún agente que pueda responder aquí. Añade el Orquestador de WhatsApp en KiyaHub.",
  "status.messaging.whatsappApprovalMenu": "Responde 1 para aprobar o 2 para rechazar.",
  "status.messaging.whatsappStopMenu": "Responde «stop» para detener.",
  "status.messaging.whatsappPairingCode":
    "Este número solo responde a las personas que su propietario permitió. Dale este código al propietario: {code}",
  "status.messaging.whatsappPairingApproved": "Ya puedes enviar solicitudes a este número.",
  "status.messaging.whatsappOwnChat": "Envíate un mensaje",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *KiyaHub está conectado*\n\nEscribe aquí para preguntar a tus agentes. El WhatsApp Orchestrator responde o pasa el trabajo al agente adecuado.\n\nEnvía *stop* para detener una solicitud.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *KiyaHub está conectado*\n\nLas personas que permitas en KiyaHub ya pueden escribir a este número. Una persona nueva recibe un código: apruébalo en KiyaHub, en Solicitudes.\n\nEnvía *stop* para detener una solicitud.",
  "status.messaging.whatsappOtherKiyaHub":
    "Otro KiyaHub está vinculado a este número de WhatsApp, así que puedes recibir dos respuestas. Para solucionarlo, abre Dispositivos vinculados en WhatsApp en tu teléfono y cierra la sesión del KiyaHub que no usas.",
  "status.messaging.whatsappPaused":
    "KiyaHub dejó de responder aquí durante 10 minutos: llegaron demasiados mensajes en poco tiempo. Si otro KiyaHub está vinculado a este número, abre Dispositivos vinculados en WhatsApp en tu teléfono y cierra la sesión del KiyaHub que no usas.",
  "status.messaging.whatsappNotDelivered": "WhatsApp no aceptó esta respuesta, así que la persona no la recibió.",
  "status.messaging.whatsappPartlyDelivered":
    "WhatsApp no aceptó toda esta respuesta, así que la persona solo recibió una parte.",
  "status.messaging.whatsappOrchestratorName": "Orquestador de WhatsApp",
  "status.messaging.whatsappOrchestratorTitle": "Responde en WhatsApp y consulta al equipo",
} as const satisfies PartialTranslation<typeof source>;
