declare module "@openbot/renderer-preview" {
  import type { JSX } from "@solidjs/web";

  export interface KiyaCodBotsPlaygroundProps {
    variant?: "default" | "landing";
    theme?: "dark" | "light";
  }

  export function KiyaCodBotsPlayground(props: KiyaCodBotsPlaygroundProps): JSX.Element;
}
