import * as FileSystem from "expo-file-system/legacy";
import type { DownloadedGgufModel } from "./types";

export const MODELS_DIR = `${FileSystem.documentDirectory ?? ""}kiyabot-models/`;

export interface MobileGgufPreset {
  readonly id: string;
  readonly name: string;
  readonly repoId: string;
  readonly quant: string;
  readonly filename: string;
  readonly downloadUrl: string;
  readonly approxSizeLabel: string;
  readonly minRamLabel: string;
  readonly descriptionFa: string;
}

export const MOBILE_GGUF_PRESETS: readonly MobileGgufPreset[] = [
  {
    id: "gemma-3-270m-qat",
    name: "Gemma 3 270M QAT",
    repoId: "unsloth/gemma-3-270m-it-qat-GGUF",
    quant: "Q4_K_M",
    filename: "gemma-3-270m-it-qat-Q4_K_M.gguf",
    downloadUrl: "https://huggingface.co/unsloth/gemma-3-270m-it-qat-GGUF/resolve/main/gemma-3-270m-it-qat-Q4_K_M.gguf",
    approxSizeLabel: "~280 MB",
    minRamLabel: "4 GB RAM",
    descriptionFa: "سریع‌ترین مدل آفلاین برای گوشی‌های اندرویدی با حافظه محدود.",
  },
  {
    id: "qwen3-4b-instruct",
    name: "Qwen3 4B Instruct (Dynamic 2.0)",
    repoId: "unsloth/Qwen3-4B-Instruct-2507-GGUF",
    quant: "UD-Q4_K_XL",
    filename: "Qwen3-4B-Instruct-2507-UD-Q4_K_XL.gguf",
    downloadUrl:
      "https://huggingface.co/unsloth/Qwen3-4B-Instruct-2507-GGUF/resolve/main/Qwen3-4B-Instruct-2507-UD-Q4_K_XL.gguf",
    approxSizeLabel: "~2.7 GB",
    minRamLabel: "8 GB RAM",
    descriptionFa: "کیفیت بسیار بالا در زبان فارسی، خلاصه‌سازی و کدنویسی آفلاین روی موبایل.",
  },
  {
    id: "qwen3-4b-thinking",
    name: "Qwen3 4B Thinking",
    repoId: "unsloth/Qwen3-4B-Thinking-2507-GGUF",
    quant: "UD-Q4_K_XL",
    filename: "Qwen3-4B-Thinking-2507-UD-Q4_K_XL.gguf",
    downloadUrl:
      "https://huggingface.co/unsloth/Qwen3-4B-Thinking-2507-GGUF/resolve/main/Qwen3-4B-Thinking-2507-UD-Q4_K_XL.gguf",
    approxSizeLabel: "~2.8 GB",
    minRamLabel: "8 GB RAM",
    descriptionFa: "مدل استدلال‌محور کم‌حجم بهینه‌شده توسط Unsloth.",
  },
];

async function ensureModelsDir(): Promise<void> {
  if (!FileSystem.documentDirectory) return;
  const info = await FileSystem.getInfoAsync(MODELS_DIR);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(MODELS_DIR, { intermediates: true });
  }
}

export async function listDownloadedGgufModels(): Promise<DownloadedGgufModel[]> {
  try {
    await ensureModelsDir();
    const files = await FileSystem.readDirectoryAsync(MODELS_DIR);
    const results: DownloadedGgufModel[] = [];
    for (const filename of files) {
      if (!filename.endsWith(".gguf")) continue;
      const localUri = `${MODELS_DIR}${filename}`;
      const info = await FileSystem.getInfoAsync(localUri);
      const preset = MOBILE_GGUF_PRESETS.find((m) => m.filename === filename);
      results.push({
        modelId: preset?.id ?? filename,
        filename,
        localUri,
        bytes: info.exists && "size" in info && typeof info.size === "number" ? info.size : 0,
      });
    }
    return results;
  } catch {
    return [];
  }
}

export async function downloadGgufModel(
  preset: MobileGgufPreset,
  onProgress: (percent: number) => void,
): Promise<string> {
  await ensureModelsDir();
  const target = `${MODELS_DIR}${preset.filename}`;
  const resumable = FileSystem.createDownloadResumable(preset.downloadUrl, target, {}, (progress) => {
    if (progress.totalBytesExpectedToWrite > 0) {
      onProgress(Math.round((progress.totalBytesWritten / progress.totalBytesExpectedToWrite) * 100));
    }
  });
  const result = await resumable.downloadAsync();
  if (!result?.uri) {
    throw new Error("دانلود مدل متوقف شد. اتصال اینترنت و آدرس Hugging Face را بررسی کنید.");
  }
  return result.uri;
}

export async function deleteGgufModel(localUri: string): Promise<void> {
  await FileSystem.deleteAsync(localUri, { idempotent: true });
}
