import {
  DEFAULT_KIYABOT_CHARACTER,
  isValidHexColor,
  KIYABOT_CHARACTERS,
  KIYABOT_COLOR_PRESETS,
  KIYABOT_ORBIT_STYLES,
  KIYABOT_SHAPES,
  type KiyaBotCharacterId,
  type KiyaBotCharacterOverride,
  resolveKiyaBotCharacter,
} from "@kiyahub/brand/kiyabot-characters";
import { KIYAHUB_PROVIDER_PRESETS, type KiyaHubProviderPreset } from "@kiyahub/contracts/kiyahub-catalog";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { KiyaOrb3D } from "./KiyaOrb3D";
import {
  deleteGgufModel,
  downloadGgufModel,
  listDownloadedGgufModels,
  MOBILE_GGUF_PRESETS,
  type MobileGgufPreset,
} from "./local-gguf-manager";
import { sendOpenAiChatCompletion } from "./openai-client";
import {
  DEFAULT_STANDALONE_CONFIG,
  loadChatHistory,
  loadProviderApiKey,
  loadRelayToken,
  loadStandaloneConfig,
  saveChatHistory,
  saveProviderApiKey,
  saveRelayToken,
  saveStandaloneConfig,
} from "./storage";
import type { DownloadedGgufModel, StandaloneConfig, StandaloneMessage, StandaloneTab } from "./types";

const COLORS = {
  bg: "#020608",
  surface: "#06131a",
  card: "#081822",
  rim: "rgba(94, 234, 212, 0.22)",
  rimStrong: "rgba(0, 212, 255, 0.56)",
  mint: "#14f1c6",
  cyan: "#00d4ff",
  violet: "#8b5cf6",
  text: "#f0fbf8",
  muted: "#93b5c0",
  dim: "#5e7e8a",
  danger: "#f87171",
};

const QUICK_PROMPTS = [
  "یک برنامه‌ی روزانه کوتاه و کاربردی برام بنویس",
  "این کد TypeScript رو بهینه‌تر و تمیزتر کن",
  "خلاصه‌ای از مزایای مدل‌های محلی Unsloth بده",
];

function formatBytes(bytes: number): string {
  if (bytes <= 0) return "0 MB";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
  return `${mb.toFixed(0)} MB`;
}

export function StandaloneScreen() {
  const [tab, setTab] = useState<StandaloneTab>("chat");
  const [config, setConfig] = useState<StandaloneConfig>(DEFAULT_STANDALONE_CONFIG);
  const [apiKey, setApiKey] = useState("");
  const [messages, setMessages] = useState<StandaloneMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState<DownloadedGgufModel[]>([]);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadPct, setDownloadPct] = useState(0);
  const [relayToken, setRelayToken] = useState("");
  const [relayStatus, setRelayStatus] = useState<string | null>(null);
  const [primaryHexDraft, setPrimaryHexDraft] = useState("#14f1c6");
  const [secondaryHexDraft, setSecondaryHexDraft] = useState("#00d4ff");
  const scrollRef = useRef<ScrollViewInstance>(null);

  const activeCharacter = useMemo(() => {
    const base = KIYABOT_CHARACTERS.find((c) => c.id === config.activeCharacterId) ?? DEFAULT_KIYABOT_CHARACTER;
    return resolveKiyaBotCharacter(base, config.characterOverrides[base.id]);
  }, [config.activeCharacterId, config.characterOverrides]);
  const activeProvider = useMemo(
    () =>
      KIYAHUB_PROVIDER_PRESETS.find((p) => p.id === config.activeProviderId) ??
      ({
        id: "avalai",
        name: "AvalAI",
        nameFa: "اول‌ای‌آی (AvalAI)",
        region: "iran",
        badge: "Iran · Rial",
        badgeFa: "ایران · پرداخت ریالی",
        baseUrl: "https://api.avalai.ir/v1",
        docsUrl: "https://docs.avalai.ir/en/api-reference/introduction",
        apiKeyLabel: "AVALAI_API_KEY",
        description: "Unified OpenAI-compatible gateway.",
        descriptionFa: "درگاه یکپارچه سازگار با OpenAI.",
        defaultModels: [{ id: "gpt-4o-mini", name: "GPT-4o mini" }],
      } satisfies (typeof KIYAHUB_PROVIDER_PRESETS)[number]),
    [config.activeProviderId],
  );

  useEffect(() => {
    void (async () => {
      const [loadedCfg, loadedHistory, files, savedRelayToken] = await Promise.all([
        loadStandaloneConfig(),
        loadChatHistory(),
        listDownloadedGgufModels(),
        loadRelayToken(),
      ]);
      setConfig(loadedCfg);
      setMessages(loadedHistory);
      setDownloaded(files);
      setRelayToken(savedRelayToken);
      const savedKey = await loadProviderApiKey(loadedCfg.activeProviderId);
      setApiKey(savedKey);
      const base = KIYABOT_CHARACTERS.find((c) => c.id === loadedCfg.activeCharacterId) ?? DEFAULT_KIYABOT_CHARACTER;
      const resolved = resolveKiyaBotCharacter(base, loadedCfg.characterOverrides[base.id]);
      setPrimaryHexDraft(resolved.plushColor);
      setSecondaryHexDraft(resolved.orbitSecondary);
    })();
  }, []);

  function notify(msg: string) {
    setStatusNotice(msg);
    setTimeout(() => {
      setStatusNotice((prev) => (prev === msg ? null : prev));
    }, 2400);
  }

  async function updateConfig(next: StandaloneConfig) {
    setConfig(next);
    await saveStandaloneConfig(next);
  }

  async function selectCharacter(id: KiyaBotCharacterId) {
    await Haptics.selectionAsync().catch(() => {});
    await updateConfig({ ...config, activeCharacterId: id });
    const base = KIYABOT_CHARACTERS.find((c) => c.id === id);
    if (base) {
      const resolved = resolveKiyaBotCharacter(base, config.characterOverrides[id]);
      setPrimaryHexDraft(resolved.plushColor);
      setSecondaryHexDraft(resolved.orbitSecondary);
      notify(`شخصیت فعال: ${base.nameFa} (${base.roleFa})`);
    }
  }

  async function applyCharacterOverride(patch: KiyaBotCharacterOverride) {
    const id = config.activeCharacterId;
    const nextOverrides = {
      ...config.characterOverrides,
      [id]: {
        ...config.characterOverrides[id],
        ...patch,
      },
    };
    await updateConfig({ ...config, characterOverrides: nextOverrides });
    if (patch.plushColor) setPrimaryHexDraft(patch.plushColor);
    if (patch.orbitSecondary) setSecondaryHexDraft(patch.orbitSecondary);
  }

  async function resetActiveCharacterStyle() {
    const id = config.activeCharacterId;
    const nextOverrides = { ...config.characterOverrides };
    delete nextOverrides[id];
    await updateConfig({ ...config, characterOverrides: nextOverrides });
    const base = KIYABOT_CHARACTERS.find((c) => c.id === id) ?? DEFAULT_KIYABOT_CHARACTER;
    setPrimaryHexDraft(base.plushColor);
    setSecondaryHexDraft(base.orbitSecondary);
    notify("رنگ شخصیت به حالت پیش‌فرض برگشت");
  }

  async function handleTestRelay() {
    const base = config.relayServerUrl.trim().replace(/\/+$/, "");
    if (!base.startsWith("http")) {
      setRelayStatus("آدرس سرور باید با https:// شروع شود.");
      return;
    }
    setRelayStatus("در حال بررسی...");
    try {
      const res = await fetch(`${base}/health`);
      const data = (await res.json()) as { ok?: boolean; version?: string };
      setRelayStatus(data.ok ? `سرور کلادفلر آنلاین است ✓ (v${data.version ?? "1.0.0"})` : "پاسخ نامعتبر از سرور");
    } catch {
      setRelayStatus("خطا در اتصال به سرور رله.");
    }
  }

  async function handleSaveRelay() {
    await saveRelayToken(relayToken);
    await saveStandaloneConfig(config);
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    notify("تنظیمات سرور کلادفلر ذخیره شد ✓");
  }

  async function selectProvider(preset: KiyaHubProviderPreset) {
    await Haptics.selectionAsync().catch(() => {});
    const savedKey = await loadProviderApiKey(preset.id);
    setApiKey(savedKey);
    const nextCfg: StandaloneConfig = {
      ...config,
      activeProviderId: preset.id,
      customBaseUrl: preset.baseUrl || config.customBaseUrl,
      modelId: preset.defaultModels[0]?.id ?? config.modelId,
    };
    await updateConfig(nextCfg);
    notify(`سرویس فعال: ${preset.nameFa}`);
  }

  async function handleSaveKey() {
    await saveProviderApiKey(config.activeProviderId, apiKey);
    await saveStandaloneConfig(config);
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    notify("کلید API با رمزنگاری SecureStore ذخیره شد ✓");
  }

  async function handleSend(rawText?: string) {
    const text = (rawText ?? draft).trim();
    if (!text || sending) return;
    setDraft("");
    const userMsg: StandaloneMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
      createdAt: Date.now(),
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setSending(true);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80);

    try {
      const reply = await sendOpenAiChatCompletion({
        baseUrl: config.customBaseUrl,
        apiKey,
        modelId: config.modelId,
        systemPrompt: `${activeCharacter.systemPrompt}\nDefault to crisp Persian (Farsi) unless the user writes in another language.`,
        messages: nextHistory,
      });
      const assistantMsg: StandaloneMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: reply,
        createdAt: Date.now(),
        characterId: activeCharacter.id,
        providerName: activeProvider.nameFa,
      };
      const finalHistory = [...nextHistory, assistantMsg];
      setMessages(finalHistory);
      await saveChatHistory(finalHistory);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    } catch (error) {
      const errText = error instanceof Error ? error.message : "خطا در ارسال پیام";
      const assistantMsg: StandaloneMessage = {
        id: `e-${Date.now()}`,
        role: "assistant",
        content: `⚠️ ${errText}`,
        createdAt: Date.now(),
        characterId: activeCharacter.id,
      };
      setMessages([...nextHistory, assistantMsg]);
    } finally {
      setSending(false);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
    }
  }

  async function handleClearChat() {
    setMessages([]);
    await saveChatHistory([]);
    notify("تاریخچه گفتگو پاک شد");
  }

  async function handleDownloadModel(preset: MobileGgufPreset) {
    if (downloadingId) return;
    setDownloadingId(preset.id);
    setDownloadPct(0);
    try {
      const localUri = await downloadGgufModel(preset, setDownloadPct);
      const updated = await listDownloadedGgufModels();
      setDownloaded(updated);
      await updateConfig({ ...config, activeLocalModelPath: localUri });
      notify(`دانلود ${preset.name} کامل شد ✓`);
    } catch (error) {
      Alert.alert("خطای دانلود", error instanceof Error ? error.message : "دانلود انجام نشد.");
    } finally {
      setDownloadingId(null);
      setDownloadPct(0);
    }
  }

  async function handleDeleteModel(item: DownloadedGgufModel) {
    await deleteGgufModel(item.localUri);
    const updated = await listDownloadedGgufModels();
    setDownloaded(updated);
    if (config.activeLocalModelPath === item.localUri) {
      await updateConfig({ ...config, activeLocalModelPath: null });
    }
    notify(`فایل ${item.filename} حذف شد`);
  }

  return (
    <SafeAreaView style={styles.root} edges={["top", "bottom"]}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>بازگشت</Text>
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>KiyaBot مستقل</Text>
          <Text style={styles.headerSub}>
            {activeCharacter.nameFa} · {activeProvider.name}
          </Text>
        </View>
        <KiyaOrb3D character={activeCharacter} size={44} mood={sending ? "thinking" : "idle"} />
      </View>

      {statusNotice ? (
        <View style={styles.toastBar}>
          <Text style={styles.toastText}>{statusNotice}</Text>
        </View>
      ) : null}

      {/* BODY */}
      <View style={styles.body}>
        {tab === "chat" ? (
          <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            keyboardVerticalOffset={16}
          >
            <ScrollView ref={scrollRef} style={styles.flex} contentContainerStyle={styles.chatScroll}>
              {messages.length === 0 ? (
                <View style={styles.emptyCard}>
                  <KiyaOrb3D character={activeCharacter} size={108} mood="idle" />
                  <Text style={styles.emptyTitle}>
                    سلام! من {activeCharacter.nameFa} هستم
                  </Text>
                  <Text style={styles.emptyDesc}>{activeCharacter.taglineFa}</Text>
                  <Text style={styles.emptyMeta}>
                    متصل به: {activeProvider.nameFa} ({config.modelId})
                  </Text>
                  <View style={styles.quickList}>
                    {QUICK_PROMPTS.map((q) => (
                      <Pressable key={q} style={styles.quickBtn} onPress={() => void handleSend(q)}>
                        <Text style={styles.quickText}>{q}</Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              ) : (
                messages.map((msg) => (
                  <Pressable
                    key={msg.id}
                    onLongPress={() => {
                      void Clipboard.setStringAsync(msg.content);
                      notify("متن پیام کپی شد ✓");
                    }}
                    style={[styles.bubble, msg.role === "user" ? styles.userBubble : styles.botBubble]}
                  >
                    {msg.role === "assistant" ? (
                      <Text style={styles.bubbleAuthor}>
                        {KIYABOT_CHARACTERS.find((c) => c.id === (msg.characterId ?? activeCharacter.id))?.nameFa ??
                          "کیابات"}
                      </Text>
                    ) : null}
                    <Text style={styles.bubbleText}>{msg.content}</Text>
                  </Pressable>
                ))
              )}
              {sending ? (
                <View style={[styles.bubble, styles.botBubble, styles.loadingBubble]}>
                  <ActivityIndicator color={COLORS.mint} size="small" />
                  <Text style={styles.mutedText}>در حال پاسخگویی...</Text>
                </View>
              ) : null}
            </ScrollView>

            <View style={styles.composerRow}>
              <Pressable onPress={() => void handleClearChat()} style={styles.clearBtn}>
                <Text style={styles.clearText}>پاک</Text>
              </Pressable>
              <TextInput
                value={draft}
                onChangeText={setDraft}
                placeholder="پیام خود را بنویسید..."
                placeholderTextColor={COLORS.dim}
                style={styles.input}
                multiline
                textAlign="right"
              />
              <Pressable
                onPress={() => void handleSend()}
                disabled={sending || !draft.trim()}
                style={[styles.sendBtn, (!draft.trim() || sending) && styles.sendBtnDisabled]}
              >
                <Text style={styles.sendText}>ارسال</Text>
              </Pressable>
            </View>
          </KeyboardAvoidingView>
        ) : null}

        {tab === "personas" ? (
          <ScrollView contentContainerStyle={styles.scrollPad}>
            <Text style={styles.sectionTitle}>شخصیت‌های زنده‌ی مداری + رنگ‌بندی شخصی</Text>
            <Text style={styles.sectionSub}>
              روی هر ایجنت بزنید تا فعال شود و سپس در باکس زیر هر رنگ، فرم سه‌بعدی یا نوع حلقه‌ای را دوست دارید برای آن
              تنظیم کنید.
            </Text>
            <View style={styles.personaGrid}>
              {KIYABOT_CHARACTERS.map((char) => {
                const resolved = resolveKiyaBotCharacter(char, config.characterOverrides[char.id]);
                const selected = char.id === config.activeCharacterId;
                return (
                  <Pressable
                    key={char.id}
                    onPress={() => void selectCharacter(char.id)}
                    style={[
                      styles.personaCard,
                      selected && { borderColor: resolved.accent, backgroundColor: "#0e2420" },
                    ]}
                  >
                    <KiyaOrb3D
                      character={resolved}
                      size={78}
                      mood={selected ? "happy" : "idle"}
                    />
                    <Text style={styles.personaName}>
                      {char.nameFa} ({resolved.name})
                    </Text>
                    <Text style={[styles.personaRole, { color: resolved.accent }]}>{char.roleFa}</Text>
                    <Text style={styles.cardDesc}>{char.taglineFa}</Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.card}>
              <View style={styles.rowBetween}>
                <Text style={styles.cardTitle}>شخصی‌سازی کامل «{activeCharacter.nameFa}»</Text>
                <Pressable style={styles.ghostBtnSm} onPress={() => void resetActiveCharacterStyle()}>
                  <Text style={styles.ghostBtnText}>پیش‌فرض</Text>
                </Pressable>
              </View>
              <View style={{ alignItems: "center", paddingVertical: 8 }}>
                <KiyaOrb3D character={activeCharacter} size={110} mood="happy" />
              </View>
              <Text style={styles.fieldLabel}>پالت‌های آماده (۱۸ تم رنگی)</Text>
              <View style={styles.swatchGrid}>
                {KIYABOT_COLOR_PRESETS.map((preset) => (
                  <Pressable
                    key={preset.id}
                    onPress={() =>
                      void applyCharacterOverride({
                        plushColor: preset.primary,
                        orbitSecondary: preset.secondary,
                      })
                    }
                    style={[
                      styles.swatchDot,
                      {
                        backgroundColor: preset.primary,
                        borderColor: preset.secondary,
                      },
                    ]}
                  />
                ))}
              </View>
              <Text style={styles.fieldLabel}>کد رنگ دلخواه بدنه (Hex)</Text>
              <View style={styles.actionRow}>
                <TextInput
                  value={primaryHexDraft}
                  onChangeText={setPrimaryHexDraft}
                  placeholder="#14f1c6"
                  placeholderTextColor={COLORS.dim}
                  autoCapitalize="none"
                  style={[styles.ltrInput, styles.flex]}
                />
                <Pressable
                  style={styles.primaryBtnSm}
                  onPress={() => {
                    if (isValidHexColor(primaryHexDraft)) {
                      void applyCharacterOverride({ plushColor: primaryHexDraft });
                    } else {
                      notify("کد رنگ باید مثل #14f1c6 باشد.");
                    }
                  }}
                >
                  <Text style={styles.primaryBtnText}>اعمال</Text>
                </Pressable>
              </View>
              <Text style={styles.fieldLabel}>کد رنگ دلخواه حلقه‌ی مداری (Hex)</Text>
              <View style={styles.actionRow}>
                <TextInput
                  value={secondaryHexDraft}
                  onChangeText={setSecondaryHexDraft}
                  placeholder="#00d4ff"
                  placeholderTextColor={COLORS.dim}
                  autoCapitalize="none"
                  style={[styles.ltrInput, styles.flex]}
                />
                <Pressable
                  style={styles.primaryBtnSm}
                  onPress={() => {
                    if (isValidHexColor(secondaryHexDraft)) {
                      void applyCharacterOverride({ orbitSecondary: secondaryHexDraft });
                    } else {
                      notify("کد رنگ باید مثل #00d4ff باشد.");
                    }
                  }}
                >
                  <Text style={styles.primaryBtnText}>اعمال</Text>
                </Pressable>
              </View>
              <Text style={styles.fieldLabel}>فرم بدنه</Text>
              <View style={styles.chipWrap}>
                {KIYABOT_SHAPES.slice(0, 6).map((shape) => {
                  const active = activeCharacter.plushShape === shape.id;
                  return (
                    <Pressable
                      key={shape.id}
                      onPress={() => void applyCharacterOverride({ plushShape: shape.id })}
                      style={[styles.miniChip, active && styles.miniChipActive]}
                    >
                      <Text style={[styles.miniChipText, active && styles.miniChipTextActive]}>{shape.labelFa}</Text>
                    </Pressable>
                  );
                })}
              </View>
              <Text style={styles.fieldLabel}>نوع حلقه‌ی مداری</Text>
              <View style={styles.chipWrap}>
                {KIYABOT_ORBIT_STYLES.slice(0, 5).map((orbit) => {
                  const active = activeCharacter.orbitStyle === orbit.id;
                  return (
                    <Pressable
                      key={orbit.id}
                      onPress={() => void applyCharacterOverride({ orbitStyle: orbit.id })}
                      style={[styles.miniChip, active && styles.miniChipActive]}
                    >
                      <Text style={[styles.miniChipText, active && styles.miniChipTextActive]}>{orbit.labelFa}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </ScrollView>
        ) : null}

        {tab === "providers" ? (
          <ScrollView contentContainerStyle={styles.scrollPad}>
            <Text style={styles.sectionTitle}>ارائه‌دهندگان ایرانی و بین‌المللی</Text>
            <Text style={styles.sectionSub}>
              کلیدهای API به‌صورت رمزنگاری‌شده در حافظه‌ی امن دستگاه (SecureStore) نگهداری می‌شوند.
            </Text>

            <View style={styles.card}>
              <Text style={styles.fieldLabel}>سرویس فعال: {activeProvider.nameFa}</Text>
              <TextInput
                value={config.customBaseUrl}
                onChangeText={(v) => setConfig({ ...config, customBaseUrl: v })}
                placeholder="https://api.avalai.ir/v1"
                placeholderTextColor={COLORS.dim}
                autoCapitalize="none"
                style={styles.ltrInput}
              />
              <Text style={styles.fieldLabel}>نام مدل (Model ID)</Text>
              <TextInput
                value={config.modelId}
                onChangeText={(v) => setConfig({ ...config, modelId: v })}
                placeholder="gpt-4o-mini"
                placeholderTextColor={COLORS.dim}
                autoCapitalize="none"
                style={styles.ltrInput}
              />
              <Text style={styles.fieldLabel}>کلید API ({activeProvider.apiKeyLabel})</Text>
              <TextInput
                value={apiKey}
                onChangeText={setApiKey}
                placeholder="sk-..."
                placeholderTextColor={COLORS.dim}
                secureTextEntry
                autoCapitalize="none"
                style={styles.ltrInput}
              />
              <Pressable style={styles.primaryBtn} onPress={() => void handleSaveKey()}>
                <Text style={styles.primaryBtnText}>ذخیره امن تنظیمات و کلید</Text>
              </Pressable>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>سرور ریموت کلادفلر (اتصال به دسکتاپ)</Text>
              <Text style={styles.cardDesc}>
                سرور اختصاصی خود را با apps/relay-server روی Cloudflare Workers بسازید و اینجا آدرس و کد جفت‌سازی را
                وارد کنید.
              </Text>
              <Text style={styles.fieldLabel}>آدرس سرور رله (HTTPS)</Text>
              <TextInput
                value={config.relayServerUrl}
                onChangeText={(v) => setConfig({ ...config, relayServerUrl: v })}
                placeholder="https://kiyabot-relay.your-subdomain.workers.dev"
                placeholderTextColor={COLORS.dim}
                autoCapitalize="none"
                style={styles.ltrInput}
              />
              <Text style={styles.fieldLabel}>شناسه اتاق (Room ID)</Text>
              <TextInput
                value={config.relayRoomId}
                onChangeText={(v) => setConfig({ ...config, relayRoomId: v })}
                placeholder="kb_xxxxxxxxxxxx"
                placeholderTextColor={COLORS.dim}
                autoCapitalize="none"
                style={styles.ltrInput}
              />
              <Text style={styles.fieldLabel}>توکن جفت‌سازی (در SecureStore)</Text>
              <TextInput
                value={relayToken}
                onChangeText={setRelayToken}
                placeholder="Token..."
                placeholderTextColor={COLORS.dim}
                secureTextEntry
                autoCapitalize="none"
                style={styles.ltrInput}
              />
              {relayStatus ? <Text style={styles.installedText}>{relayStatus}</Text> : null}
              <View style={styles.actionRow}>
                <Pressable style={styles.ghostBtnSm} onPress={() => void handleTestRelay()}>
                  <Text style={styles.ghostBtnText}>تست /health</Text>
                </Pressable>
                <Pressable style={styles.primaryBtnSm} onPress={() => void handleSaveRelay()}>
                  <Text style={styles.primaryBtnText}>ذخیره ریموت کلادفلر</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.listGap}>
              {KIYAHUB_PROVIDER_PRESETS.map((preset) => {
                const selected = preset.id === config.activeProviderId;
                return (
                  <Pressable
                    key={preset.id}
                    onPress={() => void selectProvider(preset)}
                    style={[styles.card, selected && styles.cardActive]}
                  >
                    <View style={styles.rowBetween}>
                      <Text style={styles.cardTitle}>{preset.nameFa}</Text>
                      <Text style={styles.badge}>{preset.badgeFa}</Text>
                    </View>
                    <Text style={styles.cardDesc}>{preset.descriptionFa}</Text>
                    {preset.baseUrl ? <Text style={styles.monoLine}>{preset.baseUrl}</Text> : null}
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>
        ) : null}

        {tab === "local" ? (
          <ScrollView contentContainerStyle={styles.scrollPad}>
            <Text style={styles.sectionTitle}>مدل‌های محلی Unsloth (GGUF)</Text>
            <Text style={styles.sectionSub}>
              مدل‌های سبک کوانتیزه‌شده را مستقیماً از Hugging Face روی گوشی دانلود کنید یا به سرور محلی
              llama.cpp / Ollama متصل شوید.
            </Text>

            <View style={styles.listGap}>
              {MOBILE_GGUF_PRESETS.map((preset) => {
                const installed = downloaded.find((d) => d.filename === preset.filename);
                const busy = downloadingId === preset.id;
                const ollamaCmd = `ollama run hf.co/${preset.repoId}:${preset.quant}`;
                return (
                  <View key={preset.id} style={styles.card}>
                    <View style={styles.rowBetween}>
                      <Text style={styles.cardTitle}>{preset.name}</Text>
                      <Text style={styles.badge}>{preset.approxSizeLabel}</Text>
                    </View>
                    <Text style={styles.cardDesc}>
                      {preset.descriptionFa} · حداقل {preset.minRamLabel}
                    </Text>
                    <Text style={styles.monoLine}>{ollamaCmd}</Text>

                    {installed ? (
                      <View style={styles.actionRow}>
                        <Text style={styles.installedText}>
                          دانلود شده ({formatBytes(installed.bytes)}) ✓
                        </Text>
                        <Pressable
                          style={styles.dangerBtn}
                          onPress={() => void handleDeleteModel(installed)}
                        >
                          <Text style={styles.dangerText}>حذف فایل</Text>
                        </Pressable>
                      </View>
                    ) : busy ? (
                      <View style={styles.progressBox}>
                        <ActivityIndicator color={COLORS.mint} size="small" />
                        <Text style={styles.installedText}>در حال دانلود: {downloadPct}%</Text>
                      </View>
                    ) : (
                      <View style={styles.actionRow}>
                        <Pressable
                          style={styles.primaryBtnSm}
                          onPress={() => void handleDownloadModel(preset)}
                        >
                          <Text style={styles.primaryBtnText}>دانلود GGUF</Text>
                        </Pressable>
                        <Pressable
                          style={styles.ghostBtnSm}
                          onPress={() => {
                            void Clipboard.setStringAsync(ollamaCmd);
                            notify("دستور Ollama کپی شد ✓");
                          }}
                        >
                          <Text style={styles.ghostBtnText}>کپی دستور Ollama</Text>
                        </Pressable>
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          </ScrollView>
        ) : null}
      </View>

      {/* BOTTOM TABS */}
      <View style={styles.tabBar}>
        {(
          [
            ["chat", "گفتگو"],
            ["personas", "شخصیت‌ها"],
            ["providers", "سرویس‌ها"],
            ["local", "مدل محلی"],
          ] as const
        ).map(([id, label]) => {
          const active = tab === id;
          return (
            <Pressable key={id} onPress={() => setTab(id)} style={[styles.tabBtn, active && styles.tabBtnActive]}>
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  flex: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.rim,
    backgroundColor: COLORS.surface,
  },
  backBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, borderWidth: 1, borderColor: COLORS.rim },
  backBtnText: { color: COLORS.mint, fontSize: 12, fontWeight: "700" },
  headerCenter: { alignItems: "center" },
  headerTitle: { color: COLORS.text, fontSize: 16, fontWeight: "800" },
  headerSub: { color: COLORS.muted, fontSize: 11 },
  headerAvatar: { width: 38, height: 38, borderRadius: 19, borderWidth: 1.5 },
  toastBar: {
    margin: 10,
    padding: 9,
    borderRadius: 12,
    backgroundColor: "#0e2924",
    borderWidth: 1,
    borderColor: COLORS.mint,
    alignItems: "center",
  },
  toastText: { color: COLORS.mint, fontSize: 12, fontWeight: "700" },
  body: { flex: 1 },
  chatScroll: { padding: 14, gap: 10 },
  emptyCard: {
    marginTop: 28,
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.rim,
    backgroundColor: COLORS.card,
    alignItems: "center",
    gap: 10,
  },
  heroAvatar: { width: 88, height: 88, borderRadius: 44, borderWidth: 2 },
  emptyTitle: { color: COLORS.text, fontSize: 18, fontWeight: "800" },
  emptyDesc: { color: COLORS.muted, fontSize: 13, textAlign: "center" },
  emptyMeta: { color: COLORS.cyan, fontSize: 11 },
  quickList: { width: "100%", gap: 8, marginTop: 6 },
  quickBtn: {
    padding: 11,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.rim,
    backgroundColor: COLORS.surface,
  },
  quickText: { color: COLORS.text, fontSize: 13, textAlign: "right" },
  bubble: { maxWidth: "86%", padding: 12, borderRadius: 16, gap: 4 },
  userBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#0e312b",
    borderWidth: 1,
    borderColor: "rgba(20, 241, 198, 0.36)",
  },
  botBubble: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.rim,
  },
  loadingBubble: { flexDirection: "row", alignItems: "center", gap: 8 },
  bubbleAuthor: { color: COLORS.mint, fontSize: 11, fontWeight: "700" },
  bubbleText: { color: COLORS.text, fontSize: 14, lineHeight: 22, textAlign: "right" },
  mutedText: { color: COLORS.muted, fontSize: 12 },
  composerRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.rim,
    backgroundColor: COLORS.surface,
  },
  input: {
    flex: 1,
    minHeight: 42,
    maxHeight: 110,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.rim,
    backgroundColor: COLORS.bg,
    color: COLORS.text,
    fontSize: 14,
  },
  ltrInput: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.rim,
    backgroundColor: COLORS.bg,
    color: COLORS.text,
    fontSize: 13,
    textAlign: "left",
  },
  sendBtn: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 14,
    backgroundColor: COLORS.mint,
  },
  sendBtnDisabled: { opacity: 0.4 },
  sendText: { color: "#031510", fontSize: 13, fontWeight: "800" },
  clearBtn: {
    paddingHorizontal: 10,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.rim,
  },
  clearText: { color: COLORS.muted, fontSize: 12, fontWeight: "600" },
  scrollPad: { padding: 14, gap: 12 },
  sectionTitle: { color: COLORS.text, fontSize: 18, fontWeight: "800", textAlign: "right" },
  sectionSub: { color: COLORS.muted, fontSize: 12.5, textAlign: "right", lineHeight: 20 },
  personaGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, justifyContent: "space-between" },
  personaCard: {
    width: "48%",
    padding: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.rim,
    backgroundColor: COLORS.card,
    alignItems: "center",
    gap: 6,
  },
  personaAvatar: { width: 64, height: 64, borderRadius: 32, borderWidth: 2 },
  personaName: { color: COLORS.text, fontSize: 13.5, fontWeight: "800", textAlign: "center" },
  personaRole: { fontSize: 11, fontWeight: "700", textAlign: "center" },
  listGap: { gap: 10 },
  card: {
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.rim,
    backgroundColor: COLORS.card,
    gap: 8,
  },
  cardActive: { borderColor: COLORS.mint, backgroundColor: "#0c221f" },
  rowBetween: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  cardTitle: { color: COLORS.text, fontSize: 14, fontWeight: "800" },
  cardDesc: { color: COLORS.muted, fontSize: 12, lineHeight: 19, textAlign: "right" },
  badge: { color: COLORS.mint, fontSize: 10.5, fontWeight: "700" },
  monoLine: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: COLORS.bg,
    color: COLORS.cyan,
    fontSize: 11,
    textAlign: "left",
  },
  fieldLabel: { color: COLORS.muted, fontSize: 12, fontWeight: "700", textAlign: "right" },
  primaryBtn: {
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.mint,
    alignItems: "center",
    marginTop: 4,
  },
  primaryBtnSm: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, backgroundColor: COLORS.mint },
  primaryBtnText: { color: "#031510", fontSize: 12.5, fontWeight: "800" },
  ghostBtnSm: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.rim,
  },
  ghostBtnText: { color: COLORS.mint, fontSize: 12, fontWeight: "700" },
  dangerBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.danger,
  },
  dangerText: { color: COLORS.danger, fontSize: 12, fontWeight: "700" },
  actionRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  progressBox: { flexDirection: "row", alignItems: "center", gap: 8 },
  installedText: { color: COLORS.mint, fontSize: 12, fontWeight: "700" },
  tabBar: {
    flexDirection: "row",
    padding: 8,
    gap: 6,
    borderTopWidth: 1,
    borderTopColor: COLORS.rim,
    backgroundColor: COLORS.surface,
  },
  tabBtn: { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: "center" },
  tabBtnActive: { backgroundColor: "rgba(20, 241, 198, 0.14)", borderWidth: 1, borderColor: COLORS.rim },
  tabLabel: { color: COLORS.muted, fontSize: 12, fontWeight: "700" },
  tabLabelActive: { color: COLORS.mint },
  swatchGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, justifyContent: "flex-end" },
  swatchDot: { width: 28, height: 28, borderRadius: 14, borderWidth: 2 },
  chipWrap: { flexDirection: "row", flexWrap: "wrap", gap: 6, justifyContent: "flex-end" },
  miniChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.rim,
    backgroundColor: COLORS.bg,
  },
  miniChipActive: { borderColor: COLORS.mint, backgroundColor: "rgba(20, 241, 198, 0.16)" },
  miniChipText: { color: COLORS.muted, fontSize: 11.5, fontWeight: "700" },
  miniChipTextActive: { color: COLORS.mint },
});
