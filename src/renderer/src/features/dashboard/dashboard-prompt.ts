import type { DashboardCard } from "@kiyahub/contracts/ipc";
import { currentText } from "@kiyahub/ui/text";

export function dashboardUpdatePrompt(card: DashboardCard): string {
  return currentText().t("dashboard.askUpdate.prompt", { title: card.title, id: card.id });
}
