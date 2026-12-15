import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "KiyaHub no pudo iniciarse",
  "startup.failedBody":
    "{message}\n\nTus datos locales no se han restablecido ni sobrescrito. Consulta la guía de solución de problemas para recuperarlos.",
  "startup.damagedDataBody":
    "Los datos de KiyaHub en este ordenador están dañados y KiyaHub no puede abrirlos. Tus datos locales no se restablecieron ni se sobrescribieron.\n\nNo elimines la carpeta de datos de KiyaHub. Haz una copia antes de volver a intentarlo. Si KiyaHub no se abre después de varios intentos, muestra una ventana de recuperación. Allí puedes exportar el diagnóstico y enviar el archivo con tu informe.",
  "startup.archiveChangedTitle": "Se cambiaron archivos de KiyaHub",
  "startup.archiveChangedBody":
    "Otro programa cambió el archivo app.asar de KiyaHub. KiyaHub funciona ahora, pero no se abrirá después de cerrarlo.\n\nPara repararlo, vuelve a instalar KiyaHub. Tus datos locales se conservan.",
  "startup.archiveChangedDownload": "Descargar KiyaHub",
  "startup.filesDamagedBody":
    "Algunos archivos de KiyaHub están dañados o faltan.\n\nPara repararlo, vuelve a instalar KiyaHub. Tus datos locales se conservan.",
  "startup.newerDataUpdatingTitle": "Actualizando KiyaHub",
  "startup.newerDataUpdatingBody":
    "Una versión más reciente de KiyaHub guardó tus datos. KiyaHub instala la última versión y luego se abre de nuevo.\n\nTus datos locales no se restablecieron ni se sobrescribieron.",
  "startup.newerDataTitle": "Instala la última versión de KiyaHub",
  "startup.newerDataBody":
    "Una versión más reciente de KiyaHub guardó tus datos y esta versión ({version}) no puede abrirlos. Instala la última versión para abrir tus datos.\n\nTus datos locales no se restablecieron ni se sobrescribieron.",
  "startup.newerDataDownload": "Descargar KiyaHub",
  "startup.newerDataGuide": "Abrir guía",
  "startup.newerDataQuit": "Salir",
  "startup.newerDataLoopTitle": "La última versión de KiyaHub no se abrió",
  "startup.newerDataLoopBody":
    "Una versión más reciente de KiyaHub guardó tus datos y esta versión ({version}) no puede abrirlos. KiyaHub {loopVersion} se detuvo antes de abrirse varias veces seguidas, así que no se vuelve a instalar.\n\nInstala una versión más reciente que {loopVersion} cuando esté disponible. Para obtener ayuda, abre la guía.\n\nTus datos locales no se restablecieron ni se sobrescribieron.",
  "startup.newerDataReleases": "Ver versiones",
  "startup.recoveryWindowTitle": "Recuperación de KiyaHub",
  "startup.recoveryTitle": "KiyaHub no se abrió",
  "startup.recoveryBody": {
    one: "KiyaHub {version} se detuvo antes de abrirse, {count} vez seguida. Tus datos locales no se restablecieron ni se sobrescribieron.",
    other:
      "KiyaHub {version} se detuvo antes de abrirse, {count} veces seguidas. Tus datos locales no se restablecieron ni se sobrescribieron.",
  },
  "startup.recoveryHint":
    "Vuelve a intentarlo o instala la última versión que se abrió. Para obtener ayuda, exporta el diagnóstico y envía el archivo con tu informe.",
  "startup.recoveryHintLatest":
    "KiyaHub no encontró una versión anterior que pueda abrir tus datos. Vuelve a intentarlo o instala la última versión. Para obtener ayuda, exporta el diagnóstico y envía el archivo con tu informe.",
  "startup.recoveryHintDamagedData":
    "Los datos de KiyaHub en este ordenador están dañados. Otra versión de KiyaHub tampoco puede abrirlos. No elimines la carpeta de datos: ábrela y haz una copia. Después exporta el diagnóstico y envía el archivo con tu informe.",
  "startup.recoveryRetry": "Reintentar",
  "startup.recoveryPreviousVersion": "Descargar versión anterior",
  "startup.recoveryLatestVersion": "Descargar última versión",
  "startup.recoveryExportDiagnostics": "Exportar diagnóstico",
  "startup.recoveryOpenDataFolder": "Abrir carpeta de datos",
  "startup.recoveryQuit": "Salir",
  "startup.recoveryDiagnosticsSaved": "El archivo de diagnóstico se guardó.",
  "startup.recoveryActionFailed": "KiyaHub no pudo realizar esta acción.",
  "startup.databaseCheckTitle": "Comprobando la base de datos",
  "startup.databaseCheckBody":
    "KiyaHub comprueba tus datos antes de abrirse. Con una base de datos grande, esto puede tardar unos minutos.",
} as const satisfies PartialTranslation<typeof source>;
