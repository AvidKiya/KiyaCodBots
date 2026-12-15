import { defineMessages } from "../../message";

export const messages = defineMessages("startup", {
  "startup.failedTitle": "KiyaHub couldn’t start",
  "startup.failedBody":
    "{message}\n\nYour local data was not reset or overwritten. See the troubleshooting guide for recovery steps.",
  "startup.damagedDataBody":
    "The KiyaHub data on this computer is damaged, and KiyaHub cannot open it. Your local data was not reset or overwritten.\n\nDo not delete the KiyaHub data folder. Make a copy of it before you try again. If KiyaHub does not open after several tries, it shows a recovery window. There you can export the diagnostics and send the file with your report.",
  "startup.archiveChangedTitle": "KiyaHub files were changed",
  "startup.archiveChangedBody":
    "Another program changed the KiyaHub file app.asar. KiyaHub runs now, but it will not open after you quit it.\n\nTo repair KiyaHub, install it again. Your local data stays.",
  "startup.archiveChangedDownload": "Download KiyaHub",
  "startup.filesDamagedBody":
    "Some KiyaHub files are damaged or missing.\n\nTo repair KiyaHub, install it again. Your local data stays.",
  "startup.newerDataUpdatingTitle": "Updating KiyaHub",
  "startup.newerDataUpdatingBody":
    "A newer version of KiyaHub saved your data. KiyaHub installs the latest version and then opens again.\n\nYour local data was not reset or overwritten.",
  "startup.newerDataTitle": "Install the latest KiyaHub",
  "startup.newerDataBody":
    "A newer version of KiyaHub saved your data, and this version ({version}) cannot open it. Install the latest version to open your data.\n\nYour local data was not reset or overwritten.",
  "startup.newerDataDownload": "Download KiyaHub",
  "startup.newerDataGuide": "Open guide",
  "startup.newerDataQuit": "Quit",
  "startup.newerDataLoopTitle": "The latest KiyaHub did not open",
  "startup.newerDataLoopBody":
    "A newer version of KiyaHub saved your data, and this version ({version}) cannot open it. KiyaHub {loopVersion} stopped before it opened several times in a row, so it is not installed again.\n\nInstall a version newer than {loopVersion} when one is available. To get help, open the guide.\n\nYour local data was not reset or overwritten.",
  "startup.newerDataReleases": "Show releases",
  "startup.recoveryWindowTitle": "KiyaHub recovery",
  "startup.recoveryTitle": "KiyaHub did not open",
  "startup.recoveryBody": {
    one: "KiyaHub {version} stopped before it opened, {count} time in a row. Your local data was not reset or overwritten.",
    other:
      "KiyaHub {version} stopped before it opened, {count} times in a row. Your local data was not reset or overwritten.",
  },
  "startup.recoveryHint":
    "Try again, or install the last version that opened. To get help, export the diagnostics and send the file with your report.",
  "startup.recoveryHintLatest":
    "KiyaHub found no earlier version that can open your data. Try again, or install the latest version. To get help, export the diagnostics and send the file with your report.",
  "startup.recoveryHintDamagedData":
    "The KiyaHub data on this computer is damaged. Another version of KiyaHub cannot open it. Do not delete the data folder: open it and make a copy. Then export the diagnostics and send the file with your report.",
  "startup.recoveryRetry": "Try again",
  "startup.recoveryPreviousVersion": "Download previous version",
  "startup.recoveryLatestVersion": "Download latest version",
  "startup.recoveryExportDiagnostics": "Export diagnostics",
  "startup.recoveryOpenDataFolder": "Open data folder",
  "startup.recoveryQuit": "Quit",
  "startup.recoveryDiagnosticsSaved": "The diagnostics file is saved.",
  "startup.recoveryActionFailed": "KiyaHub could not do this action.",
  "startup.databaseCheckTitle": "Checking the database",
  "startup.databaseCheckBody":
    "KiyaHub checks your data before it opens. With a large database, this can take a few minutes.",
});
