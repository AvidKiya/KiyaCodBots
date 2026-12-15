import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "KiyaHub kan niet starten",
  "startup.failedBody":
    "{message}\n\nJe lokale gegevens zijn niet gereset of overschreven. Bekijk de handleiding voor probleemoplossing voor herstelstappen.",
  "startup.damagedDataBody":
    "De KiyaHub-gegevens op deze computer zijn beschadigd, en KiyaHub kan ze niet openen. Je lokale gegevens zijn niet teruggezet of overschreven.\n\nVerwijder de KiyaHub-gegevensmap niet. Maak er een kopie van voordat je het opnieuw probeert. Als KiyaHub na een paar pogingen niet opent, toont het een herstelvenster. Daar kun je de diagnose exporteren en het bestand meesturen met je melding.",
  "startup.archiveChangedTitle": "KiyaHub-bestanden zijn gewijzigd",
  "startup.archiveChangedBody":
    "Een ander programma heeft het KiyaHub-bestand app.asar gewijzigd. KiyaHub werkt nu, maar opent niet meer nadat je het afsluit.\n\nInstalleer KiyaHub opnieuw om het te herstellen. Je lokale gegevens blijven bewaard.",
  "startup.archiveChangedDownload": "KiyaHub downloaden",
  "startup.filesDamagedBody":
    "Sommige KiyaHub-bestanden zijn beschadigd of ontbreken.\n\nInstalleer KiyaHub opnieuw om het te herstellen. Je lokale gegevens blijven bewaard.",
  "startup.newerDataUpdatingTitle": "KiyaHub wordt bijgewerkt",
  "startup.newerDataUpdatingBody":
    "Een nieuwere versie van KiyaHub heeft je gegevens opgeslagen. KiyaHub installeert de nieuwste versie en opent daarna opnieuw.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.newerDataTitle": "Installeer de nieuwste KiyaHub",
  "startup.newerDataBody":
    "Een nieuwere versie van KiyaHub heeft je gegevens opgeslagen, en deze versie ({version}) kan ze niet openen. Installeer de nieuwste versie om je gegevens te openen.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.newerDataDownload": "KiyaHub downloaden",
  "startup.newerDataGuide": "Gids openen",
  "startup.newerDataQuit": "Stoppen",
  "startup.newerDataLoopTitle": "De nieuwste KiyaHub opende niet",
  "startup.newerDataLoopBody":
    "Een nieuwere versie van KiyaHub heeft je gegevens opgeslagen, en deze versie ({version}) kan ze niet openen. KiyaHub {loopVersion} stopte meerdere keren achter elkaar voordat het opende, dus het wordt niet opnieuw geïnstalleerd.\n\nInstalleer een versie nieuwer dan {loopVersion} zodra er een beschikbaar is. Open de gids voor hulp.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.newerDataReleases": "Versies tonen",
  "startup.recoveryWindowTitle": "KiyaHub-herstel",
  "startup.recoveryTitle": "KiyaHub is niet geopend",
  "startup.recoveryBody": {
    one: "KiyaHub {version} stopte voordat het openging, {count} keer achter elkaar. Je lokale gegevens zijn niet gewist of overschreven.",
    other:
      "KiyaHub {version} stopte voordat het openging, {count} keer achter elkaar. Je lokale gegevens zijn niet gewist of overschreven.",
  },
  "startup.recoveryHint":
    "Probeer het opnieuw, of installeer de laatste versie die wel opende. Exporteer voor hulp de diagnose en stuur het bestand mee met je melding.",
  "startup.recoveryHintLatest":
    "KiyaHub vond geen eerdere versie die je gegevens kan openen. Probeer het opnieuw, of installeer de nieuwste versie. Exporteer voor hulp de diagnose en stuur het bestand mee met je melding.",
  "startup.recoveryHintDamagedData":
    "De KiyaHub-gegevens op deze computer zijn beschadigd. Een andere versie van KiyaHub kan ze ook niet openen. Verwijder de gegevensmap niet: open hem en maak een kopie. Exporteer daarna de diagnose en stuur het bestand mee met je melding.",
  "startup.recoveryRetry": "Opnieuw",
  "startup.recoveryPreviousVersion": "Vorige versie downloaden",
  "startup.recoveryLatestVersion": "Nieuwste versie downloaden",
  "startup.recoveryExportDiagnostics": "Diagnose exporteren",
  "startup.recoveryOpenDataFolder": "Gegevensmap openen",
  "startup.recoveryQuit": "Stoppen",
  "startup.recoveryDiagnosticsSaved": "Het diagnosebestand is opgeslagen.",
  "startup.recoveryActionFailed": "KiyaHub kon deze actie niet uitvoeren.",
  "startup.databaseCheckTitle": "Database controleren",
  "startup.databaseCheckBody":
    "KiyaHub controleert je gegevens voordat het opent. Bij een grote database kan dit een paar minuten duren.",
} as const satisfies PartialTranslation<typeof source>;
