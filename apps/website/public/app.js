(() => {
  const CHARACTERS = [
    {
      id: "kiya",
      name: "Kiya",
      nameFa: "کیا",
      role: "Chief Orchestrator",
      roleFa: "فرمانده‌ی مداری",
      shape: "squircle",
      color: "#14f1c6",
      secondary: "#00d4ff",
      orbit: "dual",
      desc: "Coordinates your AI team, turns ambitious goals into clear plans, and ships results.",
      descFa: "تیم زنده‌ی ایجنت‌ها را هماهنگ می‌کند، هدف‌های بزرگ را به گام‌های دقیق می‌شکند و کار را به نتیجه می‌رساند.",
      prompt: "You are Kiya, the Chief Orchestrator of KiyaBot by KiyaHub.",
    },
    {
      id: "nova",
      name: "Nova",
      nameFa: "نووا",
      role: "Principal Engineer",
      roleFa: "معمار کد",
      shape: "hexagone",
      color: "#00d4ff",
      secondary: "#6366f1",
      orbit: "diamond",
      desc: "Architects clean systems, hunts tough bugs, and ships production-grade code.",
      descFa: "معماری تمیز طراحی می‌کند، باگ‌های پیچیده را شکار می‌کند و کد آماده تولید می‌نویسد.",
      prompt: "You are Nova, the Principal Software Engineer of KiyaBot by KiyaHub.",
    },
    {
      id: "sayeh",
      name: "Sayeh",
      nameFa: "سایه",
      role: "Deep Researcher",
      roleFa: "تحلیلگر عمیق",
      shape: "galet",
      color: "#9b7bff",
      secondary: "#e879f9",
      orbit: "aurora",
      desc: "Turns dense papers, docs, and markets into crisp, grounded briefings.",
      descFa: "مقالات، اسناد و بازارها را به گزارش‌های شفاف، دقیق و قابل استناد تبدیل می‌کند.",
      prompt: "You are Sayeh, the Deep Research Analyst of KiyaBot by KiyaHub.",
    },
    {
      id: "artin",
      name: "Artin",
      nameFa: "آرتین",
      role: "Creative Director",
      roleFa: "طراح و نویسنده",
      shape: "nuage",
      color: "#f472b6",
      secondary: "#fbbf24",
      orbit: "dual",
      desc: "Crafts bold brand voices, glass-grade UI concepts, and polished Persian copy.",
      descFa: "لحن برند، ایده‌های UI/UX مدرن و داستان‌نویسی فارسی حرفه‌ای خلق می‌کند.",
      prompt: "You are Artin, the Creative Director of KiyaBot by KiyaHub.",
    },
    {
      id: "radar",
      name: "Radar",
      nameFa: "رادار",
      role: "Security & QA Sentinel",
      roleFa: "امنیت و کنترل کیفیت",
      shape: "losange",
      color: "#fbbf24",
      secondary: "#fb7185",
      orbit: "radar",
      desc: "Audits edge cases, leaks, and regressions before anything ships.",
      descFa: "پیش از انتشار، آسیب‌پذیری‌ها، نشت داده و حالت‌های مرزی را با دقت رادار کشف می‌کند.",
      prompt: "You are Radar, the Security & QA Sentinel of KiyaBot by KiyaHub.",
    },
    {
      id: "soroush",
      name: "Soroush",
      nameFa: "سروش",
      role: "Automation & Ops",
      roleFa: "خودکارسازی و مدل محلی",
      shape: "capsule",
      color: "#34d399",
      secondary: "#00d4ff",
      orbit: "satellite",
      desc: "Builds Cloudflare pipelines, CI/CD, and offline Unsloth / Ollama runners.",
      descFa: "استقرار کلادفلر، پایپ‌لاین‌های خودکار و اجرای مدل‌های محلی Unsloth را راه‌اندازی می‌کند.",
      prompt: "You are Soroush, the Automation & Local AI Ops Architect of KiyaBot by KiyaHub.",
    },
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
  ];

  const ORBITS = [
    { id: "dual", fa: "مدار دوتایی", en: "Dual Ring" },
    { id: "diamond", fa: "مورب نوری", en: "Tilted" },
    { id: "aurora", fa: "هاله‌ی شفق", en: "Aurora" },
    { id: "radar", fa: "رادار خط‌چین", en: "Radar" },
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
    { name: "Gemma 3 270M QAT", repo: "unsloth/gemma-3-270m-it-qat-GGUF", quant: "Q4_K_M", sizeGb: 0.28, minRam: 2, recRam: 4, noteFa: "فوق‌سبک و عالی برای گوشی‌های اندرویدی و CPU", noteEn: "Ultra-compact for Android phones & CPUs" },
    { name: "Qwen3 4B Instruct (Dynamic 2.0)", repo: "unsloth/Qwen3-4B-Instruct-2507-GGUF", quant: "UD-Q4_K_XL", sizeGb: 2.7, minRam: 6, recRam: 8, noteFa: "بهترین گزینه‌ی سبک با فارسی قوی و کدنویسی سریع", noteEn: "Best all-round lightweight model for Persian & code" },
    { name: "Qwen3 4B Thinking", repo: "unsloth/Qwen3-4B-Thinking-2507-GGUF", quant: "UD-Q4_K_XL", sizeGb: 2.8, minRam: 6, recRam: 8, noteFa: "استدلال مرحله‌به‌مرحله در حجم بسیار پایین", noteEn: "Step-by-step reasoning in a compact footprint" },
    { name: "DeepSeek R1-0528 Qwen3 8B", repo: "unsloth/DeepSeek-R1-0528-Qwen3-8B-GGUF", quant: "UD-Q4_K_XL", sizeGb: 5.2, minRam: 10, recRam: 16, noteFa: "قدرت استدلالی بالا برای لپ‌تاپ ۱۶GB یا گرافیک ۸GB", noteEn: "Strong distilled reasoning for 16 GB RAM / 8 GB GPU" },
    { name: "Qwen3 30B-A3B MoE", repo: "unsloth/Qwen3-30B-A3B-Instruct-2507-GGUF", quant: "UD-Q4_K_XL", sizeGb: 18.6, minRam: 24, recRam: 32, noteFa: "فوق‌سریع MoE برای کدنویسی حرفه‌ای و سیستم‌های ۳۲GB", noteEn: "Fast MoE coding model for 32 GB+" },
    { name: "Qwen3 235B-A22B Thinking", repo: "unsloth/Qwen3-235B-A22B-Thinking-2507-GGUF", quant: "UD-IQ1_S", sizeGb: 59, minRam: 96, recRam: 128, noteFa: "پرچم‌دار استدلالی برای ورک‌استیشن‌های ۹۶ تا ۱۲۸GB", noteEn: "Flagship reasoning giant for 96–128 GB workstations" },
  ];

  const PROVIDERS = [
    { name: "اول‌ای‌آی (AvalAI)", badge: "ایران · ریالی", url: "https://api.avalai.ir/v1", descFa: "۴۵۰+ مدل OpenAI / Anthropic / Gemini با پرداخت ریالی", descEn: "450+ models with Iranian Rial billing" },
    { name: "گپ‌جی‌پی‌تی — داخلی", badge: "ایران · ریالی", url: "https://api.gapgpt.ir/v1", descFa: "درگاه سریع داخلی با مستندات فارسی", descEn: "Domestic Iranian gateway with Persian docs" },
    { name: "گپ‌جی‌پی‌تی — CDN خارجی", badge: "ایران · CDN", url: "https://api.gapapi.com/v1", descFa: "مسیر بین‌المللی برای سرورهای خارج از ایران", descEn: "Global CDN mirror for servers outside Iran" },
    { name: "لیارا (Liara AI)", badge: "ایران · فضای کاری", url: "https://ai.liara.ir/api/WORKSPACE_ID/v1", descFa: "پلتفرم ابری ایرانی؛ شناسه workspace را جایگزین کنید", descEn: "Replace WORKSPACE_ID with your Liara workspace ID" },
    { name: "متیس ای‌آی (Metis AI)", badge: "ایران · ریالی", url: "https://api.metisai.ir/api/v1/wrapper/openai_chat_completion", descFa: "درگاه ریالی (از خارج: api.tapsage.com)", descEn: "Rial gateway (global host: api.tapsage.com)" },
    { name: "آروان‌کلود (ArvanCloud AI)", badge: "ایران · ابری", url: "https://www.arvancloud.ir/fa/products/aiaas/api/openai", descFa: "آدرس اختصاصی فضای کاری از پنل آروان‌کلود", descEn: "Enterprise AIaaS — copy endpoint from panel" },
    { name: "Hugging Face Router", badge: "جهانی · متن‌باز", url: "https://router.huggingface.co/v1", descFa: "اجرای ابری مدل‌های متن‌باز با HF_TOKEN", descEn: "Serverless open-weights models with HF_TOKEN" },
    { name: "Unsloth Local (llama.cpp)", badge: "محلی · آفلاین", url: "http://127.0.0.1:8080/v1", descFa: "اجرای ۱۰۰٪ آفلاین مدل‌های GGUF روی سیستم شما", descEn: "100% offline GGUF inference on your machine" },
  ];

  const I18N_EN = {
    brandSub: "by KiyaHub",
    navStudio: "3D Studio",
    navChars: "Live Squad",
    navPreview: "Preview",
    navUnsloth: "Local Models",
    navIran: "Iranian APIs",
    navDownload: "Download",
    navCta: "Download",
    heroBadge: "v0.92.0 · Live 3D Orbital Squad · Free & Local-First",
    heroTitle: 'Your live 3D AI team,<br /><span class="text-aurora">on your own machine & phone.</span>',
    heroDesc:
      "<strong>KiyaBot</strong> by <strong>KiyaHub</strong> introduces <strong>Obsidian Nova Glass</strong>: 6 soft-body live 3D characters that track your cursor, blink, wink, and orbit around <strong>Unsloth × Hugging Face</strong>, <strong>Iranian AI providers</strong>, and standalone Android.",
    heroWin: "Download Desktop (v0.92.0)",
    heroStudio: "Build Your 3D Bot",
    heroUnsloth: "Pick a Local Model",
    meta1: "Windows · Linux · macOS · Android · Web",
    meta2: "Persian RTL + English",
    meta3: "Local-First Privacy",
    stageHint: "Move your cursor or click any bot!",
    mIdle: "Idle",
    mThink: "Thinking",
    mHappy: "Happy",
    mWink: "Wink",
    mWide: "Wide",
    mSleep: "Asleep",
    studioEyebrow: "Interactive 3D Studio",
    studioTitle: "Design your own personalized KiyaBot",
    studioDesc: "Swap body silhouette, jewel palette, orbital ring style, and live mood in real time at 60 FPS.",
    boopBtn: "✨ Boop!",
    stShape: "3D Body Silhouette",
    stColor: "Jewel Palette",
    stOrbit: "Orbital Ring Style",
    stMood: "Expression / Mood",
    stName: "Character Name",
    copyPersona: "Copy Spec",
    charsEyebrow: "Live 3D Personas",
    charsTitle: "6 breathing, tracking, interactive agents",
    charsDesc: "Zero static portraits — every bot breathes, blinks, follows your cursor, and bursts with particles when clicked.",
    previewEyebrow: "Interactive Preview",
    previewTitle: "Obsidian Nova Glass Command Center",
    previewDesc: "Switch tabs to preview your live 3D KiyaBot squad in action.",
    tabTeam: "Team Chat",
    tabUnsloth: "Local Unsloth",
    tabIran: "Iranian APIs",
    featEyebrow: "Capabilities",
    featTitle: "Everything you need for serious AI work",
    f1Title: "Live 3D Character Engine",
    f1Desc: "Soft-body PlushBot on desktop, zero-dep 60 FPS Canvas 3D renderer on web, and animated KiyaOrb3D on Android.",
    f2Title: "Unsloth × Hugging Face",
    f2Desc: "Automatically recommends Dynamic 2.0 GGUF models that fit your exact RAM & GPU VRAM.",
    f3Title: "Built for Iranian devs",
    f3Desc: "One-click presets for AvalAI, GapGPT, Liara AI, Metis AI, and ArvanCloud AI with full RTL Persian.",
    f4Title: "True Local-First",
    f4Desc: "Conversations, files, and API keys stay locally on your device — no forced cloud account.",
    f5Title: "Standalone Android",
    f5Desc: "Native animated 3D orbs, direct streaming APIs, and local GGUF model download manager.",
    f6Title: "Instant model switching",
    f6Desc: "Jump between Claude, Codex, Gemini, Grok, Iranian gateways, and local Unsloth models without losing context.",
    unslothTitle: "Hardware-Aware Local Model Picker",
    unslothDesc: "Select your RAM and VRAM to highlight the best Unsloth Dynamic GGUF models and copy the exact launch command.",
    ramLabel: "System RAM",
    vramLabel: "GPU VRAM",
    iranEyebrow: "Iranian & Global Gateways",
    iranTitle: "Ready with Rial billing & OpenAI compatibility",
    iranDesc: "Copy any official Base URL in one click and paste it straight into KiyaBot desktop or mobile.",
    dlEyebrow: "Download KiyaBot",
    dlTitle: "Every platform · Free for personal use",
    dlDesc: "No extra subscription lock-in. Bring your API key, plan, or local Unsloth model.",
    badgeReady: "Ready to Download",
    badgeSource: "Source Ready to Compile",
    badgeCloud: "Cloudflare Live",
    dlWinBtn: "Download for Windows",
    dlLinuxBtn: "Download Linux AppImage",
    dlAndroidDesc: "Live 3D orbs + GGUF + Iranian gateways",
    dlAndroidBtn: "Android Compile Guide",
    dlWebDesc: "Full monorepo, docs & auto Cloudflare deploy",
    dlWebBtn: "View on GitHub",
    faqEyebrow: "FAQ",
    faqTitle: "Short, straight answers",
    q1: "Is KiyaBot free?",
    a1: "Yes — free for personal and noncommercial use under PolyForm Noncommercial 1.0.0 with no locked features.",
    q2: "How do the new live 3D characters work?",
    a2: "Desktop uses the live PlushBot engine inside KiyaBot orbital halos; web uses our zero-dep 60 FPS kiyabot-3d.js Canvas engine; Android uses animated KiyaOrb3D.",
    q3: "How do I run a local Unsloth model?",
    a3: "Pick your RAM and VRAM above, copy the Ollama or llama-server command, and connect KiyaBot to the local endpoint.",
    q4: "Is the mobile app only a desktop remote?",
    a4: "No! KiyaBot Mobile v2.1 ships a full Standalone Mode with animated 3D orbs and direct AvalAI, GapGPT, Liara, Metis, OpenRouter, Hugging Face, and local model chat.",
    footerSub: "by KiyaHub — built by AvidKiya",
  };

  let lang = "fa";
  let ram = 16;
  let vram = 8;
  let activeTab = "team";
  let heroMood = "idle";
  const studio = {
    shape: "squircle",
    color: "#14f1c6",
    secondary: "#00d4ff",
    orbit: "dual",
    mood: "idle",
    name: "Kiya · کیا",
  };

  const faBackup = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    faBackup[el.getAttribute("data-i18n")] = el.innerHTML;
  });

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

  function renderStudio() {
    const botCanvas = document.getElementById("studioBot");
    const inst = window.KiyaBot3D?.mount(botCanvas, {
      shape: studio.shape,
      color: studio.color,
      secondary: studio.secondary,
      orbitStyle: studio.orbit,
      mood: studio.mood,
    });
    if (inst) {
      inst.updateConfig({
        shape: studio.shape,
        color: studio.color,
        secondary: studio.secondary,
        orbitStyle: studio.orbit,
        mood: studio.mood,
      });
    }
    document.getElementById("studioNameLabel").textContent = studio.name || "KiyaBot";

    const shapesWrap = document.getElementById("studioShapes");
    shapesWrap.innerHTML = SHAPES.map(
      (s) =>
        `<button class="chip ${s.id === studio.shape ? "active" : ""}" data-shape="${s.id}" type="button">${
          lang === "fa" ? s.fa : s.en
        }</button>`,
    ).join("");
    shapesWrap.querySelectorAll(".chip").forEach((btn) =>
      btn.addEventListener("click", () => {
        studio.shape = btn.dataset.shape;
        renderStudio();
      }),
    );

    const colorsWrap = document.getElementById("studioColors");
    colorsWrap.innerHTML = SWATCHES.map(
      (sw) =>
        `<button class="swatch ${sw.color === studio.color ? "active" : ""}" title="${sw.name}" style="background: linear-gradient(135deg, ${sw.color}, ${sw.secondary}); --swatch-glow: ${sw.color};" data-c="${sw.color}" data-s="${sw.secondary}" type="button" aria-label="${sw.name}"></button>`,
    ).join("");
    colorsWrap.querySelectorAll(".swatch").forEach((btn) =>
      btn.addEventListener("click", () => {
        studio.color = btn.dataset.c;
        studio.secondary = btn.dataset.s;
        renderStudio();
      }),
    );

    const orbitsWrap = document.getElementById("studioOrbits");
    orbitsWrap.innerHTML = ORBITS.map(
      (o) =>
        `<button class="chip ${o.id === studio.orbit ? "active" : ""}" data-orbit="${o.id}" type="button">${
          lang === "fa" ? o.fa : o.en
        }</button>`,
    ).join("");
    orbitsWrap.querySelectorAll(".chip").forEach((btn) =>
      btn.addEventListener("click", () => {
        studio.orbit = btn.dataset.orbit;
        renderStudio();
      }),
    );

    const moodsWrap = document.getElementById("studioMoods");
    moodsWrap.innerHTML = MOODS.map(
      (m) =>
        `<button class="chip ${m.id === studio.mood ? "active" : ""}" data-mood="${m.id}" type="button">${
          lang === "fa" ? m.fa : m.en
        }</button>`,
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
    grid.innerHTML = CHARACTERS.map(
      (c) => `
      <article class="glass-card spotlight-card char-card" style="--card-glow: ${c.color}40" data-prompt="${c.prompt}">
        <div class="char-stage">
          <canvas
            class="char-canvas"
            data-kiyabot-3d
            data-shape="${c.shape}"
            data-color="${c.color}"
            data-secondary="${c.secondary}"
            data-orbit="${c.orbit}"
            data-mood="${heroMood}"
            width="152"
            height="152"
            aria-label="${c.name}"
          ></canvas>
        </div>
        <h3 class="char-name">${lang === "fa" ? `${c.nameFa} (${c.name})` : c.name}</h3>
        <span class="char-role" style="color: ${c.color}; border-color: ${c.color}55">${
          lang === "fa" ? c.roleFa : c.role
        }</span>
        <p class="char-desc">${lang === "fa" ? c.descFa : c.desc}</p>
        <span class="char-copy-hint">${lang === "fa" ? "کلیک = انفجار ذرات + کپی پرامپت" : "Click = Boop + copy prompt"}</span>
      </article>`,
    ).join("");

    window.KiyaBot3D?.mountAll(grid);
    bindSpotlight();
    grid.querySelectorAll(".char-card").forEach((card) => {
      card.addEventListener("click", () => {
        const cvs = card.querySelector("canvas");
        window.KiyaBot3D?.registry.get(cvs)?.boop();
        copy(card.dataset.prompt, lang === "fa" ? "پرامپت شخصیت کپی شد ✨" : "Character prompt copied ✨");
      });
    });
  }

  function renderMockSidebar() {
    const sb = document.getElementById("mockSidebar");
    sb.innerHTML = CHARACTERS.map(
      (c, i) => `
      <div class="mock-agent ${i === 0 ? "active" : ""}" data-char="${c.id}">
        <canvas
          data-kiyabot-3d
          data-shape="${c.shape}"
          data-color="${c.color}"
          data-secondary="${c.secondary}"
          data-orbit="${c.orbit}"
          data-mood="${i === 0 ? "thinking" : "idle"}"
          width="48"
          height="48"
        ></canvas>
        <div>
          <strong>${lang === "fa" ? c.nameFa : c.name}</strong>
          <span>${lang === "fa" ? c.roleFa : c.role}</span>
        </div>
      </div>`,
    ).join("");
    window.KiyaBot3D?.mountAll(sb);
    sb.querySelectorAll(".mock-agent").forEach((row) =>
      row.addEventListener("click", () => {
        sb.querySelectorAll(".mock-agent").forEach((r) => r.classList.remove("active"));
        row.classList.add("active");
        const cvs = row.querySelector("canvas");
        window.KiyaBot3D?.registry.get(cvs)?.boop();
      }),
    );
  }

  function renderPreview() {
    const target = document.getElementById("mockChatContent");
    if (activeTab === "team") {
      target.innerHTML =
        lang === "fa"
          ? `
        <div class="bubble user"><strong>شما:</strong> همه‌چیز رو آماده کن تا کیابات v0.92 با شخصیت‌های سه‌بعدی زنده روی کلادفلر منتشر بشه!</div>
        <div class="bubble agent"><strong>کیا (فرمانده‌ی مداری):</strong> تیم زنده فعاله! نووا موتور <code>kiyabot-3d.js</code> را روی ۶۰ فریم پیاده‌سازی کرد، آرتین پوسته‌ی <code>Obsidian Nova Glass</code> را ارتقا داد و سروش استقرار خودکار کلادفلر را تنظیم کرد.</div>
        <div class="bubble agent"><strong>سروش (خودکارسازی):</strong> روی ادغام PR، سایت تازه به‌طور خودکار در <code>*.workers.dev</code> منتشر می‌شود ✓</div>`
          : `
        <div class="bubble user"><strong>You:</strong> Launch KiyaBot v0.92 with live 3D characters and auto-deploy to Cloudflare!</div>
        <div class="bubble agent"><strong>Kiya (Orchestrator):</strong> Live squad online! Nova shipped the 60 FPS <code>kiyabot-3d.js</code> engine, Artin crafted <code>Obsidian Nova Glass</code>, and Soroush armed Cloudflare Workers deploy.</div>
        <div class="bubble agent"><strong>Soroush (Automation):</strong> Merging this PR auto-publishes the fresh live site to <code>*.workers.dev</code> ✓</div>`;
    } else if (activeTab === "unsloth") {
      target.innerHTML =
        lang === "fa"
          ? `
        <div class="bubble user"><strong>تشخیص سخت‌افزار:</strong> ${ram}GB RAM · ${vram}GB VRAM</div>
        <div class="bubble agent"><strong>پیشنهاد Unsloth Dynamic 2.0:</strong><br/><code>ollama run hf.co/unsloth/Qwen3-4B-Instruct-2507-GGUF:UD-Q4_K_XL</code><br/>اجرای کاملاً محلی، سریع و فارسی روان بدون هیچ وابستگی ابری.</div>`
          : `
        <div class="bubble user"><strong>Hardware Probe:</strong> ${ram}GB RAM · ${vram}GB VRAM</div>
        <div class="bubble agent"><strong>Unsloth Dynamic 2.0 Pick:</strong><br/><code>ollama run hf.co/unsloth/Qwen3-4B-Instruct-2507-GGUF:UD-Q4_K_XL</code><br/>Fast, crisp Persian & code — 100% offline.</div>`;
    } else {
      target.innerHTML =
        lang === "fa"
          ? `
        <div class="bubble user"><strong>اتصال درگاه ایرانی:</strong> AvalAI / GapGPT / Liara / Metis</div>
        <div class="bubble agent"><strong>آماده استفاده:</strong> <code>https://api.avalai.ir/v1</code> — سازگار کامل با پروتکل OpenAI و پرداخت ریالی داخل دسکتاپ و اندروید مستقل.</div>`
          : `
        <div class="bubble user"><strong>Iranian Gateway Preset:</strong> AvalAI / GapGPT / Liara / Metis</div>
        <div class="bubble agent"><strong>Ready:</strong> <code>https://api.avalai.ir/v1</code> — OpenAI-compatible with Rial billing on desktop & standalone Android.</div>`;
    }
  }

  function renderModels() {
    const ramRow = document.getElementById("ramChips");
    ramRow.innerHTML = [8, 16, 32, 64, 128]
      .map((val) => `<button class="chip ${ram === val ? "active" : ""}" data-ram="${val}" type="button">${val} GB</button>`)
      .join("");
    ramRow.querySelectorAll(".chip").forEach((b) =>
      b.addEventListener("click", () => {
        ram = Number(b.dataset.ram);
        renderModels();
        renderPreview();
      }),
    );

    const vramRow = document.getElementById("vramChips");
    vramRow.innerHTML = [0, 4, 8, 16, 24]
      .map((val) => `<button class="chip ${vram === val ? "active" : ""}" data-vram="${val}" type="button">${val === 0 ? (lang === "fa" ? "فقط CPU" : "CPU only") : `${val} GB`}</button>`)
      .join("");
    vramRow.querySelectorAll(".chip").forEach((b) =>
      b.addEventListener("click", () => {
        vram = Number(b.dataset.vram);
        renderModels();
        renderPreview();
      }),
    );

    const effective = Math.max(ram, vram * 1.4);
    const grid = document.getElementById("modelsGrid");
    grid.innerHTML = MODELS.map((m) => {
      const fit = effective >= m.minRam;
      const cmd = `ollama run hf.co/${m.repo}:${m.quant}`;
      return `
        <article class="model-card ${fit ? "fit" : ""}">
          <div class="card-head">
            <h3>${m.name}</h3>
            <span class="badge ${fit ? "badge-ok" : "badge-warn"}">${
              fit ? (lang === "fa" ? "مناسب سیستم" : "Fits") : lang === "fa" ? `نیاز به ${m.minRam}GB` : `${m.minRam}GB+`
            }</span>
          </div>
          <p class="card-note">${lang === "fa" ? m.noteFa : m.noteEn} · ${m.sizeGb} GB</p>
          <div class="code-box">${cmd}</div>
          <button class="btn btn-glass btn-sm" data-copy="${cmd}" type="button">${
            lang === "fa" ? "کپی دستور اجرا" : "Copy command"
          }</button>
        </article>`;
    }).join("");
    grid.querySelectorAll("[data-copy]").forEach((btn) =>
      btn.addEventListener("click", () => copy(btn.dataset.copy)),
    );
  }

  function renderProviders() {
    const grid = document.getElementById("providersGrid");
    grid.innerHTML = PROVIDERS.map(
      (p) => `
      <article class="provider-card">
        <div class="card-head">
          <h3>${p.name}</h3>
          <span class="badge badge-ok">${p.badge}</span>
        </div>
        <p class="card-note">${lang === "fa" ? p.descFa : p.descEn}</p>
        <div class="code-box">${p.url}</div>
        <button class="btn btn-outline btn-sm" data-copy="${p.url}" type="button">${
          lang === "fa" ? "کپی Base URL" : "Copy Base URL"
        }</button>
      </article>`,
    ).join("");
    grid.querySelectorAll("[data-copy]").forEach((btn) =>
      btn.addEventListener("click", () => copy(btn.dataset.copy)),
    );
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

  // Hero mood bar
  document.querySelectorAll(".mood-bar .mood-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".mood-bar .mood-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      heroMood = pill.dataset.mood;
      window.KiyaBot3D?.setGlobalMood(heroMood, document.querySelector(".hero-orbit-stage"));
      window.KiyaBot3D?.setGlobalMood(heroMood, document.getElementById("charactersGrid"));
    });
  });

  // Studio extra actions
  document.getElementById("studioNameInput").addEventListener("input", (e) => {
    studio.name = e.target.value;
    document.getElementById("studioNameLabel").textContent = studio.name || "KiyaBot";
  });
  document.getElementById("studioBoopBtn").addEventListener("click", () => {
    const cvs = document.getElementById("studioBot");
    window.KiyaBot3D?.registry.get(cvs)?.boop();
  });
  document.getElementById("studioCopyBtn").addEventListener("click", () => {
    const spec = JSON.stringify(studio, null, 2);
    copy(spec, lang === "fa" ? "مشخصات شخصیت کپی شد ✨" : "Character JSON copied ✨");
  });

  // Mock tabs & language
  document.querySelectorAll(".mock-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".mock-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      activeTab = tab.dataset.tab;
      renderPreview();
    });
  });
  document.getElementById("langToggle").addEventListener("click", toggleLang);

  // Boot!
  window.KiyaBot3D?.initStarfield(document.getElementById("starfield"));
  window.KiyaBot3D?.mountAll(document.querySelector(".hero-orbit-stage"));
  renderStudio();
  renderCharacters();
  renderMockSidebar();
  renderPreview();
  renderModels();
  renderProviders();
  bindSpotlight();
})();
