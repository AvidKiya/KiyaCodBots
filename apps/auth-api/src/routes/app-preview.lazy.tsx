import { DEFAULT_APP_LANGUAGE } from "@kiyahub/contracts/app-language";
import { loadLocale, resolveLocale } from "@kiyahub/i18n";
import { createLazyFileRoute } from "@tanstack/solid-router";
import { createClientOnlyFn } from "@tanstack/solid-start";
import { createSignal, lazy, onSettled, Show } from "solid-js";

const loadPlayground = createClientOnlyFn(() => import("@kiyahub/renderer-preview"));

const KiyaHubPlayground = lazy(() =>
  Promise.all([
    loadPlayground(),
    loadLocale(resolveLocale(DEFAULT_APP_LANGUAGE, navigator.language)).catch(() => undefined),
  ]).then(([module]) => ({ default: module.KiyaHubPlayground })),
);

export const Route = createLazyFileRoute("/app-preview")({ component: AppPreviewPage });

export function AppPreviewPage() {
  const [mounted, setMounted] = createSignal(false);
  onSettled(() => {
    setMounted(true);
  });

  return (
    <div id="root" class="kiyahub-playground-root" data-preview-variant="landing">
      <Show
        when={mounted()}
        fallback={<div class="kiyahub-playground-loading" role="status" aria-label="Loading KiyaHub preview" />}
      >
        <KiyaHubPlayground variant="landing" />
      </Show>
    </div>
  );
}
