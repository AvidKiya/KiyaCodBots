import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "Pracuję nad tym…",
  "status.messaging.queued": "Oczekiwanie na zakończenie wcześniejszego żądania. Odpowiedź pojawi się tutaj.",
  "status.messaging.busy": "Czeka zbyt wiele żądań. Spróbuj ponownie później.",
  "status.messaging.requestRefused":
    "Wiadomość od {name} nie dotarła do agenta, bo czekało zbyt wiele żądań. Wyślij ją ponownie, gdy agent będzie wolny.",
  "status.messaging.failed": "KiyaCodBots nie mógł dokończyć tego żądania. Szczegóły są na hoście KiyaCodBots.",
  "status.messaging.stalled":
    "Agent przez długi czas nie robił postępów, więc KiyaCodBots zakończył to żądanie. Wyślij wiadomość ponownie.",
  "status.messaging.noAnswer": "KiyaCodBots zakończył pracę bez odpowiedzi tekstowej.",
  "status.messaging.noAgent": "Żaden agent nie może tu jeszcze odpowiadać. Dodaj Slack Orchestrator w KiyaCodBots.",
  "status.messaging.delegated": "Członek zespołu nad tym pracuje. Odpowiedź pojawi się tutaj.",
  "status.messaging.delegatedBehindOtherWork":
    "Członek zespołu zajmie się tym po zakończeniu bieżącej pracy. Odpowiedź pojawi się tutaj.",
  "status.messaging.delegatedTo": "Członek zespołu {agent} nad tym pracuje. Odpowiedź pojawi się tutaj.",
  "status.messaging.delegatedToBusy":
    "Członek zespołu {agent} zajmie się tym po zakończeniu bieżącej pracy. Odpowiedź pojawi się tutaj.",
  "status.messaging.stopped": "Zatrzymano.",
  "status.messaging.stop": "Zatrzymaj",
  "status.messaging.approvalTitle": "KiyaCodBots prosi o zatwierdzenie, aby kontynuować.",
  "status.messaging.approvalTitleTeammate": "Członek zespołu {agent} prosi o zatwierdzenie, aby kontynuować.",
  "status.messaging.approvalCommand": "Uruchomienie polecenia",
  "status.messaging.approvalFileChange": "Zmiana plików",
  "status.messaging.approvalPermissions": "Dodatkowe uprawnienia",
  "status.messaging.approve": "Zatwierdź",
  "status.messaging.deny": "Odrzuć",
  "status.messaging.approvedBy": "Zatwierdzone przez: {user}.",
  "status.messaging.deniedBy": "Odrzucone przez: {user}.",
  "status.messaging.answeredOnHost": "Odpowiedziano na hoście KiyaCodBots.",
  "status.messaging.requestInactive": "To żądanie nie jest już aktywne.",
  "status.messaging.onlyRequester": "Tylko {user} może to zrobić. Może też odpowiedzieć host KiyaCodBots.",
  "status.messaging.hostOnly": "Na to żądanie może odpowiedzieć tylko host KiyaCodBots.",
  "status.messaging.filesSkipped": "Niektóre pliki nie zostały wysłane: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "Odpowiada w Slacku i pyta zespół",
  "status.messaging.discordNoAgent":
    "Żaden agent nie może tu jeszcze odpowiadać. Dodaj Discord Orchestrator w KiyaCodBots.",
  "status.messaging.discordOrchestratorName": "Discord Orchestrator",
  "status.messaging.discordOrchestratorTitle": "Odpowiada na Discordzie i pyta zespół",
  "status.messaging.integrationsSection": "Integracje",
  "status.messaging.signInReceived": "KiyaCodBots otrzymał instalację Slack. Możesz zamknąć tę kartę.",
  "status.messaging.signInUnknown":
    "KiyaCodBots nie rozpoczął tej instalacji Slack. Rozpocznij ją ponownie w KiyaCodBots.",
  "status.messaging.telegramNoAgent":
    "Żaden agent nie może tu jeszcze odpowiadać. W KiyaCodBots otwórz Marketplace > Aplikacje > Telegram i kliknij Dodaj agenta.",
  "status.messaging.telegramLinked":
    "KiyaCodBots jest połączony z tym czatem. Oznacz {bot} lub odpowiedz na wiadomość KiyaCodBots, aby zapytać agentów.",
  "status.messaging.telegramNotLinked":
    "KiyaCodBots nie jest połączony z tym czatem. Aby go połączyć, otwórz aplikację KiyaCodBots, przejdź do Marketplace → Aplikacje → Telegram i wybierz „Dodaj do grupy” lub „Otwórz czat prywatny”.",
  "status.messaging.telegramLinkTaken":
    "Inne konto KiyaCodBots jest połączone z tym czatem. Aby połączyć go z Twoim KiyaCodBots, najpierw odłącz go na tamtym koncie: Marketplace → Aplikacje → Telegram → „Odłącz”.",
  "status.messaging.telegramLinkLimit":
    "Ten serwer KiyaCodBots ma maksymalną liczbę czatów Telegram. Aby połączyć ten czat, odłącz inny czat w KiyaCodBots: Marketplace → Aplikacje → Telegram.",
  "status.messaging.telegramLinkExpired":
    "Ten link wygasł lub został już użyty. W KiyaCodBots przejdź do Marketplace → Aplikacje → Telegram i ponownie wybierz „Otwórz czat prywatny” lub „Dodaj do grupy”.",
  "status.messaging.telegramLinkFailed":
    "KiyaCodBots nie mógł połączyć tego czatu. Poczekaj kilka minut. Następnie w KiyaCodBots przejdź do Marketplace → Aplikacje → Telegram i ponownie wybierz „Dodaj do grupy” lub „Otwórz czat prywatny”.",
  "status.messaging.telegramLinkRefusedGroup":
    "KiyaCodBots nie mógł połączyć tej grupy. Możliwe przyczyny: link wygasł, serwer KiyaCodBots ma maksymalną liczbę czatów albo inne konto KiyaCodBots jest połączone z tą grupą. W KiyaCodBots przejdź do Marketplace → Aplikacje → Telegram i ponownie wybierz „Dodaj do grupy”.",
  "status.messaging.telegramOrchestratorName": "Telegram Orchestrator",
  "status.messaging.telegramOrchestratorTitle": "Odpowiada w Telegramie i pyta zespół",
  "status.messaging.whatsappNoAgent":
    "Żaden agent nie może tu jeszcze odpowiadać. Dodaj WhatsApp Orchestrator w KiyaCodBots.",
  "status.messaging.whatsappApprovalMenu": "Odpowiedz 1, aby zatwierdzić, lub 2, aby odrzucić.",
  "status.messaging.whatsappStopMenu": "Odpowiedz „stop”, aby zatrzymać.",
  "status.messaging.whatsappPairingCode":
    "Ten numer odpowiada tylko osobom, którym pozwolił właściciel. Przekaż właścicielowi ten kod: {code}",
  "status.messaging.whatsappPairingApproved": "Możesz teraz wysyłać prośby na ten numer.",
  "status.messaging.whatsappOwnChat": "Wiadomość do siebie",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *KiyaCodBots jest połączony*\n\nNapisz tutaj, aby poprosić swoich agentów. WhatsApp Orchestrator odpowiada albo przekazuje pracę właściwemu agentowi.\n\nWyślij *stop*, aby zatrzymać prośbę.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *KiyaCodBots jest połączony*\n\nOsoby, na które pozwolisz w KiyaCodBots, mogą już pisać na ten numer. Nowa osoba dostaje kod: zatwierdź go w KiyaCodBots w sekcji Prośby.\n\nWyślij *stop*, aby zatrzymać prośbę.",
  "status.messaging.whatsappOtherKiyaCodBots":
    "Z tym numerem WhatsApp jest połączony inny KiyaCodBots, więc możesz dostać dwie odpowiedzi. Aby to naprawić, otwórz Połączone urządzenia w WhatsAppie na telefonie i wyloguj KiyaCodBots, którego nie używasz.",
  "status.messaging.whatsappPaused":
    "KiyaCodBots przestał tu odpowiadać na 10 minut: w krótkim czasie przyszło za dużo wiadomości. Jeśli z tym numerem jest połączony inny KiyaCodBots, otwórz Połączone urządzenia w WhatsAppie na telefonie i wyloguj KiyaCodBots, którego nie używasz.",
  "status.messaging.whatsappNotDelivered": "WhatsApp nie przyjął tej odpowiedzi, więc ta osoba jej nie dostała.",
  "status.messaging.whatsappPartlyDelivered":
    "WhatsApp nie przyjął całej tej odpowiedzi, więc ta osoba dostała tylko jej część.",
  "status.messaging.whatsappOrchestratorName": "WhatsApp Orchestrator",
  "status.messaging.whatsappOrchestratorTitle": "Odpowiada w WhatsApp i pyta zespół",
} as const satisfies PartialTranslation<typeof source>;
