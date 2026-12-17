// KiyaBot by KiyaHub — Shared Catalog for Iranian AI Providers & Hugging Face + Unsloth Local Models.
// All provider base URLs were verified against official provider documentation.

export interface KiyaHubProviderPreset {
  readonly id: string;
  readonly name: string;
  readonly nameFa: string;
  readonly region: "iran" | "global" | "local";
  readonly badge: string;
  readonly badgeFa: string;
  readonly baseUrl: string;
  readonly requiresWorkspacePath?: boolean;
  readonly userEnteredUrl?: boolean;
  readonly docsUrl: string;
  readonly apiKeyLabel: string;
  readonly description: string;
  readonly descriptionFa: string;
  readonly defaultModels: readonly {
    readonly id: string;
    readonly name: string;
    readonly contextWindow?: number;
  }[];
}

export const KIYAHUB_PROVIDER_PRESETS: readonly KiyaHubProviderPreset[] = [
  {
    id: "avalai",
    name: "AvalAI",
    nameFa: "اول‌ای‌آی (AvalAI)",
    region: "iran",
    badge: "Iran · Rial",
    badgeFa: "ایران · پرداخت ریالی",
    baseUrl: "https://api.avalai.ir/v1",
    docsUrl: "https://docs.avalai.ir/en/api-reference/introduction",
    apiKeyLabel: "AVALAI_API_KEY",
    description: "Unified OpenAI/Anthropic-compatible gateway with 450+ models and domestic Iranian Rial billing.",
    descriptionFa: "درگاه یکپارچه سازگار با OpenAI و Anthropic با بیش از ۴۵۰ مدل و پرداخت بانکی ریالی.",
    defaultModels: [
      { id: "gpt-4o-mini", name: "GPT-4o mini", contextWindow: 128000 },
      { id: "gpt-4o", name: "GPT-4o", contextWindow: 128000 },
      { id: "claude-sonnet-4-5", name: "Claude Sonnet 4.5", contextWindow: 200000 },
      { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash", contextWindow: 1000000 },
    ],
  },
  {
    id: "gapgpt",
    name: "GapGPT (Iran)",
    nameFa: "گپ‌جی‌پی‌تی — داخلی",
    region: "iran",
    badge: "Iran · Rial",
    badgeFa: "ایران · پرداخت ریالی",
    baseUrl: "https://api.gapgpt.ir/v1",
    docsUrl: "https://gapgpt.ir/platform-v2/docs/quickstart",
    apiKeyLabel: "GAPGPT_API_KEY",
    description: "Iranian OpenAI-compatible API with Persian docs and Rial billing for GPT, Claude, and Gemini.",
    descriptionFa: "درگاه ایرانی سازگار با OpenAI با مستندات فارسی و پرداخت ریالی برای GPT، Claude و Gemini.",
    defaultModels: [
      { id: "gpt-4o", name: "GPT-4o", contextWindow: 128000 },
      { id: "gpt-4o-mini", name: "GPT-4o mini", contextWindow: 128000 },
      { id: "claude-3-7-sonnet", name: "Claude 3.7 Sonnet", contextWindow: 200000 },
      { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash", contextWindow: 1000000 },
    ],
  },
  {
    id: "gapgpt-global",
    name: "GapGPT (Global CDN)",
    nameFa: "گپ‌جی‌پی‌تی — CDN خارجی",
    region: "iran",
    badge: "Iran · Global CDN",
    badgeFa: "ایران · مسیر بین‌المللی",
    baseUrl: "https://api.gapapi.com/v1",
    docsUrl: "https://gapgpt.ir/platform-v2/docs/quickstart",
    apiKeyLabel: "GAPGPT_API_KEY",
    description: "Global CDN mirror of GapGPT for servers hosted outside Iran.",
    descriptionFa: "آدرس CDN بین‌المللی گپ‌جی‌پی‌تی برای اتصال پایدار از سرورهای خارج از ایران.",
    defaultModels: [
      { id: "gpt-4o", name: "GPT-4o", contextWindow: 128000 },
      { id: "gpt-4o-mini", name: "GPT-4o mini", contextWindow: 128000 },
    ],
  },
  {
    id: "liara-ai",
    name: "Liara AI",
    nameFa: "هوش مصنوعی لیارا (Liara AI)",
    region: "iran",
    badge: "Iran · Workspace",
    badgeFa: "ایران · فضای کاری",
    baseUrl: "https://ai.liara.ir/api/WORKSPACE_ID/v1",
    requiresWorkspacePath: true,
    docsUrl: "https://developers.liara.ir/pages/ai",
    apiKeyLabel: "LIARA_AI_API_KEY",
    description:
      "Liara PaaS OpenAI-compatible AI gateway with Rial billing. Replace WORKSPACE_ID with your workspace ID.",
    descriptionFa: "پلتفرم ابری لیارا با پرداخت ریالی. مقدار WORKSPACE_ID را با شناسه‌ی فضای کاری خودتان جایگزین کنید.",
    defaultModels: [
      { id: "openai/gpt-4o-mini", name: "GPT-4o mini (Liara)", contextWindow: 128000 },
      { id: "google/gemini-2.5-flash", name: "Gemini 2.5 Flash (Liara)", contextWindow: 1000000 },
    ],
  },
  {
    id: "metisai",
    name: "Metis AI",
    nameFa: "متیس ای‌آی (Metis AI)",
    region: "iran",
    badge: "Iran · Rial",
    badgeFa: "ایران · پرداخت ریالی",
    baseUrl: "https://api.metisai.ir/api/v1/wrapper/openai_chat_completion",
    docsUrl: "https://metisai.ir/",
    apiKeyLabel: "METIS_API_KEY",
    description:
      "Iranian AI wrapper gateway with Rial billing. Outside Iran, you can swap the host to api.tapsage.com.",
    descriptionFa:
      "درگاه ایرانی متیس ای‌آی با پرداخت ریالی. از خارج از ایران می‌توانید هاست را به api.tapsage.com تغییر دهید.",
    defaultModels: [{ id: "gpt-4o-mini", name: "GPT-4o mini", contextWindow: 128000 }],
  },
  {
    id: "arvancloud-ai",
    name: "ArvanCloud AI",
    nameFa: "آروان‌کلود (ArvanCloud AI)",
    region: "iran",
    badge: "Iran · Enterprise",
    badgeFa: "ایران · ابری",
    baseUrl: "",
    userEnteredUrl: true,
    docsUrl: "https://www.arvancloud.ir/fa/products/aiaas/api/openai",
    apiKeyLabel: "ARVAN_API_KEY",
    description: "Enterprise Iranian AIaaS. Copy your workspace OpenAI-compatible Base URL from the ArvanCloud panel.",
    descriptionFa: "سرویس AIaaS آروان‌کلود. آدرس Base URL اختصاصی فضای کاری را از پنل آروان‌کلود کپی کنید.",
    defaultModels: [],
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    nameFa: "اوپن‌روتر (OpenRouter)",
    region: "global",
    badge: "Global · 300+ models",
    badgeFa: "جهانی · ۳۰۰+ مدل",
    baseUrl: "https://openrouter.ai/api/v1",
    docsUrl: "https://openrouter.ai/docs",
    apiKeyLabel: "OPENROUTER_API_KEY",
    description: "Access hundreds of frontier and open-weights models through one OpenAI-compatible key.",
    descriptionFa: "دسترسی به صدها مدل تجاری و متن‌باز تنها با یک کلید API سازگار با OpenAI.",
    defaultModels: [
      { id: "deepseek/deepseek-r1:free", name: "DeepSeek R1 (Free)", contextWindow: 64000 },
      { id: "qwen/qwen3-coder:free", name: "Qwen3 Coder (Free)", contextWindow: 128000 },
      { id: "anthropic/claude-sonnet-4.5", name: "Claude Sonnet 4.5", contextWindow: 200000 },
    ],
  },
  {
    id: "huggingface-router",
    name: "Hugging Face Router",
    nameFa: "هاگینگ‌فیس (Inference Router)",
    region: "global",
    badge: "Global · Open Models",
    badgeFa: "جهانی · مدل‌های متن‌باز",
    baseUrl: "https://router.huggingface.co/v1",
    docsUrl: "https://huggingface.co/docs/inference-providers",
    apiKeyLabel: "HF_TOKEN",
    description: "Run open models hosted across Hugging Face inference providers with your HF access token.",
    descriptionFa: "اجرای ابری مدل‌های متن‌باز از طریق هاگینگ‌فیس با توکن شخصی HF.",
    defaultModels: [
      { id: "Qwen/Qwen3-8B", name: "Qwen3 8B", contextWindow: 32768 },
      { id: "deepseek-ai/DeepSeek-R1-0528-Qwen3-8B", name: "DeepSeek R1 Qwen3 8B", contextWindow: 65536 },
    ],
  },
  {
    id: "unsloth-llama-server",
    name: "Unsloth Local (llama.cpp)",
    nameFa: "مدل محلی Unsloth (llama.cpp)",
    region: "local",
    badge: "Local · Offline",
    badgeFa: "محلی · آفلاین",
    baseUrl: "http://127.0.0.1:8080/v1",
    docsUrl: "https://unsloth.ai/docs",
    apiKeyLabel: "NONE_REQUIRED",
    description: "Connect directly to a local llama-server running Unsloth Dynamic 2.0 GGUF models on your machine.",
    descriptionFa: "اتصال مستقیم به سرور محلی llama.cpp برای اجرای مدل‌های Unsloth Dynamic 2.0 به‌صورت کاملاً آفلاین.",
    defaultModels: [{ id: "local-unsloth-gguf", name: "Active Unsloth GGUF Model", contextWindow: 32768 }],
  },
  {
    id: "ollama-local",
    name: "Ollama (hf.co/unsloth)",
    nameFa: "اولاما محلی (Ollama + Unsloth)",
    region: "local",
    badge: "Local · Offline",
    badgeFa: "محلی · آفلاین",
    baseUrl: "http://127.0.0.1:11434/v1",
    docsUrl: "https://ollama.com/library",
    apiKeyLabel: "NONE_REQUIRED",
    description: "Run any Unsloth GGUF from Hugging Face directly via Ollama (`ollama run hf.co/unsloth/...`).",
    descriptionFa: "اجرای مستقیم مدل‌های Unsloth هاگینگ‌فیس در Ollama با یک دستور.",
    defaultModels: [
      { id: "hf.co/unsloth/Qwen3-4B-Instruct-2507-GGUF:UD-Q4_K_XL", name: "Qwen3 4B Unsloth", contextWindow: 32768 },
    ],
  },
];

export type LocalModelCategory = "mobile" | "fast" | "persian" | "reasoning" | "coding" | "heavy";

export interface UnslothLocalModel {
  readonly id: string;
  readonly repoId: string;
  readonly displayName: string;
  readonly quant: string;
  readonly sizeGb: number;
  readonly minRamGb: number;
  readonly recommendedRamGb: number;
  readonly minVramGb: number;
  readonly contextWindow: number;
  readonly category: LocalModelCategory;
  readonly summary: string;
  readonly summaryFa: string;
  readonly mobileFriendly: boolean;
}

// Exact Unsloth Dynamic GGUF repository IDs from Hugging Face / Unsloth docs.
export const UNSLOTH_LOCAL_MODELS: readonly UnslothLocalModel[] = [
  {
    id: "gemma-3-270m-qat",
    repoId: "unsloth/gemma-3-270m-it-qat-GGUF",
    displayName: "Gemma 3 270M QAT",
    quant: "Q4_K_M",
    sizeGb: 0.28,
    minRamGb: 2,
    recommendedRamGb: 4,
    minVramGb: 0,
    contextWindow: 32768,
    category: "mobile",
    summary: "Ultra-compact quantized model that runs smoothly on budget Android phones and CPUs.",
    summaryFa: "فوق‌سبک و سریع؛ مناسب گوشی‌های اندرویدی و سیستم‌های با رم محدود.",
    mobileFriendly: true,
  },
  {
    id: "qwen3-4b-instruct",
    repoId: "unsloth/Qwen3-4B-Instruct-2507-GGUF",
    displayName: "Qwen3 4B Instruct (Unsloth Dynamic)",
    quant: "UD-Q4_K_XL",
    sizeGb: 2.7,
    minRamGb: 6,
    recommendedRamGb: 8,
    minVramGb: 4,
    contextWindow: 131072,
    category: "persian",
    summary: "Best all-round compact model with strong Persian, coding, and instruction following.",
    summaryFa: "بهترین گزینه‌ی سبک همه‌کاره با پشتیبانی عالی از زبان فارسی و کدنویسی.",
    mobileFriendly: true,
  },
  {
    id: "qwen3-4b-thinking",
    repoId: "unsloth/Qwen3-4B-Thinking-2507-GGUF",
    displayName: "Qwen3 4B Thinking",
    quant: "UD-Q4_K_XL",
    sizeGb: 2.8,
    minRamGb: 6,
    recommendedRamGb: 8,
    minVramGb: 4,
    contextWindow: 131072,
    category: "reasoning",
    summary: "Compact step-by-step reasoning model optimized by Unsloth Dynamic 2.0.",
    summaryFa: "مدل استدلال‌محور کم‌حجم با کوانتیزه‌سازی Dynamic 2.0 از Unsloth.",
    mobileFriendly: true,
  },
  {
    id: "deepseek-r1-qwen3-8b",
    repoId: "unsloth/DeepSeek-R1-0528-Qwen3-8B-GGUF",
    displayName: "DeepSeek R1-0528 Qwen3 8B",
    quant: "UD-Q4_K_XL",
    sizeGb: 5.2,
    minRamGb: 10,
    recommendedRamGb: 16,
    minVramGb: 8,
    contextWindow: 65536,
    category: "reasoning",
    summary: "Powerful distilled reasoning model that runs comfortably on 8 GB GPUs or 16 GB laptops.",
    summaryFa: "مدل بسیار قدرتمند استدلالی و ریاضی؛ مناسب لپ‌تاپ ۱۶ گیگ یا کارت گرافیک ۸ گیگ.",
    mobileFriendly: false,
  },
  {
    id: "qwen3-30b-a3b",
    repoId: "unsloth/Qwen3-30B-A3B-Instruct-2507-GGUF",
    displayName: "Qwen3 30B-A3B MoE",
    quant: "UD-Q4_K_XL",
    sizeGb: 18.6,
    minRamGb: 24,
    recommendedRamGb: 32,
    minVramGb: 24,
    contextWindow: 131072,
    category: "coding",
    summary: "Fast Mixture-of-Experts model delivering frontier coding and multilingual Persian quality.",
    summaryFa: "معماری فوق‌سریع MoE با کیفیت عالی در کدنویسی و فارسی برای سیستم‌های ۳۲ گیگ.",
    mobileFriendly: false,
  },
  {
    id: "qwen3-235b-a22b-thinking",
    repoId: "unsloth/Qwen3-235B-A22B-Thinking-2507-GGUF",
    displayName: "Qwen3 235B-A22B Thinking",
    quant: "UD-IQ1_S",
    sizeGb: 59,
    minRamGb: 96,
    recommendedRamGb: 128,
    minVramGb: 48,
    contextWindow: 131072,
    category: "heavy",
    summary: "Flagship reasoning giant for workstations with 96–128 GB+ unified memory.",
    summaryFa: "غول استدلالی ویژه ورک‌استیشن‌های حرفه‌ای با ۹۶ تا ۱۲۸ گیگابایت حافظه.",
    mobileFriendly: false,
  },
  {
    id: "deepseek-r1-0528-tq1",
    repoId: "unsloth/DeepSeek-R1-0528-GGUF",
    displayName: "DeepSeek R1-0528 (671B 1.66-bit)",
    quant: "TQ1_0",
    sizeGb: 162,
    minRamGb: 192,
    recommendedRamGb: 256,
    minVramGb: 96,
    contextWindow: 65536,
    category: "heavy",
    summary: "Full 671B DeepSeek R1 compressed with Unsloth dynamic 1.66-bit quantization.",
    summaryFa: "نسخه‌ی کامل ۶۷۱ میلیاردی DeepSeek R1 فشرده‌شده با تکنیک 1.66-bit در Unsloth.",
    mobileFriendly: false,
  },
];

export type HardwareFit = "best-fit" | "light" | "stretch" | "too-large";

export interface HardwareProfile {
  readonly ramGb: number;
  readonly vramGb?: number;
  readonly platform?: "desktop" | "mobile";
}

export interface UnslothModelRecommendation {
  readonly model: UnslothLocalModel;
  readonly fit: HardwareFit;
  readonly labelFa: string;
  readonly labelEn: string;
  readonly huggingFaceUrl: string;
}

export function recommendUnslothModels(hw: HardwareProfile): UnslothModelRecommendation[] {
  const effectiveGb = Math.max(hw.ramGb, (hw.vramGb ?? 0) + hw.ramGb * 0.5);
  return UNSLOTH_LOCAL_MODELS.filter((m) => (hw.platform === "mobile" ? m.sizeGb <= 6 : true)).map((model) => {
    let fit: HardwareFit;
    let labelFa: string;
    let labelEn: string;
    if (model.minRamGb <= effectiveGb && model.recommendedRamGb <= effectiveGb && model.sizeGb <= hw.ramGb * 0.55) {
      fit = model.sizeGb < hw.ramGb * 0.18 ? "light" : "best-fit";
      labelFa = fit === "best-fit" ? "پیشنهادی برای سیستم شما" : "اجرای فوق‌سریع و سبک";
      labelEn = fit === "best-fit" ? "Best Fit" : "Fast & Light";
    } else if (model.minRamGb <= effectiveGb) {
      fit = "stretch";
      labelFa = "قابل اجرا (نیازمند حافظه‌ی آزاد)";
      labelEn = "Runs Tight";
    } else {
      fit = "too-large";
      labelFa = `نیازمند حداقل ${model.minRamGb}GB رم`;
      labelEn = `Needs ${model.minRamGb}GB+ RAM`;
    }
    return {
      model,
      fit,
      labelFa,
      labelEn,
      huggingFaceUrl: `https://huggingface.co/${model.repoId}`,
    };
  });
}

export interface UnslothRunCommands {
  readonly ollama: string;
  readonly llamaServer: string;
  readonly unslothPython: string;
  readonly hfDownload: string;
}

export function buildUnslothCommands(model: Pick<UnslothLocalModel, "repoId" | "quant">): UnslothRunCommands {
  return {
    ollama: `ollama run hf.co/${model.repoId}:${model.quant}`,
    llamaServer: `llama-server -hf ${model.repoId}:${model.quant} --host 127.0.0.1 --port 8080 -c 16384`,
    hfDownload: `pip install -U huggingface_hub && hf download ${model.repoId} --include "*${model.quant}*" --local-dir ./models/${model.repoId.split("/")[1] ?? "unsloth"}`,
    unslothPython: [
      "pip install -U unsloth",
      'python -c "from unsloth import FastLanguageModel;',
      `m, t = FastLanguageModel.from_pretrained('${model.repoId.replace(/-GGUF$/i, "")}', load_in_4bit=True);`,
      "print('Loaded Unsloth model ready for inference / LoRA fine-tuning')\"",
    ].join(" "),
  };
}

export interface HuggingFaceModelHit {
  readonly id: string;
  readonly downloads: number;
  readonly likes: number;
  readonly url: string;
}

export async function searchHuggingFaceUnslothModels(query = "", limit = 12): Promise<HuggingFaceModelHit[]> {
  const params = new URLSearchParams({
    author: "unsloth",
    filter: "gguf",
    sort: "downloads",
    direction: "-1",
    limit: String(limit),
  });
  if (query.trim()) params.set("search", query.trim());
  const response = await fetch(`https://huggingface.co/api/models?${params.toString()}`);
  if (!response.ok) throw new Error(`Hugging Face API returned ${response.status}`);
  const payload = await response.json();
  if (!Array.isArray(payload)) return [];
  const results: HuggingFaceModelHit[] = [];
  for (const row of payload) {
    if (typeof row !== "object" || row === null) continue;
    const id =
      "id" in row && typeof row.id === "string"
        ? row.id
        : "modelId" in row && typeof row.modelId === "string"
          ? row.modelId
          : "";
    if (!id) continue;
    results.push({
      id,
      downloads: "downloads" in row && typeof row.downloads === "number" ? row.downloads : 0,
      likes: "likes" in row && typeof row.likes === "number" ? row.likes : 0,
      url: `https://huggingface.co/${id}`,
    });
  }
  return results;
}
