// KiyaBot by KiyaHub — Personalized Live 3D Orbital Plush Character Registry.
// Each persona pairs a real-time soft-body 3D PlushBot silhouette, jewel colorway,
// resting expression, and custom animated orbital halo geometry.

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

export type KiyaBotRestingExpression =
  | "neutre"
  | "attentif"
  | "curieux"
  | "heureux"
  | "somnolent"
  | "triste";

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

export const DEFAULT_KIYABOT_CHARACTER: KiyaBotCharacter = KIYABOT_CHARACTERS[0]!;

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
