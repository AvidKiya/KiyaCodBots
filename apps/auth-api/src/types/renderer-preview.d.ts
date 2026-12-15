declare module "@kiyahub/renderer-preview" {
  import type { JSX } from "@solidjs/web";

  export interface KiyaHubPlaygroundProps {
    variant?: "default" | "landing";
    theme?: "dark" | "light";
  }

  export function KiyaHubPlayground(props: KiyaHubPlaygroundProps): JSX.Element;
}
