(() => {
  const STORAGE_KEY = "kiyabot_character_overrides_v1";

  const CHARACTERS = [
    { id: "kiya", name: "Kiya", nameFa: "کیا", role: "Chief Orchestrator", roleFa: "فرمانده‌ی مداری", shape: "squircle", color: "#14f1c6", secondary: "#00d4ff", orbit: "dual", desc: "Coordinates your AI team, turns ambitious goals into clear plans, and ships results.", descFa: "تیم زنده‌ی ایجنت‌ها را هماهنگ می‌کند، هدف‌های بزرگ را به گام‌های دقیق می‌شکند و کار را به نتیجه می‌رساند.", prompt: "You are Kiya, the Chief Orchestrator of KiyaBot by KiyaHub." },
    { id: "nova", name: "Nova", nameFa: "نووا", role: "Principal Engineer", roleFa: "معمار کد", shape: "hexagone", color: "#00d4ff", secondary: "#6366f1", orbit: "diamond", desc: "Architects clean systems, hunts tough bugs, and ships production-grade code.", descFa: "معماری تمیز طراحی می‌کند، باگ‌های پیچیده را شکار می‌کند و کد آماده تولید می‌نویسد.", prompt: "You are Nova, the Principal Software Engineer of KiyaBot by KiyaHub." },
    { id: "sayeh", name: "Sayeh", nameFa: "سایه", role: "Deep Researcher", roleFa: "تحلیلگر عمیق", shape: "galet", color: "#9b7bff", secondary: "#e879f9", orbit: "aurora", desc: "Turns dense papers, docs, and markets into crisp, grounded briefings.", descFa: "مقالات، اسناد و بازارها را به گزارش‌های شفاف، دقیق و قابل استناد تبدیل می‌کند.", prompt: "You are Sayeh, the Deep Research Analyst of KiyaBot by KiyaHub." },
    { id: "artin", name: "Artin", nameFa: "آرتین", role: "Creative Director", roleFa: "طراح و نویسنده", shape: "nuage", color: "#f472b6", secondary: "#fbbf24", orbit: "halo", desc: "Crafts bold brand voices, glass-grade UI concepts, and polished Persian copy.", descFa: "لحن برند، ایده‌های UI/UX مدرن و داستان‌نویسی فارسی حرفه‌ای خلق می‌کند.", prompt: "You are Artin, the Creative Director of KiyaBot by KiyaHub." },
    { id: "radar", name: "Radar", nameFa: "رادار", role: "Security & QA Sentinel", roleFa: "امنیت و کنترل کیفیت", shape: "losange", color: "#fbbf24", secondary: "#fb7185", orbit: "radar", desc: "Audits edge cases, leaks, and regressions before anything ships.", descFa: "پیش از انتشار، آسیب‌پذیری‌ها، نشت داده و حالت‌های مرزی را با دقت رادار کشف می‌کند.", prompt: "You are Radar, the Security & QA Sentinel of KiyaBot by KiyaHub." },
    { id: "soroush", name: "Soroush", nameFa: "سروش", role: "Automation & Ops", roleFa: "خودکارسازی و مدل محلی", shape: "capsule", color: "#34d399", secondary: "#00d4ff", orbit: "satellite", desc: "Builds Cloudflare pipelines, CI/CD, and offline Unsloth / Ollama runners.", descFa: "استقرار کلادفلر، پایپ‌لاین‌های خودکار و اجرای مدل‌های محلی Unsloth را راه‌اندازی می‌کند.", prompt: "You are Soroush, the Automation & Local AI Ops Architect of KiyaBot by KiyaHub." },
  ];

  const SHAPES = [
    { id: "squircle", fa: "مربع‌نرم", en: "Squircle" },
    { id: "hexagone", fa: "شش‌ضلعی", en: "Hex" },
    { id: "galet", fa: "سنگ‌ریزه", en: "Pebble" },
    { id: "nuage", fa: "ابر پفی", en: "Cloud" },
    { id: "losange", fa: "الماس", en: "Diamond" },
    { id: "capsule", fa: "کپسول", en: "Capsule" },
  ];

  const SWATCHES = [
    { name: "Mint Aurora", color: "#14f1c6", secondary: "#00d4ff" },
    { name: "Cyber Cyan", color: "#00d4ff", secondary: "#6366f1" },
    { name: "Nova Violet", color: "#9b7bff", secondary: "#e879f9" },
    { name: "Sakura Rose", color: "#f472b6", secondary: "#fbbf24" },
    { name: "Solar Amber", color: "#fbbf24", secondary: "#fb7185" },
    { name: "Emerald Ops", color: "#34d399", secondary: "#00d4ff" },
    { name: "Crimson Ruby", color: "#f43f5e", secondary: "#fb923c" },
    { name: "Arctic Ice", color: "#7dd3fc", secondary: "#e0f2fe" },
    { name: "Royal Gold", color: "#facc15", secondary: "#fde68a" },
    { name: "Electric Indigo", color: "#6366f1", secondary: "#22d3ee" },
    { name: "Sunset Coral", color: "#fb7185", secondary: "#a78bfa" },
    { name: "Obsidian Pearl", color: "#cbd5e1", secondary: "#38bdf8" },
    { name: "Jade Dragon", color: "#10b981", secondary: "#facc15" },
    { name: "Lavender Mist", color: "#c084fc", secondary: "#60a5fa" },
    { name: "Lime Volt", color: "#a3e635", secondary: "#14f1c6" },
    { name: "Ocean Teal", color: "#0ea5e9", secondary: "#14b8a6" },
    { name: "Copper Ember", color: "#f97316", secondary: "#f43f5e" },
    { name: "Plasma Magenta", color: "#e879f9", secondary: "#14f1c6" },
  ];

  const ORBITS = [
    { id: "dual", fa: "مدار دوتایی", en: "Dual" },
    { id: "diamond", fa: "مورب نوری", en: "Tilted" },
    { id: "aurora", fa: "هاله شفق", en: "Aurora" },
    { id: "halo", fa: "هاله نرم", en: "Halo" },
    { id: "radar", fa: "رادار", en: "Radar" },
    { id: "satellite", fa: "ماهواره", en: "Satellite" },
  ];

  const MOODS = [
    { id: "idle", fa: "عادی", en: "Idle" },
    { id: "thinking", fa: "در حال فکر", en: "Thinking" },
    { id: "happy", fa: "خوشحال", en: "Happy" },
    { id: "wink", fa: "چشمک", en: "Wink" },
    { id: "wide", fa: "متعجب", en: "Wide" },
    { id: "asleep", fa: "خواب‌آلود", en: "Asleep" },
  ];

  const MODELS = [
    { name: "Gemma 3 270M QAT", repo: "unsloth/gemma-3-270m-it-qat-GGUF", quant: "Q4_K_M", sizeGb: 0.28, minRam: 2, noteFa: "فوق‌سبک برای اندروید و CPU", noteEn: "Ultra-compact for Android & CPU" },
    { name: "Qwen3 4B Instruct (Dynamic 2.0)", repo: "unsloth/Qwen3-4B-Instruct-2507-GGUF", quant: "UD-Q4_K_XL", sizeGb: 2.7, minRam: 6, noteFa: "بهترین فارسی و کدنویسی سبک", noteEn: "Best lightweight Persian & coding" },
    { name: "Qwen3 4B Thinking", repo: "unsloth/Qwen3-4B-Thinking-2507-GGUF", quant: "UD-Q4_K_XL", sizeGb: 2.8, minRam: 6, noteFa: "استدلال مرحله‌به‌مرحله در حجم کم", noteEn: "Step-by-step reasoning, compact" },
    { name: "DeepSeek R1-0528 Qwen3 8B", repo: "unsloth/DeepSeek-R1-0528-Qwen3-8B-GGUF", quant: "UD-Q4_K_XL", sizeGb: 5.2, minRam: 10, noteFa: "قدرت استدلالی بالا برای ۱۶GB RAM", noteEn: "Strong reasoning for 16 GB RAM" },
    { name: "Qwen3 30B-A3B MoE", repo: "unsloth/Qwen3-30B-A3B-Instruct-2507-GGUF", quant: "UD-Q4_K_XL", sizeGb: 18.6, minRam: 24, noteFa: "فوق‌سریع MoE برای سیستم‌های ۳۲GB+", noteEn: "Fast MoE for 32 GB+" },
    { name: "Qwen3 235B-A22B Thinking", repo: "unsloth/Qwen3-235B-A22B-Thinking-2507-GGUF", quant: "UD-IQ1_S", sizeGb: 59, minRam: 96, noteFa: "پرچم‌دار ورک‌استیشن ۹۶–۱۲۸GB", noteEn: "Flagship 96–128 GB workstation" },
  ];

  const PROVIDERS = [
    { name: "اول‌ای‌آی (AvalAI)", badge: "ایران · ریالی", url: "https://api.avalai.ir/v1", descFa: "۴۵۰+ مدل OpenAI / Anthropic / Gemini با پرداخت ریالی", descEn: "450+ models with Iranian Rial billing" },
    { name: "گپ‌جی‌پی‌تی — داخلی", badge: "ایران · ریالی", url: "https://api.gapgpt.ir/v1", descFa: "درگاه سریع داخلی با مستندات فارسی", descEn: "Domestic Iranian gateway" },
    { name: "گپ‌جی‌پی‌تی — CDN خارجی", badge: "ایران · CDN", url: "https://api.gapapi.com/v1", descFa: "مسیر بین‌المللی برای سرورهای خارج", descEn: "Global CDN mirror" },
    { name: "لیارا (Liara AI)", badge: "ایران · فضای کاری", url: "https://ai.liara.ir/api/WORKSPACE_ID/v1", descFa: "شناسه workspace را جایگزین کنید", descEn: "Replace WORKSPACE_ID" },
    { name: "متیس ای‌آی (Metis AI)", badge: "ایران · ریالی", url: "https://api.metisai.ir/api/v1/wrapper/openai_chat_completion", descFa: "درگاه ریالی (خارج: api.tapsage.com)", descEn: "Rial gateway" },
    { name: "آروان‌کلود (ArvanCloud AI)", badge: "ایران · ابری", url: "https://www.arvancloud.ir/fa/products/aiaas/api/openai", descFa: "endpoint اختصاصی پنل آروان‌کلود", descEn: "Enterprise AIaaS endpoint" },
    { name: "Hugging Face Router", badge: "جهانی · متن‌باز", url: "https://router.huggingface.co/v1", descFa: "مدل‌های متن‌باز با HF_TOKEN", descEn: "Open-weights router" },
    { name: "Unsloth Local (llama.cpp)", badge: "محلی · آفلاین", url: "http://127.0.0.1:8080/v1", descFa: "اجرای ۱۰۰٪ آفلاین GGUF", descEn: "100% offline GGUF server" },
  ];

  const I18N_EN = {
    brandSub: "by KiyaHub",
    navStudio: "Color Studio",
    navChars: "Personas",
    navServer: "Cloudflare Server",
    navUnsloth: "Local Models",
    navIran: "Iranian APIs",
    navDownload: "Download",
    navFaq: "FAQ",
    navCta: "Download",
    heroBadge: "v0.93.0 · Available on Windows · Linux · macOS · Android · Web",
    heroTitle: 'Meet <span class="text-aurora">KiyaBot</span>.<br />Your own AI team.',
    heroDesc: "Run <strong>Codex, Claude, Gemini, Grok</strong>, local <strong>Unsloth × Hugging Face</strong> models, and <strong>Iranian AI providers</strong> in one live 3D workspace. Customize every character to any color and link your phone & desktop with your own <strong>Cloudflare Relay Server</strong>. Free for personal use.",
    heroWin: "Download Desktop (v0.93.0)",
    heroStudio: "Customize 3D Colors",
    heroServer: "Build Cloudflare Server",
    meta1: "$0 Free for personal use",
    meta2: "Persian RTL + English",
    meta3: "Local-First Privacy",
    stageHint: "Move cursor or click any bot!",
    mIdle: "Idle", mThink: "Thinking", mHappy: "Happy", mWink: "Wink", mWide: "Wide", mSleep: "Asleep",
    previewEyebrow: "Interactive App Preview",
    previewTitle: "Your KiyaBot command center",
    previewDesc: "Switch providers, local models, Iranian gateways, or your Cloudflare relay — every agent keeps its context and workspace.",
    tabTeam: "Team Chat", tabUnsloth: "Local Unsloth", tabIran: "Iranian APIs", tabRelay: "Cloudflare Relay",
    studioEyebrow: "Unlimited 3D Color Studio",
    studioTitle: "Give every character any color you imagine",
    studioDesc: "Pick freeform body & orbit ring colors via color wheel, HSL sliders, Hex codes, or 18 jewel presets — Apply saves across the entire site.",
    boopBtn: "✨ Boop", randomBtn: "🎲 Random Color",
    stPrimary: "Body Color (Custom)", stSecondary: "Orbit Ring Color (Custom)",
    stHsl: "Fine-tune HSL (Every Spectrum)", stPresets: "18 Jewel Presets",
    stShape: "3D Body Silhouette", stOrbit: "Orbit Ring & Mood", stName: "Custom Name",
    applyPersona: "Apply to Character ✓", copyPersona: "Copy JSON", resetPersona: "Reset",
    charsEyebrow: "6 Smart Teammates", charsTitle: "Live 3D characters in your custom colors",
    charsDesc: "Click any character to edit its colors in the studio above or copy its system prompt.",
    featEyebrow: "What KiyaBot does", featTitle: "One app for your team of AI agents",
    featDesc: "Runs on your computer, phone, or self-hosted Cloudflare relay — no extra subscription.",
    f1Title: "Agents work as a team", f1Desc: "Each agent has its own name, instructions, and workspace. Agents hand off tasks and share files.",
    f2Title: "Use any AI plan or model", f2Desc: "Codex, Claude, Gemini, Grok, OpenCode, Iranian APIs, Ollama, LM Studio, and Unsloth Dynamic GGUF.",
    f3Title: "Stored on your device", f3Desc: "Chats, files, custom colors, and browser data stay on your machine — not on our servers.",
    f4Title: "Workflows", f4Desc: "Combine agents, models, and approval steps into reusable multi-step pipelines.",
    f5Title: "Self-hosted Cloudflare Relay", f5Desc: "Deploy your own ephemeral WebSocket relay on Cloudflare in 2 minutes to pair phone & desktop.",
    f6Title: "Switch models, keep context", f6Desc: "Jump between providers or configure backup fallbacks without losing a single message.",
    srvEyebrow: "Self-Hosted Cloudflare Server (Phone ↔ Desktop)",
    srvTitle: "Deploy your own remote server on Cloudflare in 2 minutes",
    srvDesc: "<code>apps/relay-server</code> is a zero-database Cloudflare Workers + Durable Objects WebSocket relay connecting your phone and desktop worldwide.",
    srvNameLabel: "Your Cloudflare Worker name",
    srvS1: "Sign in to Cloudflare: <code>npx wrangler login</code>",
    srvS2: "Deploy in 2 seconds with the generated command",
    srvS3: "Create a pairing code in Desktop and paste it in Mobile",
    srvCopyCmd: "Copy Deploy Command", srvCopyCfg: "Copy wrangler.jsonc", srvGuide: "Full Guide",
    srvTestLabel: "Live relay health check (/health)", srvTestBtn: "Check Server Status",
    srvPrivacy: "Zero database: only a SHA-256 room hash is held transiently to relay frames between paired devices.",
    freeEyebrow: "Free for personal use",
    fr1: "Every feature unlocked", fr2: "Runs on your own computer & phone", fr3: "Uses your own API keys or local Unsloth", fr4: "Free-tier Cloudflare relay ready",
    freeLic: "View License",
    teamEyebrow: "KiyaBot for Teams & Self-Hosters", teamTitle: "AI coworkers on your own infrastructure",
    tm1: "Always-on relay", tm1d: "Cloudflare Workers + Docker without keeping a laptop open",
    tm2: "Shared or personal rooms", tm2d: "Isolated rooms with unique pairing tokens",
    tm3: "Your own tools", tm3d: "Iranian APIs, local LLMs, MCP & webhooks",
    tm4: "Full source ownership", tm4d: "100% inspectable and customizable on GitHub",
    unslothTitle: "Hardware-Aware Local Model Picker", unslothDesc: "Select RAM & VRAM to highlight the best Unsloth Dynamic 2.0 GGUF models.",
    ramLabel: "System RAM", vramLabel: "GPU VRAM",
    iranEyebrow: "Iranian & Global Gateways", iranTitle: "Ready with Rial billing & OpenAI compatibility",
    iranDesc: "Copy any Base URL in one click and paste it into Desktop or Android.",
    dlEyebrow: "Download KiyaBot", dlTitle: "Choose your platform", dlDesc: "Desktop, standalone Android, Cloudflare relay server & web — all in one repo.",
    badgeReady: "Ready", badgeSource: "APK Source", badgeCloud: "Cloudflare Edge",
    dlWinBtn: "Download Windows", dlLinuxBtn: "Download Linux",
    dlAndroidDesc: "Standalone + custom colors + GGUF + relay", dlAndroidBtn: "Android Guide",
    dlRelayDesc: "Self-hosted server linking phone & desktop", dlRelayBtn: "Build Relay Server",
    faqEyebrow: "FAQ", faqTitle: "Short, straight answers",
    q1: "Is KiyaBot free?", a1: "Yes — $0 for personal and noncommercial use with no locked features.",
    q2: "Is the source code open?", a2: "Yes, all source code is on GitHub under PolyForm Noncommercial 1.0.0.",
    q3: "How do I customize character colors?", a3: "Use the Color Studio above on web, KiyaBot Hub settings on desktop, or the Personas tab on Android — every color hex and preset is supported.",
    q4: "How do I connect my phone to my desktop via Cloudflare?", a4: "Deploy apps/relay-server with one npx wrangler deploy command, generate a pairing code on desktop, and paste it in mobile.",
    q5: "What happens if my provider hits a limit?", a5: "Agents switch to a backup model (such as an Iranian gateway or local Unsloth) while preserving chat history.",
    q6: "Where does my data go?", a6: "All chats and keys stay local (encrypted in SecureStore on mobile). The Cloudflare relay stores zero message history.",
    q7: "Which platforms are supported?", a7: "Windows 10/11 x64, Linux x86_64 AppImage, macOS 13+ (from source), Android v2.2 standalone, and web.",
    ctaTitle: "Meet your first teammate today", ctaDesc: "Free, local-first, infinitely customizable colors, and Cloudflare-ready remote pairing.",
    footerSub: "by KiyaHub — built by AvidKiya",
  };

  let lang = "fa";
  let ram = 16;
  let vram = 8;
  let activeTab = "team";
  let heroMood = "idle";
  let overrides = loadOverrides();
  let studioTargetId = "kiya";
  let studio = buildStudioFromChar(studioTargetId);

  const faBackup = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    faBackup[el.getAttribute("data-i18n")] = el.innerHTML;
  });

  function loadOverrides() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch {
      return {};
    }
  }

  function saveOverrides() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch {}
  }

  function resolvedChar(id) {
    const base = CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];
    const ov = overrides[id] || {};
    return {
      ...base,
      name: ov.customName || base.name,
      color: ov.plushColor || base.color,
      secondary: ov.orbitSecondary || base.secondary,
      shape: ov.plushShape || base.shape,
      orbit: ov.orbitStyle || base.orbit,
    };
  }

  function buildStudioFromChar(id) {
    const c = resolvedChar(id);
    return { id: c.id, name: c.name, color: c.color, secondary: c.secondary, shape: c.shape, orbit: c.orbit, mood: "idle" };
  }

  function isValidHex(v) {
    return /^#[0-9a-fA-F]{6}$/.test((v || "").trim());
  }

  function hslToHex(h, s, l) {
    const S = s / 100;
    const L = l / 100;
    const k = (n) => (n + h / 30) % 12;
    const a = S * Math.min(L, 1 - L);
    const f = (n) => Math.round(255 * (L - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))));
    return `#${[f(0), f(8), f(4)].map((x) => x.toString(16).padStart(2, "0")).join("")}`;
  }

  function hexToHsl(hex) {
    const clean = hex.replace("#", "");
    const r = parseInt(clean.slice(0, 2), 16) / 255;
    const g = parseInt(clean.slice(2, 4), 16) / 255;
    const b = parseInt(clean.slice(4, 6), 16) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / d + 2) / 6;
      else h = ((r - g) / d + 4) / 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__kbToast);
    window.__kbToast = setTimeout(() => el.classList.remove("show"), 2000);
  }

  function copy(text, label) {
    navigator.clipboard?.writeText(text).then(
      () => showToast(label || (lang === "fa" ? "کپی شد ✓" : "Copied ✓")),
      () => showToast(text),
    );
  }

  function bindSpotlight() {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = "1";
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
        card.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
      });
    });
  }

  function syncHeroCanvases() {
    document.querySelectorAll(".hero-orbit-stage canvas[data-char-id]").forEach((cvs) => {
      const c = resolvedChar(cvs.dataset.charId);
      window.KiyaBot3D?.mount(cvs, { shape: c.shape, color: c.color, secondary: c.secondary, orbitStyle: c.orbit, mood: heroMood });
    });
  }

  function syncHslSlidersFromPrimary() {
    if (!isValidHex(studio.color)) return;
    const { h, s, l } = hexToHsl(studio.color);
    document.getElementById("hslH").value = h;
    document.getElementById("hslS").value = Math.max(15, s);
    document.getElementById("hslL").value = Math.max(28, Math.min(84, l));
    document.getElementById("hslHVal").textContent = `${h}°`;
    document.getElementById("hslSVal").textContent = `${s}%`;
    document.getElementById("hslLVal").textContent = `${l}%`;
  }

  function renderStudio() {
    const botCanvas = document.getElementById("studioBot");
    window.KiyaBot3D?.mount(botCanvas, {
      shape: studio.shape,
      color: studio.color,
      secondary: studio.secondary,
      orbitStyle: studio.orbit,
      mood: studio.mood,
    });
    const base = CHARACTERS.find((c) => c.id === studioTargetId) || CHARACTERS[0];
    document.getElementById("studioNameLabel").textContent = `${base.nameFa} · ${studio.name}`;
    document.getElementById("studioPrimaryPicker").value = studio.color;
    document.getElementById("studioPrimaryHex").value = studio.color;
    document.getElementById("studioSecondaryPicker").value = studio.secondary;
    document.getElementById("studioSecondaryHex").value = studio.secondary;
    document.getElementById("studioNameInput").value = studio.name;
    syncHslSlidersFromPrimary();

    const targetWrap = document.getElementById("studioTargetChars");
    targetWrap.innerHTML = CHARACTERS.map((c) => {
      const rc = resolvedChar(c.id);
      return `<button class="chip ${c.id === studioTargetId ? "active" : ""}" data-target="${c.id}" type="button" style="border-color:${rc.color}66">${lang === "fa" ? c.nameFa : rc.name}</button>`;
    }).join("");
    targetWrap.querySelectorAll(".chip").forEach((b) =>
      b.addEventListener("click", () => {
        studioTargetId = b.dataset.target;
        studio = buildStudioFromChar(studioTargetId);
        renderStudio();
      }),
    );

    const colorsWrap = document.getElementById("studioColors");
    colorsWrap.innerHTML = SWATCHES.map(
      (sw) => `<button class="swatch ${sw.color.toLowerCase() === studio.color.toLowerCase() ? "active" : ""}" title="${sw.name}" style="background: linear-gradient(135deg, ${sw.color}, ${sw.secondary}); --swatch-glow:${sw.color}" data-c="${sw.color}" data-s="${sw.secondary}" type="button" aria-label="${sw.name}"></button>`,
    ).join("");
    colorsWrap.querySelectorAll(".swatch").forEach((btn) =>
      btn.addEventListener("click", () => {
        studio.color = btn.dataset.c;
        studio.secondary = btn.dataset.s;
        renderStudio();
      }),
    );

    const shapesWrap = document.getElementById("studioShapes");
    shapesWrap.innerHTML = SHAPES.map(
      (s) => `<button class="chip ${s.id === studio.shape ? "active" : ""}" data-shape="${s.id}" type="button">${lang === "fa" ? s.fa : s.en}</button>`,
    ).join("");
    shapesWrap.querySelectorAll(".chip").forEach((btn) =>
      btn.addEventListener("click", () => {
        studio.shape = btn.dataset.shape;
        renderStudio();
      }),
    );

    const orbitsWrap = document.getElementById("studioOrbits");
    orbitsWrap.innerHTML = ORBITS.map(
      (o) => `<button class="chip ${o.id === studio.orbit ? "active" : ""}" data-orbit="${o.id}" type="button">${lang === "fa" ? o.fa : o.en}</button>`,
    ).join("");
    orbitsWrap.querySelectorAll(".chip").forEach((btn) =>
      btn.addEventListener("click", () => {
        studio.orbit = btn.dataset.orbit;
        renderStudio();
      }),
    );

    const moodsWrap = document.getElementById("studioMoods");
    moodsWrap.innerHTML = MOODS.map(
      (m) => `<button class="chip ${m.id === studio.mood ? "active" : ""}" data-mood="${m.id}" type="button">${lang === "fa" ? m.fa : m.en}</button>`,
    ).join("");
    moodsWrap.querySelectorAll(".chip").forEach((btn) =>
      btn.addEventListener("click", () => {
        studio.mood = btn.dataset.mood;
        renderStudio();
      }),
    );
  }

  function renderCharacters() {
    const grid = document.getElementById("charactersGrid");
    grid.innerHTML = CHARACTERS.map((base) => {
      const c = resolvedChar(base.id);
      return `
      <article class="glass-card spotlight-card char-card" style="--card-glow: ${c.color}40" data-id="${base.id}">
        <div class="char-stage">
          <canvas class="char-canvas" data-kiyabot-3d data-shape="${c.shape}" data-color="${c.color}" data-secondary="${c.secondary}" data-orbit="${c.orbit}" data-mood="${heroMood}" width="152" height="152" aria-label="${c.name}"></canvas>
        </div>
        <h3 class="char-name">${lang === "fa" ? `${base.nameFa} (${c.name})` : c.name}</h3>
        <span class="char-role" style="color:${c.color};border-color:${c.color}55">${lang === "fa" ? base.roleFa : base.role}</span>
        <p class="char-desc">${lang === "fa" ? base.descFa : base.desc}</p>
        <div class="hero-ctas" style="margin:4px 0 0;gap:6px">
          <button class="btn btn-glass btn-sm" data-edit="${base.id}" type="button">${lang === "fa" ? "🎨 رنگ شخصی" : "🎨 Customize"}</button>
          <button class="btn btn-ghost btn-sm" data-prompt="${base.prompt}" type="button">${lang === "fa" ? "کپی پرامپت" : "Copy prompt"}</button>
        </div>
      </article>`;
    }).join("");

    window.KiyaBot3D?.mountAll(grid);
    bindSpotlight();
    grid.querySelectorAll("[data-edit]").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        studioTargetId = btn.dataset.edit;
        studio = buildStudioFromChar(studioTargetId);
        renderStudio();
        document.getElementById("studio").scrollIntoView({ behavior: "smooth" });
      }),
    );
    grid.querySelectorAll("[data-prompt]").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        copy(btn.dataset.prompt, lang === "fa" ? "پرامپت شخصیت کپی شد ✨" : "Prompt copied ✨");
      }),
    );
  }

  function renderMockSidebar() {
    const sb = document.getElementById("mockSidebar");
    sb.innerHTML = CHARACTERS.map((base, i) => {
      const c = resolvedChar(base.id);
      return `
      <div class="mock-agent ${i === 0 ? "active" : ""}" data-char="${base.id}">
        <canvas data-kiyabot-3d data-shape="${c.shape}" data-color="${c.color}" data-secondary="${c.secondary}" data-orbit="${c.orbit}" data-mood="${i === 0 ? "thinking" : "idle"}" width="48" height="48"></canvas>
        <div><strong>${lang === "fa" ? base.nameFa : c.name}</strong><span>${lang === "fa" ? base.roleFa : base.role}</span></div>
      </div>`;
    }).join("");
    window.KiyaBot3D?.mountAll(sb);
    sb.querySelectorAll(".mock-agent").forEach((row) =>
      row.addEventListener("click", () => {
        sb.querySelectorAll(".mock-agent").forEach((r) => r.classList.remove("active"));
        row.classList.add("active");
        window.KiyaBot3D?.registry.get(row.querySelector("canvas"))?.boop();
      }),
    );
  }

  function renderPreview() {
    const target = document.getElementById("mockChatContent");
    if (activeTab === "team") {
      target.innerHTML = lang === "fa"
        ? `<div class="bubble user"><strong>شما:</strong> رنگ «کیا» رو دلخواه کن، سرور ریموت کلادفلر رو راه بنداز و گوشی‌مو وصل کن!</div>
           <div class="bubble agent"><strong>کیا:</strong> انجام شد! رنگ شخصی روی دسکتاپ، وب و موبایل ذخیره شد و سرور رله‌ی کلادفلر آماده‌ی اتصال <code>wss://</code> است.</div>`
        : `<div class="bubble user"><strong>You:</strong> Set custom colors for Kiya and pair my phone over my own Cloudflare relay!</div>
           <div class="bubble agent"><strong>Kiya:</strong> Done! Custom palette synced everywhere and your ephemeral <code>wss://</code> relay is online.</div>`;
    } else if (activeTab === "unsloth") {
      target.innerHTML = lang === "fa"
        ? `<div class="bubble user"><strong>تشخیص سخت‌افزار:</strong> ${ram}GB RAM · ${vram}GB VRAM</div>
           <div class="bubble agent"><code>ollama run hf.co/unsloth/Qwen3-4B-Instruct-2507-GGUF:UD-Q4_K_XL</code></div>`
        : `<div class="bubble user"><strong>Hardware Probe:</strong> ${ram}GB RAM · ${vram}GB VRAM</div>
           <div class="bubble agent"><code>ollama run hf.co/unsloth/Qwen3-4B-Instruct-2507-GGUF:UD-Q4_K_XL</code></div>`;
    } else if (activeTab === "iran") {
      target.innerHTML = lang === "fa"
        ? `<div class="bubble user"><strong>درگاه ایرانی:</strong> AvalAI / GapGPT / Liara / Metis</div>
           <div class="bubble agent"><code>https://api.avalai.ir/v1</code> — سازگار کامل با OpenAI و پرداخت ریالی.</div>`
        : `<div class="bubble user"><strong>Iranian Gateway:</strong> AvalAI / GapGPT / Liara / Metis</div>
           <div class="bubble agent"><code>https://api.avalai.ir/v1</code> — OpenAI-compatible with Rial billing.</div>`;
    } else {
      target.innerHTML = lang === "fa"
        ? `<div class="bubble user"><strong>سرور ریموت کلادفلر:</strong> <code>POST /api/pair</code></div>
           <div class="bubble agent">اتاق امن ساخته شد ✓ <code>kiyabot://pair?relay=https://my-kiyabot-relay.workers.dev&room=kb_9x2a</code></div>`
        : `<div class="bubble user"><strong>Cloudflare Relay:</strong> <code>POST /api/pair</code></div>
           <div class="bubble agent">Room paired ✓ <code>kiyabot://pair?relay=https://my-kiyabot-relay.workers.dev&room=kb_9x2a</code></div>`;
    }
  }

  function renderModels() {
    const ramRow = document.getElementById("ramChips");
    ramRow.innerHTML = [8, 16, 32, 64, 128].map((val) => `<button class="chip ${ram === val ? "active" : ""}" data-ram="${val}" type="button">${val} GB</button>`).join("");
    ramRow.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => { ram = Number(b.dataset.ram); renderModels(); renderPreview(); }));

    const vramRow = document.getElementById("vramChips");
    vramRow.innerHTML = [0, 4, 8, 16, 24].map((val) => `<button class="chip ${vram === val ? "active" : ""}" data-vram="${val}" type="button">${val === 0 ? (lang === "fa" ? "فقط CPU" : "CPU only") : `${val} GB`}</button>`).join("");
    vramRow.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => { vram = Number(b.dataset.vram); renderModels(); renderPreview(); }));

    const effective = Math.max(ram, vram * 1.4);
    const grid = document.getElementById("modelsGrid");
    grid.innerHTML = MODELS.map((m) => {
      const fit = effective >= m.minRam;
      const cmd = `ollama run hf.co/${m.repo}:${m.quant}`;
      return `<article class="model-card ${fit ? "fit" : ""}">
        <div class="card-head"><h3>${m.name}</h3><span class="badge ${fit ? "badge-ok" : "badge-warn"}">${fit ? (lang === "fa" ? "مناسب" : "Fits") : `${m.minRam}GB+`}</span></div>
        <p class="card-note">${lang === "fa" ? m.noteFa : m.noteEn} · ${m.sizeGb} GB</p>
        <div class="code-box">${cmd}</div>
        <button class="btn btn-glass btn-sm" data-copy="${cmd}" type="button">${lang === "fa" ? "کپی دستور" : "Copy"}</button>
      </article>`;
    }).join("");
    grid.querySelectorAll("[data-copy]").forEach((btn) => btn.addEventListener("click", () => copy(btn.dataset.copy)));
  }

  function renderProviders() {
    const grid = document.getElementById("providersGrid");
    grid.innerHTML = PROVIDERS.map(
      (p) => `<article class="provider-card">
        <div class="card-head"><h3>${p.name}</h3><span class="badge badge-ok">${p.badge}</span></div>
        <p class="card-note">${lang === "fa" ? p.descFa : p.descEn}</p>
        <div class="code-box">${p.url}</div>
        <button class="btn btn-outline btn-sm" data-copy="${p.url}" type="button">${lang === "fa" ? "کپی Base URL" : "Copy Base URL"}</button>
      </article>`,
    ).join("");
    grid.querySelectorAll("[data-copy]").forEach((btn) => btn.addEventListener("click", () => copy(btn.dataset.copy)));
  }

  function toggleLang() {
    lang = lang === "fa" ? "en" : "fa";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.getElementById("langToggle").textContent = lang === "fa" ? "EN" : "فا";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      el.innerHTML = lang === "fa" ? faBackup[k] : I18N_EN[k] || faBackup[k];
    });
    renderStudio();
    renderCharacters();
    renderMockSidebar();
    renderPreview();
    renderModels();
    renderProviders();
  }

  // Color wheel, Hex & HSL studio controls
  document.getElementById("studioPrimaryPicker").addEventListener("input", (e) => {
    studio.color = e.target.value;
    renderStudio();
  });
  document.getElementById("studioPrimaryHex").addEventListener("input", (e) => {
    if (isValidHex(e.target.value)) {
      studio.color = e.target.value;
      renderStudio();
    }
  });
  document.getElementById("studioSecondaryPicker").addEventListener("input", (e) => {
    studio.secondary = e.target.value;
    renderStudio();
  });
  document.getElementById("studioSecondaryHex").addEventListener("input", (e) => {
    if (isValidHex(e.target.value)) {
      studio.secondary = e.target.value;
      renderStudio();
    }
  });
  ["hslH", "hslS", "hslL"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      const h = Number(document.getElementById("hslH").value);
      const s = Number(document.getElementById("hslS").value);
      const l = Number(document.getElementById("hslL").value);
      studio.color = hslToHex(h, s, l);
      document.getElementById("hslHVal").textContent = `${h}°`;
      document.getElementById("hslSVal").textContent = `${s}%`;
      document.getElementById("hslLVal").textContent = `${l}%`;
      document.getElementById("studioPrimaryPicker").value = studio.color;
      document.getElementById("studioPrimaryHex").value = studio.color;
      window.KiyaBot3D?.mount(document.getElementById("studioBot"), {
        shape: studio.shape, color: studio.color, secondary: studio.secondary, orbitStyle: studio.orbit, mood: studio.mood,
      });
    });
  });

  document.getElementById("studioNameInput").addEventListener("input", (e) => {
    studio.name = e.target.value;
    document.getElementById("studioNameLabel").textContent = studio.name || "KiyaBot";
  });
  document.getElementById("studioBoopBtn").addEventListener("click", () => {
    window.KiyaBot3D?.registry.get(document.getElementById("studioBot"))?.boop();
  });
  document.getElementById("studioRandomBtn").addEventListener("click", () => {
    const h1 = Math.floor(Math.random() * 360);
    const h2 = (h1 + 45 + Math.floor(Math.random() * 140)) % 360;
    studio.color = hslToHex(h1, 86, 58);
    studio.secondary = hslToHex(h2, 88, 62);
    studio.shape = SHAPES[Math.floor(Math.random() * SHAPES.length)].id;
    studio.orbit = ORBITS[Math.floor(Math.random() * ORBITS.length)].id;
    renderStudio();
    window.KiyaBot3D?.registry.get(document.getElementById("studioBot"))?.boop();
  });
  document.getElementById("studioApplyBtn").addEventListener("click", () => {
    overrides[studioTargetId] = {
      plushColor: studio.color,
      orbitSecondary: studio.secondary,
      plushShape: studio.shape,
      orbitStyle: studio.orbit,
      customName: studio.name.trim() || undefined,
    };
    saveOverrides();
    syncHeroCanvases();
    renderCharacters();
    renderMockSidebar();
    showToast(lang === "fa" ? "رنگ شخصی روی شخصیت اعمال و ذخیره شد ✨" : "Custom palette saved & applied ✨");
  });
  document.getElementById("studioCopyBtn").addEventListener("click", () => {
    copy(JSON.stringify(studio, null, 2), lang === "fa" ? "مشخصات JSON کپی شد ✓" : "JSON copied ✓");
  });
  document.getElementById("studioResetBtn").addEventListener("click", () => {
    delete overrides[studioTargetId];
    saveOverrides();
    studio = buildStudioFromChar(studioTargetId);
    renderStudio();
    syncHeroCanvases();
    renderCharacters();
    renderMockSidebar();
    showToast(lang === "fa" ? "به رنگ پیش‌فرض برگشت" : "Reset to default");
  });

  // Cloudflare Relay Builder
  const workerInput = document.getElementById("relayWorkerName");
  function relayWorkerSlug() {
    return (workerInput.value || "my-kiyabot-relay").toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || "my-kiyabot-relay";
  }
  function syncRelaySnippet() {
    const slug = relayWorkerSlug();
    document.getElementById("relayCmdBox").textContent = `npx wrangler deploy --config apps/relay-server/wrangler.jsonc --name ${slug}`;
  }
  workerInput.addEventListener("input", syncRelaySnippet);
  document.getElementById("copyRelayCmd").addEventListener("click", () => copy(document.getElementById("relayCmdBox").textContent));
  document.getElementById("copyRelayConfig").addEventListener("click", () => {
    const cfg = JSON.stringify({
      name: relayWorkerSlug(),
      main: "src/index.ts",
      compatibility_date: "2026-12-01",
      workers_dev: true,
      durable_objects: { bindings: [{ name: "RELAY_ROOMS", class_name: "RelayRoom" }] },
      migrations: [{ tag: "v1", new_sqlite_classes: ["RelayRoom"] }],
    }, null, 2);
    copy(cfg, lang === "fa" ? "فایل wrangler.jsonc کپی شد ✓" : "wrangler.jsonc copied ✓");
  });
  document.getElementById("relayTestBtn").addEventListener("click", async () => {
    const base = document.getElementById("relayTestUrl").value.trim().replace(/\/+$/, "");
    const out = document.getElementById("relayTestResult");
    if (!base.startsWith("http")) {
      out.textContent = "Please enter an https://*.workers.dev URL";
      return;
    }
    out.textContent = `GET ${base}/health → checking...`;
    try {
      const res = await fetch(`${base}/health`);
      const text = await res.text();
      out.textContent = `HTTP ${res.status} → ${text}`;
    } catch (err) {
      out.textContent = `ERROR → ${err instanceof Error ? err.message : "Failed to reach server"}`;
    }
  });

  // Hero mood bar & Mock tabs & language
  document.querySelectorAll(".mood-bar .mood-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".mood-bar .mood-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      heroMood = pill.dataset.mood;
      window.KiyaBot3D?.setGlobalMood(heroMood, document.querySelector(".hero-orbit-stage"));
      window.KiyaBot3D?.setGlobalMood(heroMood, document.getElementById("charactersGrid"));
    });
  });
  document.querySelectorAll(".mock-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".mock-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      activeTab = tab.dataset.tab;
      renderPreview();
    });
  });
  document.getElementById("langToggle").addEventListener("click", toggleLang);

  // Boot
  window.KiyaBot3D?.initStarfield(document.getElementById("starfield"));
  syncHeroCanvases();
  renderStudio();
  renderCharacters();
  renderMockSidebar();
  renderPreview();
  renderModels();
  renderProviders();
  syncRelaySnippet();
  bindSpotlight();
})();
