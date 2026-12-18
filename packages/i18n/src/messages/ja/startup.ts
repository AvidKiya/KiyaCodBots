import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "KiyaCodBots を起動できませんでした",
  "startup.failedBody":
    "{message}\n\nお使いのデータは初期化も上書きもされていません。復旧の手順はトラブルシューティングガイドをご覧ください。",
  "startup.damagedDataBody":
    "このコンピューターの KiyaCodBots のデータが破損しているため、KiyaCodBots はデータを開けません。お使いのデータは初期化も上書きもされていません。\n\nKiyaCodBots のデータフォルダーは削除しないでください。もう一度試す前に、フォルダーのコピーを作成してください。何度か試しても KiyaCodBots が開かない場合は、復旧ウィンドウが表示されます。そこで診断情報を書き出し、そのファイルをレポートと一緒に送ってください。",
  "startup.archiveChangedTitle": "KiyaCodBots のファイルが変更されました",
  "startup.archiveChangedBody":
    "別のプログラムが KiyaCodBots のファイル app.asar を変更しました。KiyaCodBots は今は動作していますが、終了すると次は起動しません。\n\n修復するには、KiyaCodBots をもう一度インストールしてください。ローカルのデータはそのまま残ります。",
  "startup.archiveChangedDownload": "KiyaCodBots をダウンロード",
  "startup.filesDamagedBody":
    "KiyaCodBots の一部のファイルが破損しているか、見つかりません。\n\n修復するには、KiyaCodBots をもう一度インストールしてください。ローカルのデータはそのまま残ります。",
  "startup.newerDataUpdatingTitle": "KiyaCodBots を更新しています",
  "startup.newerDataUpdatingBody":
    "新しいバージョンの KiyaCodBots がデータを保存しました。KiyaCodBots は最新バージョンをインストールしてから、もう一度開きます。\n\nローカルデータはリセットも上書きもされていません。",
  "startup.newerDataTitle": "最新の KiyaCodBots をインストールしてください",
  "startup.newerDataBody":
    "新しいバージョンの KiyaCodBots がデータを保存したため、このバージョン ({version}) では開けません。データを開くには最新バージョンをインストールしてください。\n\nローカルデータはリセットも上書きもされていません。",
  "startup.newerDataDownload": "KiyaCodBots をダウンロード",
  "startup.newerDataGuide": "ガイドを開く",
  "startup.newerDataQuit": "終了",
  "startup.newerDataLoopTitle": "最新の KiyaCodBots が開きませんでした",
  "startup.newerDataLoopBody":
    "新しいバージョンの KiyaCodBots がデータを保存したため、このバージョン ({version}) では開けません。KiyaCodBots {loopVersion} は開く前に何度も続けて停止したため、再インストールしません。\n\n{loopVersion} より新しいバージョンが公開されたら、それをインストールしてください。サポートが必要な場合は、ガイドを開いてください。\n\nローカルデータはリセットも上書きもされていません。",
  "startup.newerDataReleases": "リリースを表示",
  "startup.windowBlockedTitle": "KiyaCodBots のウィンドウを開けませんでした",
  "startup.windowBlockedBody":
    "このコンピューターのセキュリティソフトが KiyaCodBots のウィンドウを停止した可能性があります。最新バージョンの KiyaCodBots をインストールしてから、もう一度起動してください。それでも開かない場合は、セキュリティソフトで KiyaCodBots.exe を信頼するアプリケーションに追加してください。Windows セキュリティのスマート アプリ コントロールには、この設定はありません。\n\nローカルデータはリセットも上書きもされていません。",
  "startup.windowBlockedUpdatingBody":
    "このコンピューターのセキュリティソフトが KiyaCodBots のウィンドウを停止した可能性があります。KiyaCodBots は最新バージョンをインストールしてから、もう一度開きます。\n\nローカルデータはリセットも上書きもされていません。",
  "startup.recoveryWindowTitle": "KiyaCodBots の復旧",
  "startup.recoveryTitle": "KiyaCodBots を開けませんでした",
  "startup.recoveryBody": {
    other:
      "KiyaCodBots {version} は開く前に {count} 回続けて停止しました。ローカルデータはリセットも上書きもされていません。",
  },
  "startup.recoveryHint":
    "もう一度試すか、最後に開けたバージョンをインストールしてください。サポートが必要な場合は、診断情報を書き出し、そのファイルをレポートと一緒に送ってください。",
  "startup.recoveryHintLatest":
    "データを開ける以前のバージョンが見つかりませんでした。もう一度試すか、最新バージョンをインストールしてください。サポートが必要な場合は、診断情報を書き出し、そのファイルをレポートと一緒に送ってください。",
  "startup.recoveryHintDamagedData":
    "このコンピューターの KiyaCodBots のデータが破損しています。別のバージョンの KiyaCodBots でも開けません。データフォルダーは削除せず、開いてコピーを作成してください。その後、診断情報を書き出し、そのファイルをレポートと一緒に送ってください。",
  "startup.recoveryRetry": "再試行",
  "startup.recoveryPreviousVersion": "前のバージョンをダウンロード",
  "startup.recoveryLatestVersion": "最新バージョンをダウンロード",
  "startup.recoveryExportDiagnostics": "診断情報を書き出す",
  "startup.recoveryOpenDataFolder": "データフォルダを開く",
  "startup.recoveryQuit": "終了",
  "startup.recoveryDiagnosticsSaved": "診断ファイルを保存しました。",
  "startup.recoveryActionFailed": "KiyaCodBots はこの操作を実行できませんでした。",
  "startup.databaseCheckTitle": "データベースを確認しています",
  "startup.databaseCheckBody":
    "KiyaCodBots は起動前にデータを確認しています。データベースが大きい場合、数分かかることがあります。",
} as const satisfies PartialTranslation<typeof source>;
