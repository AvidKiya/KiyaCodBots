import { SponsorsPage } from "@openbot/ui/features/sponsors/SponsorsPage";
import { appPort } from "../../app-port";
import { useWindowPage } from "./window-page-context";

export function CreditsPage() {
  const windowPage = useWindowPage();
  return (
    <SponsorsPage
      headerFrame="window"
      onClose={() => windowPage.showAgents()}
      onOpenLink={(url) => void appPort().openUrl(url)}
    />
  );
}
