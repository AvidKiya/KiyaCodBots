import { KIYABOT_CHARACTERS } from "@kiyahub/brand/kiyabot-characters";
import {
  buildUnslothCommands,
  type HuggingFaceModelHit,
  KIYAHUB_PROVIDER_PRESETS,
  type KiyaHubProviderPreset,
  recommendUnslothModels,
  searchHuggingFaceUnslothModels,
} from "@kiyahub/contracts/kiyahub-catalog";
import { Button, Input } from "@kiyahub/ui";
import { createMemo, createSignal, For, Show } from "solid-js";

interface KiyaBotLocalHubPanelProps {
  readonly onQuickConnectPreset?: ((preset: KiyaHubProviderPreset) => void) | undefined;
}

function detectDefaultRamGb(): number {
  const nav = globalThis.navigator as { deviceMemory?: number } | undefined;
  if (typeof nav?.deviceMemory === "number" && nav.deviceMemory >= 2) {
    return nav.deviceMemory;
  }
  return 16;
}

export function KiyaBotLocalHubPanel(props: KiyaBotLocalHubPanelProps) {
  const [ramGb, setRamGb] = createSignal(detectDefaultRamGb());
  const [vramGb, setVramGb] = createSignal(0);
  const [copiedId, setCopiedId] = createSignal<string | null>(null);
  const [hfQuery, setHfQuery] = createSignal("");
  const [hfLoading, setHfLoading] = createSignal(false);
  const [hfError, setHfError] = createSignal("");
  const [hfResults, setHfResults] = createSignal<readonly HuggingFaceModelHit[]>([]);

  const recommendations = createMemo(() =>
    recommendUnslothModels({ ramGb: ramGb(), vramGb: vramGb(), platform: "desktop" }),
  );
  const iranianPresets = () => KIYAHUB_PROVIDER_PRESETS.filter((preset) => preset.region === "iran");
  const globalAndLocalPresets = () => KIYAHUB_PROVIDER_PRESETS.filter((preset) => preset.region !== "iran");

  async function copyCommand(id: string, command: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedId(id);
      window.setTimeout(() => {
        if (copiedId() === id) setCopiedId(null);
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  }

  async function searchHub(): Promise<void> {
    setHfLoading(true);
    setHfError("");
    try {
      const hits = await searchHuggingFaceUnslothModels(hfQuery(), 9);
      setHfResults(hits);
    } catch (error) {
      setHfError(error instanceof Error ? error.message : "خطا در اتصال به Hugging Face");
    } finally {
      setHfLoading(false);
    }
  }

  return (
    <section class="kiyabot-hub" aria-label="KiyaBot Hub">
      <div class="kiyabot-hub-card">
        <div class="kiyabot-hub-heading">
          <div>
            <h3 class="kiyabot-hub-title">شخصیت‌های مداری کیابات (KiyaBot Personas)</h3>
            <p class="kiyabot-hub-subtitle">
              ۶ شخصیت جدید سه‌بعدی با هاله‌ی نورانی پویا؛ برای هر ایجنت از شناسه نام (مثلاً kiya، nova، sayeh، artin،
              radar، soroush) استفاده کنید.
            </p>
          </div>
          <span class="kiyabot-hub-badge">KiyaBot by KiyaHub</span>
        </div>
        <div class="kiyabot-hub-chars">
          <For each={KIYABOT_CHARACTERS}>
            {(char) => (
              <div class="kiyabot-hub-char-card">
                <img src={char.avatarDataUri} alt={char.nameFa} class="kiyabot-hub-char-img" />
                <span class="kiyabot-hub-name">
                  {char.nameFa} ({char.name})
                </span>
                <span class="kiyabot-hub-desc">{char.roleFa}</span>
              </div>
            )}
          </For>
        </div>
      </div>

      <div class="kiyabot-hub-card">
        <div class="kiyabot-hub-heading">
          <div>
            <h3 class="kiyabot-hub-title">ارائه‌دهندگان ایرانی هوش مصنوعی (بدون نیاز به VPN · پرداخت ریالی)</h3>
            <p class="kiyabot-hub-subtitle">
              درگاه‌های سازگار با OpenAI ویژه کاربران ایرانی — آدرس API را با یک کلیک کپی کنید یا مستقیم در تنظیمات
              سرویس سفارشی اضافه کنید.
            </p>
          </div>
          <span class="kiyabot-hub-badge">ایران · OpenAI Compatible</span>
        </div>
        <div class="kiyabot-hub-grid">
          <For each={iranianPresets()}>
            {(preset) => (
              <div class="kiyabot-hub-item">
                <div class="kiyabot-hub-item-head">
                  <span class="kiyabot-hub-name">{preset.nameFa}</span>
                  <span class="kiyabot-hub-badge">{preset.badgeFa}</span>
                </div>
                <p class="kiyabot-hub-desc">{preset.descriptionFa}</p>
                <Show when={preset.baseUrl}>
                  <code class="kiyabot-hub-code">{preset.baseUrl}</code>
                </Show>
                <div class="kiyabot-hub-actions">
                  <Show when={preset.baseUrl}>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => void copyCommand(`preset-${preset.id}`, preset.baseUrl)}
                    >
                      {copiedId() === `preset-${preset.id}` ? "کپی شد ✓" : "کپی Base URL"}
                    </Button>
                  </Show>
                  <Show when={props.onQuickConnectPreset}>
                    <Button variant="ghost" size="sm" onClick={() => props.onQuickConnectPreset?.(preset)}>
                      افزودن سرویس
                    </Button>
                  </Show>
                </div>
              </div>
            )}
          </For>
        </div>
        <div class="kiyabot-hub-heading">
          <p class="kiyabot-hub-subtitle">درگاه‌های بین‌المللی و سرورهای محلی Unsloth / Ollama</p>
        </div>
        <div class="kiyabot-hub-grid">
          <For each={globalAndLocalPresets()}>
            {(preset) => (
              <div class="kiyabot-hub-item">
                <div class="kiyabot-hub-item-head">
                  <span class="kiyabot-hub-name">{preset.nameFa}</span>
                  <span class="kiyabot-hub-badge kiyabot-hub-badge-muted">{preset.badgeFa}</span>
                </div>
                <p class="kiyabot-hub-desc">{preset.descriptionFa}</p>
                <code class="kiyabot-hub-code">{preset.baseUrl}</code>
                <div class="kiyabot-hub-actions">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => void copyCommand(`preset-${preset.id}`, preset.baseUrl)}
                  >
                    {copiedId() === `preset-${preset.id}` ? "کپی شد ✓" : "کپی آدرس"}
                  </Button>
                </div>
              </div>
            )}
          </For>
        </div>
      </div>

      <div class="kiyabot-hub-card">
        <div class="kiyabot-hub-heading">
          <div>
            <h3 class="kiyabot-hub-title">مدل‌های محلی Hugging Face + Unsloth (پیشنهاد هوشمند بر اساس سخت‌افزار)</h3>
            <p class="kiyabot-hub-subtitle">
              مقدار رم و حافظه گرافیک (VRAM) سیستم خود را تنظیم کنید تا بهترین مدل‌های Dynamic 2.0 GGUF از Unsloth
              پیشنهاد شوند و دستور اجرای مستقیم دریافت کنید.
            </p>
          </div>
          <span class="kiyabot-hub-badge">Unsloth Dynamic GGUF</span>
        </div>

        <div class="kiyabot-hub-controls">
          <label class="kiyabot-hub-subtitle" for="kiyabot-ram-input">
            رم سیستم (GB):
          </label>
          <Input
            id="kiyabot-ram-input"
            type="number"
            min="4"
            max="512"
            value={String(ramGb())}
            onInput={(event) => {
              const parsed = Number(event.currentTarget.value);
              if (Number.isFinite(parsed) && parsed >= 2) setRamGb(parsed);
            }}
          />
          <label class="kiyabot-hub-subtitle" for="kiyabot-vram-input">
            حافظه GPU / VRAM (GB):
          </label>
          <Input
            id="kiyabot-vram-input"
            type="number"
            min="0"
            max="256"
            value={String(vramGb())}
            onInput={(event) => {
              const parsed = Number(event.currentTarget.value);
              if (Number.isFinite(parsed) && parsed >= 0) setVramGb(parsed);
            }}
          />
        </div>

        <div class="kiyabot-hub-grid">
          <For each={recommendations()}>
            {(item) => {
              const commands = buildUnslothCommands(item.model);
              const badgeClass = () =>
                item.fit === "best-fit" || item.fit === "light"
                  ? "kiyabot-hub-badge"
                  : item.fit === "stretch"
                    ? "kiyabot-hub-badge kiyabot-hub-badge-warn"
                    : "kiyabot-hub-badge kiyabot-hub-badge-muted";
              return (
                <div class="kiyabot-hub-item">
                  <div class="kiyabot-hub-item-head">
                    <span class="kiyabot-hub-name">{item.model.displayName}</span>
                    <span class={badgeClass()}>{item.labelFa}</span>
                  </div>
                  <p class="kiyabot-hub-desc">
                    {item.model.summaryFa} · حجم: {item.model.sizeGb} GB ({item.model.quant})
                  </p>
                  <code class="kiyabot-hub-code">{commands.ollama}</code>
                  <div class="kiyabot-hub-actions">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => void copyCommand(`ollama-${item.model.id}`, commands.ollama)}
                    >
                      {copiedId() === `ollama-${item.model.id}` ? "کپی شد ✓" : "کپی دستور Ollama"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => void copyCommand(`llama-${item.model.id}`, commands.llamaServer)}
                    >
                      {copiedId() === `llama-${item.model.id}` ? "کپی شد ✓" : "llama.cpp"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => void copyCommand(`py-${item.model.id}`, commands.unslothPython)}
                    >
                      {copiedId() === `py-${item.model.id}` ? "کپی شد ✓" : "Python Unsloth"}
                    </Button>
                  </div>
                </div>
              );
            }}
          </For>
        </div>

        <div class="kiyabot-hub-controls">
          <Input
            type="search"
            placeholder="جستجوی زنده مدل‌های Unsloth روی Hugging Face (مثلاً Qwen، Gemma، DeepSeek)..."
            value={hfQuery()}
            onInput={(event) => setHfQuery(event.currentTarget.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") void searchHub();
            }}
          />
          <Button variant="secondary" size="sm" onClick={() => void searchHub()} disabled={hfLoading()}>
            {hfLoading() ? "در حال جستجو..." : "جستجو در Hugging Face"}
          </Button>
        </div>

        <Show when={hfError()}>
          <p class="kiyabot-hub-desc" role="alert">
            {hfError()}
          </p>
        </Show>

        <Show when={hfResults().length > 0}>
          <div class="kiyabot-hub-grid">
            <For each={hfResults()}>
              {(hit) => {
                const runCmd = `ollama run hf.co/${hit.id}`;
                return (
                  <div class="kiyabot-hub-item">
                    <span class="kiyabot-hub-name">{hit.id}</span>
                    <p class="kiyabot-hub-desc">
                      دانلود: {hit.downloads.toLocaleString()} · لایک: {hit.likes.toLocaleString()}
                    </p>
                    <code class="kiyabot-hub-code">{runCmd}</code>
                    <div class="kiyabot-hub-actions">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => void copyCommand(`hf-${hit.id}`, runCmd)}
                      >
                        {copiedId() === `hf-${hit.id}` ? "کپی شد ✓" : "کپی دستور اجرا"}
                      </Button>
                    </div>
                  </div>
                );
              }}
            </For>
          </div>
        </Show>
      </div>
    </section>
  );
}
