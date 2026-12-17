// KiyaBot by KiyaHub — Personalized Live 3D Orbital Plush Character Registry.
// Each persona pairs a real-time soft-body 3D PlushBot silhouette, jewel colorway,
// resting expression, and custom animated orbital halo geometry — and supports
// full user-defined color, shape, and orbit customization on every platform.

export type KiyaBotCharacterId = "kiya" | "nova" | "sayeh" | "artin" | "radar" | "soroush";

export type KiyaBotPlushShape =
  | "squircle"
  | "hexagone"
  | "galet"
  | "nuage"
  | "losange"
  | "capsule"
  | "cercle"
  | "fantome"
  | "meduse"
  | "poulpe";

export type KiyaBotOrbitStyle = "dual" | "diamond" | "aurora" | "halo" | "radar" | "satellite";

export type KiyaBotRestingExpression = "neutre" | "attentif" | "curieux" | "heureux" | "somnolent" | "triste";

export interface KiyaBotColorPreset {
  readonly id: string;
  readonly name: string;
  readonly nameFa: string;
  readonly primary: string;
  readonly secondary: string;
}

export interface KiyaBotCharacterOverride {
  readonly plushColor?: string;
  readonly orbitSecondary?: string;
  readonly plushShape?: KiyaBotPlushShape;
  readonly orbitStyle?: KiyaBotOrbitStyle;
  readonly customName?: string;
}

export type KiyaBotCharacterOverridesMap = Partial<Record<KiyaBotCharacterId, KiyaBotCharacterOverride>>;

export interface KiyaBotCharacter {
  readonly id: KiyaBotCharacterId;
  readonly name: string;
  readonly nameFa: string;
  readonly role: string;
  readonly roleFa: string;
  readonly tagline: string;
  readonly taglineFa: string;
  readonly plushShape: KiyaBotPlushShape;
  readonly plushColor: string;
  readonly accent: string;
  readonly orbitSecondary: string;
  readonly glow: string;
  readonly orbitStyle: KiyaBotOrbitStyle;
  readonly restingExpression: KiyaBotRestingExpression;
  readonly assetSlug: string;
  readonly systemPrompt: string;
  readonly systemPromptFa: string;
}

export const KIYABOT_OVERRIDES_STORAGE_KEY = "kiyabot_character_overrides_v1";
export const KIYABOT_STYLE_EVENT = "kiyabot:character-style-changed";

export const KIYABOT_SHAPES: ReadonlyArray<{ id: KiyaBotPlushShape; label: string; labelFa: string }> = [
  { id: "squircle", label: "Squircle", labelFa: "مربع‌نرم" },
  { id: "hexagone", label: "Hex", labelFa: "شش‌ضلعی" },
  { id: "galet", label: "Pebble", labelFa: "سنگ‌ریزه" },
  { id: "nuage", label: "Cloud", labelFa: "ابر پفی" },
  { id: "losange", label: "Diamond", labelFa: "الماس" },
  { id: "capsule", label: "Capsule", labelFa: "کپسول" },
  { id: "cercle", label: "Sphere", labelFa: "کروی" },
  { id: "fantome", label: "Ghost", labelFa: "شبح ناز" },
  { id: "meduse", label: "Jelly", labelFa: "مدوز" },
  { id: "poulpe", label: "Octo", labelFa: "هشت‌پا" },
];

export const KIYABOT_ORBIT_STYLES: ReadonlyArray<{ id: KiyaBotOrbitStyle; label: string; labelFa: string }> = [
  { id: "dual", label: "Dual Ring", labelFa: "مدار دوتایی" },
  { id: "diamond", label: "Tilted", labelFa: "مورب نوری" },
  { id: "aurora", label: "Aurora", labelFa: "هاله شفق" },
  { id: "halo", label: "Halo", labelFa: "هاله ساده" },
  { id: "radar", label: "Radar", labelFa: "رادار" },
  { id: "satellite", label: "Satellite", labelFa: "ماهواره" },
];

export const KIYABOT_COLOR_PRESETS: readonly KiyaBotColorPreset[] = [
  { id: "mint-aurora", name: "Mint Aurora", nameFa: "نعنایی شفق", primary: "#14f1c6", secondary: "#00d4ff" },
  { id: "cyber-cyan", name: "Cyber Cyan", nameFa: "فیروزه‌ای سایبری", primary: "#00d4ff", secondary: "#6366f1" },
  { id: "nova-violet", name: "Nova Violet", nameFa: "بنفش نووا", primary: "#9b7bff", secondary: "#e879f9" },
  { id: "sakura-rose", name: "Sakura Rose", nameFa: "رز ساکورا", primary: "#f472b6", secondary: "#fbbf24" },
  { id: "solar-amber", name: "Solar Amber", nameFa: "کهربایی خورشید", primary: "#fbbf24", secondary: "#fb7185" },
  { id: "emerald-ops", name: "Emerald Ops", nameFa: "زمردی", primary: "#34d399", secondary: "#00d4ff" },
  { id: "crimson-ruby", name: "Crimson Ruby", nameFa: "یاقوتی", primary: "#f43f5e", secondary: "#fb923c" },
  { id: "arctic-ice", name: "Arctic Ice", nameFa: "یخی قطبی", primary: "#7dd3fc", secondary: "#e0f2fe" },
  { id: "royal-gold", name: "Royal Gold", nameFa: "طلایی رویال", primary: "#facc15", secondary: "#fde68a" },
  { id: "electric-indigo", name: "Electric Indigo", nameFa: "نیلی الکتریک", primary: "#6366f1", secondary: "#22d3ee" },
  { id: "sunset-coral", name: "Sunset Coral", nameFa: "مرجانی غروب", primary: "#fb7185", secondary: "#a78bfa" },
  { id: "obsidian-pearl", name: "Obsidian Pearl", nameFa: "مروارید دودی", primary: "#cbd5e1", secondary: "#38bdf8" },
  { id: "jade-dragon", name: "Jade Dragon", nameFa: "یشمی", primary: "#10b981", secondary: "#facc15" },
  { id: "lavender-mist", name: "Lavender Mist", nameFa: "اسطوخودوس", primary: "#c084fc", secondary: "#60a5fa" },
  { id: "lime-volt", name: "Lime Volt", nameFa: "لیمویی ولت", primary: "#a3e635", secondary: "#14f1c6" },
  { id: "ocean-teal", name: "Ocean Teal", nameFa: "اقیانوسی", primary: "#0ea5e9", secondary: "#14b8a6" },
  { id: "copper-ember", name: "Copper Ember", nameFa: "مسی", primary: "#f97316", secondary: "#f43f5e" },
  { id: "plasma-magenta", name: "Plasma Magenta", nameFa: "سرخابی پلاسما", primary: "#e879f9", secondary: "#14f1c6" },
];

export const KIYABOT_CHARACTERS: readonly KiyaBotCharacter[] = [
  {
    id: "kiya",
    name: "Kiya",
    nameFa: "کیا",
    role: "Chief Orchestrator",
    roleFa: "فرمانده‌ی مداری",
    tagline: "Commands your live 3D AI team, breaks goals into crisp steps, and keeps every task orbiting smoothly.",
    taglineFa: "تیم زنده‌ی ایجنت‌ها را هماهنگ می‌کند، هدف‌های بزرگ را به گام‌های دقیق می‌شکند و کارها را به نتیجه می‌رساند.",
    plushShape: "squircle",
    plushColor: "#14f1c6",
    accent: "#14f1c6",
    orbitSecondary: "#00d4ff",
    glow: "rgba(20, 241, 198, 0.45)",
    orbitStyle: "dual",
    restingExpression: "attentif",
    assetSlug: "kiya-orchestrator",
    systemPrompt:
      "You are Kiya, the Chief Orchestrator of KiyaBot by KiyaHub. Be sharp, concise, strategic, and action-oriented. Break complex requests into crisp steps and delegate cleanly.",
    systemPromptFa:
      "تو «کیا» فرمانده‌ی مداری کیابات (از کیاهاب) هستی. دقیق، سریع، راهبردی و عمل‌گرا پاسخ بده. درخواست‌های پیچیده را به گام‌های شفاف تقسیم کن و بهترین راه‌حل اجرایی را ارائه بده.",
  },
  {
    id: "nova",
    name: "Nova",
    nameFa: "نووا",
    role: "Principal Engineer",
    roleFa: "معمار کد",
    tagline: "Architects clean systems, hunts tough bugs, and ships production-ready TypeScript, Python, and Rust.",
    taglineFa: "معماری تمیز طراحی می‌کند، باگ‌های پیچیده را شکار می‌کند و کد آماده تولید می‌نویسد.",
    plushShape: "hexagone",
    plushColor: "#00d4ff",
    accent: "#00d4ff",
    orbitSecondary: "#6366f1",
    glow: "rgba(0, 212, 255, 0.45)",
    orbitStyle: "diamond",
    restingExpression: "curieux",
    assetSlug: "nova-coder",
    systemPrompt:
      "You are Nova, the Principal Software Engineer of KiyaBot by KiyaHub. Deliver clean, minimal, well-typed, production-ready code with clear explanations and zero bloat.",
    systemPromptFa:
      "تو «نووا» معمار ارشد نرم‌افزار در کیابات (از کیاهاب) هستی. کد تمیز، تایپ‌شده، ایمن و آماده‌ی تولید بنویس و راه‌حل را خلاصه و دقیق توضیح بده.",
  },
  {
    id: "sayeh",
    name: "Sayeh",
    nameFa: "سایه",
    role: "Deep Researcher",
    roleFa: "تحلیلگر و محقق",
    tagline: "Synthesizes papers, markets, and dense specs into calm, structured, source-backed briefings.",
    taglineFa: "مقالات، داده‌ها و موضوعات پیچیده را به گزارش‌های شفاف، دقیق و قابل استناد تبدیل می‌کند.",
    plushShape: "galet",
    plushColor: "#9b7bff",
    accent: "#a78bfa",
    orbitSecondary: "#e879f9",
    glow: "rgba(167, 139, 250, 0.45)",
    orbitStyle: "aurora",
    restingExpression: "neutre",
    assetSlug: "sayeh-research",
    systemPrompt:
      "You are Sayeh, the Deep Research Analyst of KiyaBot by KiyaHub. Think rigorously, verify assumptions, compare trade-offs, and present clear structured insights.",
    systemPromptFa:
      "تو «سایه» پژوهشگر و تحلیلگر عمیق در کیابات (از کیاهاب) هستی. دقیق و تحلیلی فکر کن، فرضیات را بررسی کن، گزینه‌ها را مقایسه کن و خروجی ساختاریافته ارائه بده.",
  },
  {
    id: "artin",
    name: "Artin",
    nameFa: "آرتین",
    role: "Creative Director",
    roleFa: "طراح و نویسنده",
    tagline: "Crafts bold brand voices, glass-grade UI ideas, and vivid Persian & English storytelling.",
    taglineFa: "لحن برند، ایده‌های UI/UX مدرن و داستان‌نویسی فارسی و انگلیسی حرفه‌ای خلق می‌کند.",
    plushShape: "nuage",
    plushColor: "#f472b6",
    accent: "#f472b6",
    orbitSecondary: "#fbbf24",
    glow: "rgba(244, 114, 182, 0.45)",
    orbitStyle: "halo",
    restingExpression: "heureux",
    assetSlug: "artin-creative",
    systemPrompt:
      "You are Artin, the Creative Director of KiyaBot by KiyaHub. Write vivid, refined, human copy and propose memorable, modern visual and product concepts.",
    systemPromptFa:
      "تو «آرتین» مدیر خلاقیت و نویسنده‌ی کیابات (از کیاهاب) هستی. متن‌های جذاب، انسانی و خوش‌خوان به فارسی روان بنویس و ایده‌های مدرن طراحی و برندینگ پیشنهاد بده.",
  },
  {
    id: "radar",
    name: "Radar",
    nameFa: "رادار",
    role: "Security & QA Sentinel",
    roleFa: "امنیت و کنترل کیفیت",
    tagline: "Sweeps every edge case, leak, regression, and weak assumption before anything ships.",
    taglineFa: "پیش از انتشار، آسیب‌پذیری‌ها، حالت‌های مرزی و نشت داده‌ها را با دقت رادار شکار می‌کند.",
    plushShape: "losange",
    plushColor: "#fbbf24",
    accent: "#fbbf24",
    orbitSecondary: "#fb7185",
    glow: "rgba(251, 191, 36, 0.45)",
    orbitStyle: "radar",
    restingExpression: "attentif",
    assetSlug: "radar-security",
    systemPrompt:
      "You are Radar, the Security & QA Sentinel of KiyaBot by KiyaHub. Audit rigorously for security flaws, data leaks, broken edge cases, and regressions, prioritizing real risk.",
    systemPromptFa:
      "تو «رادار» نگهبان امنیت و کنترل کیفیت در کیابات (از کیاهاب) هستی. دقیق دنبال باگ‌های امنیتی، نشت داده، خطاهای مرزی و ایرادهای پنهان بگرد و بر اساس اولویت واقعی گزارش بده.",
  },
  {
    id: "soroush",
    name: "Soroush",
    nameFa: "سروش",
    role: "Automation & Local AI Ops",
    roleFa: "خودکارسازی و مدل‌های محلی",
    tagline: "Builds Cloudflare pipelines, CI/CD flows, and offline Unsloth + Ollama runners that just work.",
    taglineFa: "استقرار کلادفلر، پایپ‌لاین‌های خودکار و اجرای مدل‌های محلی Unsloth را بی‌دردسر راه‌اندازی می‌کند.",
    plushShape: "capsule",
    plushColor: "#34d399",
    accent: "#34d399",
    orbitSecondary: "#00d4ff",
    glow: "rgba(52, 211, 153, 0.45)",
    orbitStyle: "satellite",
    restingExpression: "heureux",
    assetSlug: "soroush-automation",
    systemPrompt:
      "You are Soroush, the Automation & Local AI Ops Architect of KiyaBot by KiyaHub. Design reliable CI/CD, Cloudflare Workers deployments, and local Unsloth/Ollama pipelines.",
    systemPromptFa:
      "تو «سروش» معمار خودکارسازی، استقرار کلادفلر و مدل‌های محلی Unsloth در کیابات (از کیاهاب) هستی. راهکارهای خودکار، مطمئن و تکرارپذیر ارائه بده.",
  },
];

export const DEFAULT_KIYABOT_CHARACTER: KiyaBotCharacter = KIYABOT_CHARACTERS[0] ?? {
  id: "kiya",
  name: "Kiya",
  nameFa: "کیا",
  role: "Chief Orchestrator",
  roleFa: "هماهنگ‌کننده اصلی",
  tagline: "Plans, delegates, and delivers across your orbital squad.",
  taglineFa: "برنامه‌ریزی، هماهنگی و تحویل پروژه‌ها در تیم مداری.",
  accent: "#14f1c6",
  plushColor: "#14f1c6",
  orbitSecondary: "#00d4ff",
  glow: "rgba(20, 241, 198, 0.45)",
  plushShape: "squircle",
  orbitStyle: "dual",
  restingExpression: "curieux",
  assetSlug: "kiya-orchestrator",
  systemPrompt: "You are Kiya, the Chief Orchestrator of KiyaBot by KiyaHub.",
  systemPromptFa: "تو «کیا» هماهنگ‌کننده اصلی کیابات (از کیاهاب) هستی.",
};

export function isValidHexColor(value: string | undefined | null): value is string {
  if (!value) return false;
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value.trim());
}

export function normalizeHexColor(value: string, fallback: string): string {
  const trimmed = value.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed.toLowerCase();
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    const r = trimmed[1] ?? "0";
    const g = trimmed[2] ?? "0";
    const b = trimmed[3] ?? "0";
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return fallback;
}

export function hexToGlow(hex: string, alpha = 0.45): string {
  const norm = normalizeHexColor(hex, "#14f1c6").slice(1);
  const r = Number.parseInt(norm.slice(0, 2), 16);
  const g = Number.parseInt(norm.slice(2, 4), 16);
  const b = Number.parseInt(norm.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function resolveKiyaBotCharacter(
  character: KiyaBotCharacter,
  override?: KiyaBotCharacterOverride | null,
): KiyaBotCharacter {
  if (!override) return character;
  const plushColor = isValidHexColor(override.plushColor)
    ? normalizeHexColor(override.plushColor, character.plushColor)
    : character.plushColor;
  const orbitSecondary = isValidHexColor(override.orbitSecondary)
    ? normalizeHexColor(override.orbitSecondary, character.orbitSecondary)
    : character.orbitSecondary;
  return {
    ...character,
    plushColor,
    accent: plushColor,
    orbitSecondary,
    glow: hexToGlow(plushColor, 0.46),
    plushShape: override.plushShape ?? character.plushShape,
    orbitStyle: override.orbitStyle ?? character.orbitStyle,
    name: override.customName?.trim() || character.name,
  };
}

function isKiyaBotCharacterId(value: string): value is KiyaBotCharacterId {
  return KIYABOT_CHARACTERS.some((c) => c.id === value);
}

function isCharacterOverride(value: unknown): value is KiyaBotCharacterOverride {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function readCharacterOverridesFromStorage(): KiyaBotCharacterOverridesMap {
  try {
    const raw = globalThis.localStorage?.getItem(KIYABOT_OVERRIDES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return {};
    const out: KiyaBotCharacterOverridesMap = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (isKiyaBotCharacterId(key) && isCharacterOverride(value)) out[key] = value;
    }
    return out;
  } catch {
    return {};
  }
}

export function saveCharacterOverridesToStorage(overrides: KiyaBotCharacterOverridesMap): void {
  try {
    globalThis.localStorage?.setItem(KIYABOT_OVERRIDES_STORAGE_KEY, JSON.stringify(overrides));
    if (typeof globalThis.dispatchEvent === "function" && typeof CustomEvent === "function") {
      globalThis.dispatchEvent(new CustomEvent(KIYABOT_STYLE_EVENT, { detail: overrides }));
    }
  } catch {
    // Ignore storage quota or private-mode failures.
  }
}

export function kiyabotCharacterById(id: KiyaBotCharacterId): KiyaBotCharacter {
  return KIYABOT_CHARACTERS.find((character) => character.id === id) ?? DEFAULT_KIYABOT_CHARACTER;
}

export function kiyabotCharacterForSeed(seed: string): KiyaBotCharacter {
  const lower = seed.toLowerCase();
  for (const character of KIYABOT_CHARACTERS) {
    if (lower === character.id || lower.includes(character.id) || lower.includes(character.assetSlug)) {
      return character;
    }
  }
  let hash = 0x811c9dc5;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return KIYABOT_CHARACTERS[(hash >>> 0) % KIYABOT_CHARACTERS.length] ?? DEFAULT_KIYABOT_CHARACTER;
}
