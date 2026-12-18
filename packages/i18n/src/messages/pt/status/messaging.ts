import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "Cuidando disso…",
  "status.messaging.queued": "Aguardando o fim de uma solicitação anterior. A resposta chegará aqui.",
  "status.messaging.busy": "Há muitas solicitações em espera. Tente de novo mais tarde.",
  "status.messaging.requestRefused":
    "Uma mensagem de {name} não chegou ao agente porque havia muitas solicitações na fila. Envie de novo quando o agente estiver livre.",
  "status.messaging.failed":
    "O KiyaCodBots não conseguiu concluir esta solicitação. O anfitrião do KiyaCodBots tem os detalhes.",
  "status.messaging.stalled":
    "O agente não mostrou progresso por muito tempo, então o KiyaCodBots encerrou esta solicitação. Envie a mensagem de novo.",
  "status.messaging.noAnswer": "O KiyaCodBots terminou sem uma resposta escrita.",
  "status.messaging.noAgent": "Nenhum agente pode responder aqui ainda. Adicione o Slack Orchestrator no KiyaCodBots.",
  "status.messaging.delegated": "Um colega de equipe está cuidando disso. A resposta chega aqui.",
  "status.messaging.delegatedBehindOtherWork":
    "Um colega vai começar assim que terminar o trabalho atual. A resposta chegará aqui.",
  "status.messaging.delegatedTo": "O colega {agent} está trabalhando nisso. A resposta chegará aqui.",
  "status.messaging.delegatedToBusy":
    "O colega {agent} vai começar assim que terminar o trabalho atual. A resposta chegará aqui.",
  "status.messaging.stopped": "Parou.",
  "status.messaging.stop": "Parar",
  "status.messaging.approvalTitle": "O KiyaCodBots precisa de aprovação para continuar.",
  "status.messaging.approvalTitleTeammate": "O colega {agent} pede aprovação para continuar.",
  "status.messaging.approvalCommand": "Rodar um comando",
  "status.messaging.approvalFileChange": "Modificar arquivos",
  "status.messaging.approvalPermissions": "Pedir mais permissões",
  "status.messaging.approve": "Aprovar",
  "status.messaging.deny": "Recusar",
  "status.messaging.approvedBy": "{user} aprovou.",
  "status.messaging.deniedBy": "{user} recusou.",
  "status.messaging.answeredOnHost": "Respondido no anfitrião do KiyaCodBots.",
  "status.messaging.requestInactive": "Esta solicitação já não está ativa.",
  "status.messaging.onlyRequester": "Só {user} pode fazer isso. O anfitrião do KiyaCodBots também pode responder.",
  "status.messaging.hostOnly": "Só o anfitrião do KiyaCodBots pode responder a esta solicitação.",
  "status.messaging.filesSkipped": "Alguns arquivos ficaram de fora: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "Responde pelo Slack e consulta a equipe",
  "status.messaging.discordNoAgent":
    "Nenhum agente pode responder aqui ainda. Adicione o Orquestrador do Discord no KiyaCodBots.",
  "status.messaging.discordOrchestratorName": "Orquestrador do Discord",
  "status.messaging.discordOrchestratorTitle": "Responde no Discord e consulta a equipe",
  "status.messaging.integrationsSection": "Integrações",
  "status.messaging.signInReceived": "O KiyaCodBots recebeu a instalação do Slack. Pode fechar esta aba.",
  "status.messaging.signInUnknown":
    "O KiyaCodBots não iniciou esta instalação do Slack. Inicie-a de novo no KiyaCodBots.",
  "status.messaging.telegramNoAgent":
    "Nenhum agente pode responder aqui ainda. No KiyaCodBots, abra Loja > Apps > Telegram e clique em Adicionar agente.",
  "status.messaging.telegramLinked":
    "O KiyaCodBots está conectado a este chat. Mencione {bot} ou responda a uma mensagem do KiyaCodBots para falar com os agentes.",
  "status.messaging.telegramNotLinked":
    "O KiyaCodBots não está conectado a este chat. Para conectá-lo, abra o app KiyaCodBots, vá em Loja → Apps → Telegram e selecione “Adicionar a um grupo” ou “Abrir um chat direto”.",
  "status.messaging.telegramLinkTaken":
    "Outra conta do KiyaCodBots está conectada a este chat. Para conectá-lo ao seu KiyaCodBots, primeiro desconecte-o na outra conta: Loja → Apps → Telegram → “Desconectar”.",
  "status.messaging.telegramLinkLimit":
    "Este servidor do KiyaCodBots tem o número máximo de chats do Telegram. Para conectar este chat, desconecte outro chat no KiyaCodBots: Loja → Apps → Telegram.",
  "status.messaging.telegramLinkExpired":
    "Este link expirou ou já foi usado. No KiyaCodBots, vá em Loja → Apps → Telegram e selecione de novo “Abrir um chat direto” ou “Adicionar a um grupo”.",
  "status.messaging.telegramLinkFailed":
    "O KiyaCodBots não conseguiu conectar este chat. Aguarde alguns minutos. Depois, no KiyaCodBots, vá em Loja → Apps → Telegram e selecione de novo “Adicionar a um grupo” ou “Abrir um chat direto”.",
  "status.messaging.telegramLinkRefusedGroup":
    "O KiyaCodBots não conseguiu conectar este grupo. Causas possíveis: o link expirou, o servidor do KiyaCodBots tem o número máximo de chats ou outra conta do KiyaCodBots está conectada a este grupo. No KiyaCodBots, vá em Loja → Apps → Telegram e selecione de novo “Adicionar a um grupo”.",
  "status.messaging.telegramOrchestratorName": "Orquestrador do Telegram",
  "status.messaging.telegramOrchestratorTitle": "Responde no Telegram e consulta a equipe",
  "status.messaging.whatsappNoAgent":
    "Nenhum agente pode responder aqui ainda. Adicione o Orquestrador do WhatsApp no KiyaCodBots.",
  "status.messaging.whatsappApprovalMenu": "Responda 1 para aprovar ou 2 para recusar.",
  "status.messaging.whatsappStopMenu": "Responda “stop” para parar.",
  "status.messaging.whatsappPairingCode":
    "Este número só responde a pessoas que o dono permitiu. Passe este código ao dono: {code}",
  "status.messaging.whatsappPairingApproved": "Agora você pode enviar solicitações para este número.",
  "status.messaging.whatsappOwnChat": "Mensagem para você mesmo",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *O KiyaCodBots está conectado*\n\nEscreva aqui para pedir aos seus agentes. O WhatsApp Orchestrator responde ou passa o trabalho para o agente certo.\n\nEnvie *stop* para parar um pedido.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *O KiyaCodBots está conectado*\n\nAs pessoas que você permitir no KiyaCodBots já podem escrever para este número. Uma pessoa nova recebe um código: aprove-o no KiyaCodBots, em Pedidos.\n\nEnvie *stop* para parar um pedido.",
  "status.messaging.whatsappOtherKiyaCodBots":
    "Outro KiyaCodBots está conectado a este número do WhatsApp, então você pode receber duas respostas. Para corrigir, abra Dispositivos conectados no WhatsApp do seu celular e desconecte o KiyaCodBots que você não usa.",
  "status.messaging.whatsappPaused":
    "O KiyaCodBots parou de responder aqui por 10 minutos: chegaram mensagens demais em pouco tempo. Se outro KiyaCodBots estiver conectado a este número, abra Dispositivos conectados no WhatsApp do seu celular e desconecte o KiyaCodBots que você não usa.",
  "status.messaging.whatsappNotDelivered": "O WhatsApp não aceitou esta resposta, então a pessoa não a recebeu.",
  "status.messaging.whatsappPartlyDelivered":
    "O WhatsApp não aceitou toda esta resposta, então a pessoa recebeu só uma parte.",
  "status.messaging.whatsappOrchestratorName": "Orquestrador do WhatsApp",
  "status.messaging.whatsappOrchestratorTitle": "Responde no WhatsApp e consulta a equipe",
} as const satisfies PartialTranslation<typeof source>;
