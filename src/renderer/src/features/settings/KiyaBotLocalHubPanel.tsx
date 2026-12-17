import type { AvatarMood } from "@kiyahub/brand/bloub-avatar-motion";
import {
  DEFAULT_KIYABOT_CHARACTER,
  isValidHexColor,
  KIYABOT_CHARACTERS,
  KIYABOT_COLOR_PRESETS,
  KIYABOT_ORBIT_STYLES,
  KIYABOT_SHAPES,
  type KiyaBotCharacterId,
  type KiyaBotCharacterOverride,
  type KiyaBotCharacterOverridesMap,
  readCharacterOverridesFromStorage,
  resolveKiyaBotCharacter,
  saveCharacterOverridesToStorage,
} from "@kiyahub/brand/kiyabot-characters";
import {
  buildUnslothCommands,
  type HuggingFaceModelHit,
  KIYAHUB_PROVIDER_PRESETS,
  type KiyaHubProviderPreset,
  recommendUnslothModels,
  searchHuggingFaceUnslothModels,
} from "@kiyahub/contracts/kiyahub-catalog";
import { Button, Input } from "@kiyahub/ui";
import { AgentAvatar } from "@kiyahub/ui/features/agents/AgentAvatar";
import { createMemo, createSignal, For, Show } from "solid-js";

const PREVIEW_MOODS: ReadonlyArray<{ id: AvatarMood; label: string }> = [
  { id: "idle", label: "عادی" },
  { id: "working", label: "در حال فکر" },
  { id: "responded", label: "خوشحال" },
  { id: "waiting", label: "منتظر" },
  { id: "connecting", label: "اتصال" },
  { id: "asleep", label: "خواب‌آلود" },
];

interface KiyaBotLocalHubPanelProps {
  readonly onQuickConnectPreset?: ((preset: KiyaHubProviderPreset) => void) | undefined;
}

interface PairingResult {
  readonly roomId: string;
  readonly token: string;
  readonly desktopToken?: string | undefined;
  readonly mobileToken?: string | undefined;
  readonly expiresAt?: number | undefined;
  readonly pairUri: string;
}

function detectDefaultRamGb(): number {
  const nav = globalThis.navigator;
  if (nav && "deviceMemory" in nav && typeof nav.deviceMemory === "number" && nav.deviceMemory >= 2) {
    return nav.deviceMemory;
  }
  return 16;
}

function randomHex(): string {
  const value = Math.floor(Math.random() * 0xffffff);
  return `#${value.toString(16).padStart(6, "0")}`;
}

export function KiyaBotLocalHubPanel(props: KiyaBotLocalHubPanelProps) {
  const [ramGb, setRamGb] = createSignal(detectDefaultRamGb());
  const [vramGb, setVramGb] = createSignal(0);
  const [previewMood, setPreviewMood] = createSignal<AvatarMood>("idle");
  const [selectedCharId, setSelectedCharId] = createSignal<KiyaBotCharacterId>("kiya");
  const [overrides, setOverrides] = createSignal<KiyaBotCharacterOverridesMap>(readCharacterOverridesFromStorage());
  const [relayUrl, setRelayUrl] = createSignal("https://kiyabot-relay.YOUR-SUBDOMAIN.workers.dev");
  const [relayKey, setRelayKey] = createSignal("");
  const [relayStatus, setRelayStatus] = createSignal("");
  const [pairing, setPairing] = createSignal<PairingResult | null>(null);
  const [relayBusy, setRelayBusy] = createSignal(false);
  const [copiedId, setCopiedId] = createSignal<string | null>(null);
  const [hfQuery, setHfQuery] = createSignal("");
  const [hfLoading, setHfLoading] = createSignal(false);
  const [hfError, setHfError] = createSignal("");
  const [hfResults, setHfResults] = createSignal<readonly HuggingFaceModelHit[]>([]);

  const selectedBase = createMemo(
    () => KIYABOT_CHARACTERS.find((c) => c.id === selectedCharId()) ?? DEFAULT_KIYABOT_CHARACTER,
  );
  const selectedResolved = createMemo(() => resolveKiyaBotCharacter(selectedBase(), overrides()[selectedCharId()]));

  const recommendations = createMemo(() =>
    recommendUnslothModels({ ramGb: ramGb(), vramGb: vramGb(), platform: "desktop" }),
  );
  const iranianPresets = () => KIYAHUB_PROVIDER_PRESETS.filter((preset) => preset.region === "iran");
  const globalAndLocalPresets = () => KIYAHUB_PROVIDER_PRESETS.filter((preset) => preset.region !== "iran");

  function updateOverride(charId: KiyaBotCharacterId, patch: KiyaBotCharacterOverride): void {
    const next: KiyaBotCharacterOverridesMap = {
      ...overrides(),
      [charId]: {
        ...overrides()[charId],
        ...patch,
      },
    };
    setOverrides(next);
    saveCharacterOverridesToStorage(next);
  }

  function resetCharacterStyle(charId: KiyaBotCharacterId): void {
    const next: KiyaBotCharacterOverridesMap = { ...overrides() };
    delete next[charId];
    setOverrides(next);
    saveCharacterOverridesToStorage(next);
  }

  function randomizeCharacterStyle(charId: KiyaBotCharacterId): void {
    const shape = KIYABOT_SHAPES[Math.floor(Math.random() * KIYABOT_SHAPES.length)]?.id ?? "squircle";
    const orbit = KIYABOT_ORBIT_STYLES[Math.floor(Math.random() * KIYABOT_ORBIT_STYLES.length)]?.id ?? "dual";
    updateOverride(charId, {
      plushColor: randomHex(),
      orbitSecondary: randomHex(),
      plushShape: shape,
      orbitStyle: orbit,
    });
  }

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

  async function checkRelayHealth(): Promise<void> {
    const base = relayUrl().trim().replace(/\/+$/, "");
    if (!base.startsWith("http")) {
      setRelayStatus("آدرس سرور باید با https:// شروع شود.");
      return;
    }
    setRelayBusy(true);
    setRelayStatus("");
    try {
      const res = await fetch(`${base}/health`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const ok = typeof data === "object" && data !== null && "ok" in data && data.ok === true;
      const version =
        typeof data === "object" && data !== null && "version" in data && typeof data.version === "string"
          ? data.version
          : "1.0.0";
      const mode =
        typeof data === "object" && data !== null && "mode" in data && typeof data.mode === "string"
          ? data.mode
          : "open";
      setRelayStatus(ok ? `سرور آنلاین است ✓ (نسخه ${version} · حالت: ${mode})` : "پاسخ نامعتبر از سرور");
    } catch (error) {
      setRelayStatus(error instanceof Error ? `خطای اتصال: ${error.message}` : "خطای اتصال به سرور رله");
    } finally {
      setRelayBusy(false);
    }
  }

  async function createPairingRoom(): Promise<void> {
    const base = relayUrl().trim().replace(/\/+$/, "");
    setRelayBusy(true);
    setRelayStatus("");
    setPairing(null);
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (relayKey().trim()) headers["x-relay-key"] = relayKey().trim();
      const res = await fetch(`${base}/api/pair`, { method: "POST", headers });
      const raw = await res.json();
      const record = typeof raw === "object" && raw !== null ? raw : {};
      const roomId = "roomId" in record && typeof record.roomId === "string" ? record.roomId : undefined;
      const mobileToken =
        "mobileToken" in record && typeof record.mobileToken === "string" ? record.mobileToken : undefined;
      const token = "token" in record && typeof record.token === "string" ? record.token : undefined;
      const desktopToken =
        "desktopToken" in record && typeof record.desktopToken === "string" ? record.desktopToken : undefined;
      const expiresAt = "expiresAt" in record && typeof record.expiresAt === "number" ? record.expiresAt : undefined;
      const pairUri = "pairUri" in record && typeof record.pairUri === "string" ? record.pairUri : undefined;
      const errMsg = "error" in record && typeof record.error === "string" ? record.error : undefined;
      const mobileTok = mobileToken ?? token;
      if (!res.ok || !roomId || !mobileTok || !pairUri) {
        throw new Error(errMsg ?? `HTTP ${res.status}`);
      }
      setPairing({
        roomId,
        token: mobileTok,
        desktopToken,
        mobileToken: mobileTok,
        expiresAt,
        pairUri,
      });
      setRelayStatus("اتاق امن با توکن‌های مجزای دسکتاپ و موبایل ساخته شد ✓");
    } catch (error) {
      setRelayStatus(error instanceof Error ? `خطای ساخت اتاق: ${error.message}` : "ساخت اتاق ناموفق بود");
    } finally {
      setRelayBusy(false);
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
            <h3 class="kiyabot-hub-title">شخصیت‌های زنده‌ی سه‌بعدی و شخصی‌سازی رنگ (Live 3D Customizer)</h3>
            <p class="kiyabot-hub-subtitle">
              روی هر شخصیت کلیک کنید تا رنگ بدنه، رنگ هاله‌ی مداری، فرم سه‌بعدی و نوع مدار آن را دلخواه عوض کنید — تغییرات
              همان لحظه در کل برنامه ذخیره و اعمال می‌شود.
            </p>
          </div>
          <span class="kiyabot-hub-badge">Live 3D · Custom Colors</span>
        </div>
        <div class="kiyabot-hub-controls">
          <For each={PREVIEW_MOODS}>
            {(m) => (
              <Button
                variant={previewMood() === m.id ? "default" : "secondary"}
                size="sm"
                onClick={() => setPreviewMood(m.id)}
              >
                {m.label}
              </Button>
            )}
          </For>
        </div>
        <div class="kiyabot-hub-chars">
          <For each={KIYABOT_CHARACTERS}>
            {(char) => {
              const resolved = createMemo(() => resolveKiyaBotCharacter(char, overrides()[char.id]));
              return (
                <Button
                  type="button"
                  variant="ghost"
                  class={`kiyabot-hub-char-card ${selectedCharId() === char.id ? "kiyabot-hub-char-active" : ""}`}
                  onClick={() => setSelectedCharId(char.id)}
                >
                  <div class="kiyabot-hub-char-stage">
                    <AgentAvatar
                      seed={char.id}
                      mood={previewMood()}
                      motion="always"
                      followPointer
                      workingFaces
                      class="kiyabot-hub-char-live"
                    />
                  </div>
                  <span class="kiyabot-hub-name">
                    {char.nameFa} ({resolved().name})
                  </span>
                  <span class="kiyabot-hub-desc">{char.roleFa}</span>
                </Button>
              );
            }}
          </For>
        </div>

        <div class="kiyabot-customizer-box">
          <div class="kiyabot-hub-heading">
            <span class="kiyabot-hub-name">
              تنظیم رنگ و فرم «{selectedBase().nameFa} ({selectedResolved().name})»
            </span>
            <div class="kiyabot-hub-actions">
              <Button variant="secondary" size="sm" onClick={() => randomizeCharacterStyle(selectedCharId())}>
                رنگ تصادفی
              </Button>
              <Button variant="ghost" size="sm" onClick={() => resetCharacterStyle(selectedCharId())}>
                بازگشت به پیش‌فرض
              </Button>
            </div>
          </div>

          <div class="kiyabot-hub-controls">
            <label class="kiyabot-color-field">
              <span>رنگ بدنه:</span>
              <Input
                type="color"
                class="kiyabot-color-input"
                value={selectedResolved().plushColor}
                onInput={(e) => updateOverride(selectedCharId(), { plushColor: e.currentTarget.value })}
              />
              <Input
                value={selectedResolved().plushColor}
                onInput={(e) => {
                  if (isValidHexColor(e.currentTarget.value)) {
                    updateOverride(selectedCharId(), { plushColor: e.currentTarget.value });
                  }
                }}
              />
            </label>

            <label class="kiyabot-color-field">
              <span>رنگ حلقه مداری:</span>
              <Input
                type="color"
                class="kiyabot-color-input"
                value={selectedResolved().orbitSecondary}
                onInput={(e) => updateOverride(selectedCharId(), { orbitSecondary: e.currentTarget.value })}
              />
              <Input
                value={selectedResolved().orbitSecondary}
                onInput={(e) => {
                  if (isValidHexColor(e.currentTarget.value)) {
                    updateOverride(selectedCharId(), { orbitSecondary: e.currentTarget.value });
                  }
                }}
              />
            </label>
          </div>

          <fieldset
            class="kiyabot-swatch-strip"
            aria-label="پالت‌های آماده"
            style={{ border: "0", margin: "0", padding: "0" }}
          >
            <For each={KIYABOT_COLOR_PRESETS}>
              {(preset) => (
                <Button
                  type="button"
                  variant="ghost"
                  title={`${preset.nameFa} (${preset.name})`}
                  aria-label={preset.nameFa}
                  class="kiyabot-swatch-btn"
                  style={{
                    background: `linear-gradient(135deg, ${preset.primary}, ${preset.secondary})`,
                  }}
                  onClick={() =>
                    updateOverride(selectedCharId(), {
                      plushColor: preset.primary,
                      orbitSecondary: preset.secondary,
                    })
                  }
                />
              )}
            </For>
          </fieldset>

          <div class="kiyabot-hub-controls">
            <span class="kiyabot-hub-subtitle">فرم بدنه:</span>
            <For each={KIYABOT_SHAPES}>
              {(shape) => (
                <Button
                  variant={selectedResolved().plushShape === shape.id ? "default" : "secondary"}
                  size="sm"
                  onClick={() => updateOverride(selectedCharId(), { plushShape: shape.id })}
                >
                  {shape.labelFa}
                </Button>
              )}
            </For>
          </div>

          <div class="kiyabot-hub-controls">
            <span class="kiyabot-hub-subtitle">نوع حلقه:</span>
            <For each={KIYABOT_ORBIT_STYLES}>
              {(orbit) => (
                <Button
                  variant={selectedResolved().orbitStyle === orbit.id ? "default" : "secondary"}
                  size="sm"
                  onClick={() => updateOverride(selectedCharId(), { orbitStyle: orbit.id })}
                >
                  {orbit.labelFa}
                </Button>
              )}
            </For>
          </div>
        </div>
      </div>

      <div class="kiyabot-hub-card">
        <div class="kiyabot-hub-heading">
          <div>
            <h3 class="kiyabot-hub-title">سرور ریموت کلادفلر (اتصال امن گوشی ↔ دسکتاپ)</h3>
            <p class="kiyabot-hub-subtitle">
              با Cloudflare Workers + Durable Objects سرور رله‌ی اختصاصی خودتان را در ۲ دقیقه راه‌اندازی کنید و بدون
              ذخیره‌سازی پیام در دیتابیس، موبایل و کامپیوتر را به هم متصل کنید.
            </p>
          </div>
          <span class="kiyabot-hub-badge">Cloudflare Relay · v1.0</span>
        </div>
        <code class="kiyabot-hub-code">npx wrangler deploy --config apps/relay-server/wrangler.jsonc</code>
        <div class="kiyabot-hub-controls">
          <Input
            type="url"
            placeholder="https://kiyabot-relay.your-subdomain.workers.dev"
            value={relayUrl()}
            onInput={(e) => setRelayUrl(e.currentTarget.value)}
          />
          <Input
            type="password"
            placeholder="RELAY_ADMIN_KEY (اختیاری)"
            value={relayKey()}
            onInput={(e) => setRelayKey(e.currentTarget.value)}
          />
        </div>
        <div class="kiyabot-hub-actions">
          <Button variant="secondary" size="sm" onClick={() => void checkRelayHealth()} disabled={relayBusy()}>
            تست اتصال (/health)
          </Button>
          <Button variant="default" size="sm" onClick={() => void createPairingRoom()} disabled={relayBusy()}>
            ساخت کد جفت‌سازی موبایل
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              void copyCommand("relay-cmd", "npx wrangler deploy --config apps/relay-server/wrangler.jsonc")
            }
          >
            {copiedId() === "relay-cmd" ? "کپی شد ✓" : "کپی دستور Deploy"}
          </Button>
        </div>
        <Show when={relayStatus()}>
          <p class="kiyabot-hub-desc">{relayStatus()}</p>
        </Show>
        <Show when={pairing()}>
          {(info) => (
            <div class="kiyabot-hub-item">
              <div class="kiyabot-hub-item-head">
                <span class="kiyabot-hub-name">اتاق آماده اتصال</span>
                <span class="kiyabot-hub-badge">{info().roomId}</span>
              </div>
              <code class="kiyabot-hub-code">{info().pairUri}</code>
              <div class="kiyabot-hub-actions">
                <Button variant="secondary" size="sm" onClick={() => void copyCommand("pair-uri", info().pairUri)}>
                  {copiedId() === "pair-uri" ? "کپی شد ✓" : "کپی لینک جفت‌سازی"}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => void copyCommand("pair-token", info().token)}>
                  {copiedId() === "pair-token" ? "کپی شد ✓" : "کپی توکن"}
                </Button>
              </div>
            </div>
          )}
        </Show>
      </div>

      <div class="kiyabot-hub-card">
        <div class="kiyabot-hub-heading">
          <div>
            <h3 class="kiyabot-hub-title">ارائه‌دهندگان ایرانی هوش مصنوعی (بدون نیاز به VPN · پرداخت ریالی)</h3>
            <p class="kiyabot-hub-subtitle">
              درگاه‌های سازگار با OpenAI ویژه کاربران ایرانی — آدرس API را با یک کلیک کپی کنید یا مستقیم در تنظیمات سرویس
              سفارشی اضافه کنید.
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
                      <Button variant="secondary" size="sm" onClick={() => void copyCommand(`hf-${hit.id}`, runCmd)}>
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
