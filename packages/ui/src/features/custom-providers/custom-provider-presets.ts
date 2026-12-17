import { DEFAULT_MODEL_SERVERS, type DefaultModelServerId, detectedModelServerKey } from "@openbot/contracts/ipc";
import type { DetectedProvider, ProviderDetection } from "./detected-providers";

export type IranianProviderPresetId = "avalai" | "hooshvana" | "liara" | "metis" | "gapgpt";

export type CustomProviderPresetId = "ollama" | "lmstudio" | "openai-compatible" | "acp" | IranianProviderPresetId;

export type LocalServerProbe = { status: "checking" } | { status: "running"; models: number };

export interface IranianProviderPreset {
  readonly id: IranianProviderPresetId;
  readonly name: string;
  readonly baseUrl: string;
  readonly docsUrl: string;
  readonly badges: readonly {
    readonly variant: "success-light" | "secondary";
    readonly key:
      | "customProvider.iran.badge.recommended"
      | "customProvider.iran.badge.mostReliable"
      | "customProvider.iran.badge.cheapest"
      | "customProvider.iran.badge.budget"
      | "customProvider.iran.badge.trusted"
      | "customProvider.iran.badge.tomanPricing"
      | "customProvider.iran.badge.rialPayment"
      | "customProvider.iran.badge.iranDatacenter"
      | "customProvider.iran.badge.popular"
      | "customProvider.iran.badge.codexReady";
  }[];
  readonly descriptionKey:
    | "customProvider.iran.avalaiDescription"
    | "customProvider.iran.hooshvanaDescription"
    | "customProvider.iran.liaraDescription"
    | "customProvider.iran.metisDescription"
    | "customProvider.iran.gapgptDescription";
}

export const IRANIAN_PROVIDER_PRESETS: readonly IranianProviderPreset[] = [
  {
    id: "avalai",
    name: "AvalAI",
    baseUrl: "https://api.avalai.ir/v1",
    docsUrl: "https://docs.avalai.ir/en/",
    badges: [
      { variant: "success-light", key: "customProvider.iran.badge.recommended" },
      { variant: "secondary", key: "customProvider.iran.badge.mostReliable" },
      { variant: "secondary", key: "customProvider.iran.badge.rialPayment" },
    ],
    descriptionKey: "customProvider.iran.avalaiDescription",
  },
  {
    id: "hooshvana",
    name: "Hooshvana",
    baseUrl: "https://hooshvana.ir/api/v1",
    docsUrl: "https://hooshvana.ir/",
    badges: [
      { variant: "success-light", key: "customProvider.iran.badge.cheapest" },
      { variant: "secondary", key: "customProvider.iran.badge.tomanPricing" },
      { variant: "secondary", key: "customProvider.iran.badge.rialPayment" },
    ],
    descriptionKey: "customProvider.iran.hooshvanaDescription",
  },
  {
    id: "liara",
    name: "Liara AI",
    baseUrl: "https://ai.liara.ir/api/WORKSPACE_ID/v1",
    docsUrl: "https://developers.liara.ir/pages/ai",
    badges: [
      { variant: "secondary", key: "customProvider.iran.badge.trusted" },
      { variant: "secondary", key: "customProvider.iran.badge.iranDatacenter" },
      { variant: "secondary", key: "customProvider.iran.badge.rialPayment" },
    ],
    descriptionKey: "customProvider.iran.liaraDescription",
  },
  {
    id: "metis",
    name: "Metis AI",
    baseUrl: "https://api.metisai.ir/openai/v1",
    docsUrl: "https://docs.metisai.ir/api/wrapper/",
    badges: [
      { variant: "secondary", key: "customProvider.iran.badge.trusted" },
      { variant: "secondary", key: "customProvider.iran.badge.codexReady" },
      { variant: "secondary", key: "customProvider.iran.badge.rialPayment" },
    ],
    descriptionKey: "customProvider.iran.metisDescription",
  },
  {
    id: "gapgpt",
    name: "GapGPT",
    baseUrl: "https://api.gapgpt.app/v1",
    docsUrl: "https://gapgpt.app/platform-v2/docs/quickstart",
    badges: [
      { variant: "success-light", key: "customProvider.iran.badge.budget" },
      { variant: "secondary", key: "customProvider.iran.badge.popular" },
      { variant: "secondary", key: "customProvider.iran.badge.rialPayment" },
    ],
    descriptionKey: "customProvider.iran.gapgptDescription",
  },
];

function findIranianPreset(id: CustomProviderPresetId): IranianProviderPreset | undefined {
  return IRANIAN_PROVIDER_PRESETS.find((preset) => preset.id === id);
}

function foundServer(detection: ProviderDetection | undefined, id: DefaultModelServerId) {
  const key = detectedModelServerKey(DEFAULT_MODEL_SERVERS[id].baseUrl);
  return detection?.found.find((row) => row.kind === "models" && row.key === key);
}

export function localServerProbes(
  detection: ProviderDetection | undefined,
): Partial<Record<DefaultModelServerId, LocalServerProbe>> {
  const probes: Partial<Record<DefaultModelServerId, LocalServerProbe>> = {};
  for (const id of ["ollama", "lmstudio"] as const) {
    const found = foundServer(detection, id);
    if (found?.kind === "models") probes[id] = { status: "running", models: found.models.length };
    else if (detection?.scanning) probes[id] = { status: "checking" };
  }
  return probes;
}

export function presetSetupProvider(
  preset: CustomProviderPresetId,
  detection: ProviderDetection | undefined,
): DetectedProvider {
  if (preset === "acp") return { kind: "agent", key: "", id: "", name: "", command: "", args: "" };
  if (preset === "openai-compatible") return { kind: "models", key: "", id: "", name: "", baseUrl: "", models: [] };
  if (preset !== "ollama" && preset !== "lmstudio") {
    const iranian = findIranianPreset(preset);
    if (iranian) {
      return {
        kind: "models",
        key: detectedModelServerKey(iranian.baseUrl),
        id: iranian.id,
        name: iranian.name,
        baseUrl: iranian.baseUrl,
        models: [],
      };
    }
    return { kind: "models", key: "", id: "", name: "", baseUrl: "", models: [] };
  }
  const found = foundServer(detection, preset);
  if (found) return found;
  const server = DEFAULT_MODEL_SERVERS[preset];
  return {
    kind: "models",
    key: detectedModelServerKey(server.baseUrl),
    id: preset,
    name: server.name,
    baseUrl: server.baseUrl,
    models: [],
  };
}
