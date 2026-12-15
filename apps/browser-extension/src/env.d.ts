interface ImportMetaEnv {
  readonly VITE_KIYAHUB_API_URL: string;
  readonly VITE_KIYAHUB_WEB_URL: string;
  readonly VITE_KIYAHUB_X_RULES_URL: string;
  readonly VITE_KIYAHUB_ANALYTICS_URL: string;
}

declare const __KIYAHUB_X_NOTES__: boolean;

declare var kiyahubRefs: Map<string, WeakRef<Element>> | undefined;
declare var kiyahubOverlayHost: HTMLElement | undefined;
declare var kiyahubControlQueue: string[] | undefined;
declare var kiyahubControlWake: (() => void) | undefined;
declare var kiyahubControlListening: boolean | undefined;
declare var kiyahubAgentPress: { x: number; y: number; until: number } | undefined;
