import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "KiyaCodBots kan niet starten",
  "startup.failedBody":
    "{message}\n\nJe lokale gegevens zijn niet gereset of overschreven. Bekijk de handleiding voor probleemoplossing voor herstelstappen.",
  "startup.damagedDataBody":
    "De KiyaCodBots-gegevens op deze computer zijn beschadigd, en KiyaCodBots kan ze niet openen. Je lokale gegevens zijn niet teruggezet of overschreven.\n\nVerwijder de KiyaCodBots-gegevensmap niet. Maak er een kopie van voordat je het opnieuw probeert. Als KiyaCodBots na een paar pogingen niet opent, toont het een herstelvenster. Daar kun je de diagnose exporteren en het bestand meesturen met je melding.",
  "startup.archiveChangedTitle": "KiyaCodBots-bestanden zijn gewijzigd",
  "startup.archiveChangedBody":
    "Een ander programma heeft het KiyaCodBots-bestand app.asar gewijzigd. KiyaCodBots werkt nu, maar opent niet meer nadat je het afsluit.\n\nInstalleer KiyaCodBots opnieuw om het te herstellen. Je lokale gegevens blijven bewaard.",
  "startup.archiveChangedDownload": "KiyaCodBots downloaden",
  "startup.filesDamagedBody":
    "Sommige KiyaCodBots-bestanden zijn beschadigd of ontbreken.\n\nInstalleer KiyaCodBots opnieuw om het te herstellen. Je lokale gegevens blijven bewaard.",
  "startup.newerDataUpdatingTitle": "KiyaCodBots wordt bijgewerkt",
  "startup.newerDataUpdatingBody":
    "Een nieuwere versie van KiyaCodBots heeft je gegevens opgeslagen. KiyaCodBots installeert de nieuwste versie en opent daarna opnieuw.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.newerDataTitle": "Installeer de nieuwste KiyaCodBots",
  "startup.newerDataBody":
    "Een nieuwere versie van KiyaCodBots heeft je gegevens opgeslagen, en deze versie ({version}) kan ze niet openen. Installeer de nieuwste versie om je gegevens te openen.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.newerDataDownload": "KiyaCodBots downloaden",
  "startup.newerDataGuide": "Gids openen",
  "startup.newerDataQuit": "Stoppen",
  "startup.newerDataLoopTitle": "De nieuwste KiyaCodBots opende niet",
  "startup.newerDataLoopBody":
    "Een nieuwere versie van KiyaCodBots heeft je gegevens opgeslagen, en deze versie ({version}) kan ze niet openen. KiyaCodBots {loopVersion} stopte meerdere keren achter elkaar voordat het opende, dus het wordt niet opnieuw geïnstalleerd.\n\nInstalleer een versie nieuwer dan {loopVersion} zodra er een beschikbaar is. Open de gids voor hulp.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.newerDataReleases": "Versies tonen",
  "startup.windowBlockedTitle": "KiyaCodBots kon zijn venster niet openen",
  "startup.windowBlockedBody":
    "Beveiligingssoftware op deze computer heeft het KiyaCodBots-venster waarschijnlijk gestopt. Installeer de nieuwste versie van KiyaCodBots en start het daarna opnieuw. Opent KiyaCodBots dan nog steeds niet, voeg KiyaCodBots.exe dan in je beveiligingssoftware toe als vertrouwde toepassing. Slim app-beheer in Windows-beveiliging heeft hier geen instelling voor.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.windowBlockedUpdatingBody":
    "Beveiligingssoftware op deze computer heeft het KiyaCodBots-venster waarschijnlijk gestopt. KiyaCodBots installeert de nieuwste versie en opent daarna opnieuw.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.recoveryWindowTitle": "KiyaCodBots-herstel",
  "startup.recoveryTitle": "KiyaCodBots is niet geopend",
  "startup.recoveryBody": {
    one: "KiyaCodBots {version} stopte voordat het openging, {count} keer achter elkaar. Je lokale gegevens zijn niet gewist of overschreven.",
    other:
      "KiyaCodBots {version} stopte voordat het openging, {count} keer achter elkaar. Je lokale gegevens zijn niet gewist of overschreven.",
  },
  "startup.recoveryHint":
    "Probeer het opnieuw, of installeer de laatste versie die wel opende. Exporteer voor hulp de diagnose en stuur het bestand mee met je melding.",
  "startup.recoveryHintLatest":
    "KiyaCodBots vond geen eerdere versie die je gegevens kan openen. Probeer het opnieuw, of installeer de nieuwste versie. Exporteer voor hulp de diagnose en stuur het bestand mee met je melding.",
  "startup.recoveryHintDamagedData":
    "De KiyaCodBots-gegevens op deze computer zijn beschadigd. Een andere versie van KiyaCodBots kan ze ook niet openen. Verwijder de gegevensmap niet: open hem en maak een kopie. Exporteer daarna de diagnose en stuur het bestand mee met je melding.",
  "startup.recoveryRetry": "Opnieuw",
  "startup.recoveryPreviousVersion": "Vorige versie downloaden",
  "startup.recoveryLatestVersion": "Nieuwste versie downloaden",
  "startup.recoveryExportDiagnostics": "Diagnose exporteren",
  "startup.recoveryOpenDataFolder": "Gegevensmap openen",
  "startup.recoveryQuit": "Stoppen",
  "startup.recoveryDiagnosticsSaved": "Het diagnosebestand is opgeslagen.",
  "startup.recoveryActionFailed": "KiyaCodBots kon deze actie niet uitvoeren.",
  "startup.databaseCheckTitle": "Database controleren",
  "startup.databaseCheckBody":
    "KiyaCodBots controleert je gegevens voordat het opent. Bij een grote database kan dit een paar minuten duren.",
} as const satisfies PartialTranslation<typeof source>;
