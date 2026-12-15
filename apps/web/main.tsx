import "./reload-chunks";
import { rememberPromotionCode } from "@kiyahub/contracts/promotion-code";
import { rememberReferralCode } from "@kiyahub/contracts/referral";
import { Button } from "@kiyahub/ui/button";
import { installPointerFocusGuard } from "@kiyahub/ui/pointer-focus";
import { useText } from "@kiyahub/ui/text";
import { render } from "@solidjs/web";
import { Errored } from "solid-js";
import { createBrowserAppPage } from "./BrowserAppPage";

const BrowserAppPage = createBrowserAppPage(() => import("@kiyahub/renderer-web"));

function ReloadApp() {
  const { t } = useText();
  return (
    <main class="app-loading" role="alert">
      <Button onClick={() => window.location.reload()}>{t("webClient.slowLoad.reload")}</Button>
    </main>
  );
}

installPointerFocusGuard();
rememberPromotionCode(() => window.localStorage, window.location.href, Date.now());
rememberReferralCode(() => window.localStorage, window.location.href, Date.now());

render(
  () => (
    <Errored fallback={() => <ReloadApp />}>
      <BrowserAppPage />
    </Errored>
  ),
  document.body,
);
