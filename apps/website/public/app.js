(() => {
  const CHARACTERS = [
    {
      id: "kiya",
      name: "Kiya",
      nameFa: "کیا",
      role: "Chief Orchestrator",
      roleFa: "فرمانده‌ی مداری",
      accent: "#14f1c6",
      img: "./characters/kiya-orchestrator.webp",
      desc: "Coordinates your AI team, turns ambitious goals into clear plans, and ships results.",
      descFa: "تیم ایجنت‌ها را هماهنگ می‌کند، هدف‌های بزرگ را به گام‌های شفاف می‌شکند و به نتیجه می‌رساند.",
      prompt: "You are Kiya, the Chief Orchestrator of KiyaBot by KiyaHub.",
    },
    {
      id: "nova",
      name: "Nova",
      nameFa: "نووا",
      role: "Principal Engineer",
      roleFa: "معمار کد",
      accent: "#00d4ff",
      img: "./characters/nova-coder.webp",
      desc: "Architects clean systems, fixes hard bugs, and writes production-grade code.",
      descFa: "معماری تمیز طراحی می‌کند، باگ‌های پیچیده را شکار می‌کند و کد آماده تولید می‌نویسد.",
      prompt: "You are Nova, the Principal Software Engineer of KiyaBot by KiyaHub.",
    },
    {
      id: "sayeh",
      name: "Sayeh",
      nameFa: "سایه",
      role: "Deep Researcher",
      roleFa: "تحلیلگر عمیق",
      accent: "#a78bfa",
      img: "./characters/sayeh-research.webp",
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
      accent: "#f472b6",
      img: "./characters/artin-creative.webp",
      desc: "Crafts brand voices, UX copy, UI concepts, and polished Persian storytelling.",
      descFa: "لحن برند، متن رابط کاربری، ایده‌ی محصول و داستان‌نویسی فارسی حرفه‌ای خلق می‌کند.",
      prompt: "You are Artin, the Creative Director of KiyaBot by KiyaHub.",
    },
    {
      id: "radar",
      name: "Radar",
      nameFa: "رادار",
      role: "Security & QA Sentinel",
      roleFa: "امنیت و کنترل کیفیت",
      accent: "#fbbf24",
      img: "./characters/radar-security.webp",
      desc: "Audits edge cases, leaks, and regressions before anything ships.",
      descFa: "پیش از انتشار، آسیب‌پذیری‌ها، نشت داده و حالت‌های مرزی را کشف می‌کند.",
      prompt: "You are Radar, the Security & QA Sentinel of KiyaBot by KiyaHub.",
    },
    {
      id: "soroush",
      name: "Soroush",
      nameFa: "سروش",
      role: "Automation & Ops",
      roleFa: "خودکارسازی و گردش‌کار",
      accent: "#34d399",
      img: "./characters/soroush-automation.webp",
      desc: "Builds Cloudflare deployments, CI/CD, and local Unsloth / Ollama pipelines.",
      descFa: "استقرار کلادفلر، پایپ‌لاین‌های خودکار و اجرای مدل‌های محلی Unsloth را راه‌اندازی می‌کند.",
      prompt: "You are Soroush, the Automation & Operations Architect of KiyaBot by KiyaHub.",
    },
  ];

  const MODELS = [
    { name: "Gemma 3 270M QAT", repo: "unsloth/gemma-3-270m-it-qat-GGUF", quant: "Q4_K_M", sizeGb: 0.28, minRam: 2, recRam: 4, noteFa: "فوق‌سبک و عالی برای گوشی‌های اندرویدی و CPU", noteEn: "Ultra-compact for Android phones and CPUs" },
    { name: "Qwen3 4B Instruct (Dynamic 2.0)", repo: "unsloth/Qwen3-4B-Instruct-2507-GGUF", quant: "UD-Q4_K_XL", sizeGb: 2.7, minRam: 6, recRam: 8, noteFa: "بهترین گزینه‌ی سبک با فارسی قوی و کدنویسی سریع", noteEn: "Best all-round lightweight model for Persian & code" },
    { name: "Qwen3 4B Thinking", repo: "unsloth/Qwen3-4B-Thinking-2507-GGUF", quant: "UD-Q4_K_XL", sizeGb: 2.8, minRam: 6, recRam: 8, noteFa: "استدلال مرحله‌به‌مرحله در حجم بسیار پایین", noteEn: "Step-by-step reasoning in a compact footprint" },
    { name: "DeepSeek R1-0528 Qwen3 8B", repo: "unsloth/DeepSeek-R1-0528-Qwen3-8B-GGUF", quant: "UD-Q4_K_XL", sizeGb: 5.2, minRam: 10, recRam: 16, noteFa: "قدرت استدلالی بالا برای لپ‌تاپ ۱۶GB یا گرافیک ۸GB", noteEn: "Strong distilled reasoning for 16 GB RAM / 8 GB GPU" },
    { name: "Qwen3 30B-A3B MoE", repo: "unsloth/Qwen3-30B-A3B-Instruct-2507-GGUF", quant: "UD-Q4_K_XL", sizeGb: 18.6, minRam: 24, recRam: 32, noteFa: "فوق‌سریع MoE برای کدنویسی حرفه‌ای و سیستم‌های ۳۲GB", noteEn: "Fast Mixture-of-Experts coding model for 32 GB+" },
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
    navPreview: "Preview",
    navChars: "Personas",
    navUnsloth: "Local Models",
    navIran: "Iranian Providers",
    navDownload: "Download",
    navFaq: "FAQ",
    navCta: "Download",
    heroBadge: "v0.91.0 · Free for personal use · Local-first",
    heroTitle: 'Your own AI team,<br /><span class="text-aurora">on your own machine & phone.</span>',
    heroDesc: "<strong>KiyaBot</strong> by <strong>KiyaHub</strong> brings 6 bespoke orbital AI agents, hardware-aware <strong>Hugging Face + Unsloth</strong> local models, one-click <strong>Iranian AI providers</strong>, and a real standalone Android app.",
    heroWin: "Download Desktop (v0.91.0)",
    heroUnsloth: "Pick an Unsloth Local Model",
    heroAndroid: "Standalone Android App",
    meta1: "Windows · Linux · macOS · Android · Web",
    meta2: "Persian RTL + English",
    meta3: "Local-First Privacy",
    previewEyebrow: "Interactive Preview",
    previewTitle: "Aurora Obsidian Glass Command Center",
    previewDesc: "Switch tabs to preview how your KiyaBot orbital team works together.",
    tabTeam: "Team Chat",
    tabUnsloth: "Local Unsloth",
    tabIran: "Iranian APIs",
    charsEyebrow: "Original Personas",
    charsTitle: "6 New 3D Orbital Robot Agents",
    charsDesc: "Every character ships with its own specialty, orbital glow color, and system prompt — click any card to copy its prompt.",
    featEyebrow: "Capabilities",
    featTitle: "Everything you need for serious AI work",
    f1Title: "Agents collaborate",
    f1Desc: "Each agent keeps its own workspace and memory while handing tasks off across your team.",
    f2Title: "Unsloth + Hugging Face Hub",
    f2Desc: "Automatically recommends Dynamic 2.0 GGUF models that fit your exact RAM and VRAM.",
    f3Title: "Built for Iranian developers",
    f3Desc: "Ready-to-use presets for AvalAI, GapGPT, Liara AI, Metis AI, and ArvanCloud AI with full Persian RTL.",
    f4Title: "True Local-First",
    f4Desc: "Conversations, files, and API keys stay on your device — no mandatory cloud account.",
    f5Title: "Standalone Android Client",
    f5Desc: "Works directly on your phone like Atomic Chat: streaming APIs, 6 personas, and GGUF download manager.",
    f6Title: "Instant model switching",
    f6Desc: "Jump between Claude, Codex, Gemini, Grok, Iranian gateways, or local Unsloth models without losing context.",
    unslothTitle: "Hardware-Aware Local Model Picker",
    unslothDesc: "Select your RAM and GPU VRAM to highlight the best-fitting Unsloth Dynamic GGUF models and copy the exact launch command.",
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
    badgeCloud: "Cloudflare Ready",
    dlWinBtn: "Download for Windows",
    dlLinuxBtn: "Download Linux AppImage",
    dlAndroidDesc: "Standalone mobile chat + GGUF + Iranian gateways",
    dlAndroidBtn: "Android Compile Guide",
    dlWebDesc: "Full monorepo, docs, and Cloudflare deployment",
    dlWebBtn: "View on GitHub",
    faqEyebrow: "FAQ",
    faqTitle: "Short, straight answers",
    q1: "Is KiyaBot free?",
    a1: "Yes — free for personal and noncommercial use under PolyForm Noncommercial 1.0.0 with no locked features.",
    q2: "What is the relationship between KiyaBot and KiyaHub?",
    a2: "KiyaHub is AvidKiya's parent brand and ecosystem; KiyaBot is its flagship AI workspace and mobile product.",
    q3: "How do I run a local Unsloth model?",
    a3: "Pick your RAM and VRAM above, copy the Ollama or llama-server command, and connect KiyaBot to the local endpoint.",
    q4: "Is the mobile app only a desktop remote?",
    a4: "No! KiyaBot Mobile ships a full Standalone Mode so you can chat directly from your phone with AvalAI, GapGPT, Liara, Metis, OpenRouter, Hugging Face, or local models.",
    q5: "Where is my data stored?",
    a5: "Workspaces, history, and API keys stay local on your device (encrypted in SecureStore on mobile).",
    footerSub: "by KiyaHub — built by AvidKiya",
  };

  let lang = "fa";
  let ram = 16;
  let vram = 8;
  let activeTab = "team";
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

  function renderPreview() {
    const target = document.getElementById("mockChatContent");
    if (activeTab === "team") {
      target.innerHTML = lang === "fa"
        ? `
          <div class="chat-bubble user">یک صفحه‌ی لندینگ سریع روی کلادفلر با حالت RTL فارسی و اتصال به مدل محلی Unsloth طراحی کن.</div>
          <div class="chat-bubble bot"><strong>کیا (فرمانده‌ی مداری):</strong> کار را به سه بخش شکستم: «آرتین» طراحی Aurora Obsidian Glass را می‌زند، «نووا» کد سبک بدون وابستگی سنگین را پیاده می‌کند و «سروش» فایل <code>wrangler.jsonc</code> کلادفلر را آماده می‌کند.</div>
          <div class="chat-bubble bot"><strong>سروش (خودکارسازی):</strong> خروجی روی Cloudflare Workers Static Assets آماده است.
            <div class="chat-code">cd apps/website && npx wrangler deploy</div>
          </div>`
        : `
          <div class="chat-bubble user">Build a fast Cloudflare landing page with RTL Persian support and an Unsloth local model picker.</div>
          <div class="chat-bubble bot"><strong>Kiya (Orchestrator):</strong> Splitting this into three tracks: Artin crafts the Aurora Obsidian Glass visuals, Nova builds zero-bloat code, and Soroush configures <code>wrangler.jsonc</code>.</div>
          <div class="chat-bubble bot"><strong>Soroush (Automation):</strong> Ready to ship on Cloudflare Workers Static Assets.
            <div class="chat-code">cd apps/website && npx wrangler deploy</div>
          </div>`;
    } else if (activeTab === "unsloth") {
      target.innerHTML = `
        <div class="chat-bubble user">${lang === "fa" ? "برای سیستم ۱۶ گیگ رم و ۸ گیگ VRAM بهترین مدل استدلالی و کدنویسی کدام است؟" : "What is the best local reasoning model for 16 GB RAM and 8 GB VRAM?"}</div>
        <div class="chat-bubble bot"><strong>${lang === "fa" ? "نووا:" : "Nova:"}</strong> ${lang === "fa" ? "بهترین انتخاب <strong>Qwen3 4B Instruct</strong> برای سرعت روزانه و <strong>DeepSeek R1-0528 Qwen3 8B</strong> برای استدلال عمیق است:" : "Best picks: <strong>Qwen3 4B Instruct</strong> for speed and <strong>DeepSeek R1-0528 Qwen3 8B</strong> for deep reasoning:"}
          <div class="chat-code">ollama run hf.co/unsloth/DeepSeek-R1-0528-Qwen3-8B-GGUF:UD-Q4_K_XL</div>
        </div>`;
    } else {
      target.innerHTML = `
        <div class="chat-bubble user">${lang === "fa" ? "می‌خواهم با پرداخت ریالی از ایران بدون VPN وصل شوم." : "Connect me using an Iranian OpenAI-compatible gateway."}</div>
        <div class="chat-bubble bot"><strong>${lang === "fa" ? "رادار:" : "Radar:"}</strong> ${lang === "fa" ? "درگاه‌های AvalAI، گپ‌جی‌پی‌تی، لیارا و متیس ای‌آی به‌صورت پیش‌فرض آماده هستند:" : "AvalAI, GapGPT, Liara AI, and Metis AI presets are built in:"}
          <div class="chat-code">Base URL: https://api.avalai.ir/v1  |  https://api.gapgpt.ir/v1</div>
        </div>`;
    }
  }

  function renderCharacters() {
    const grid = document.getElementById("charactersGrid");
    grid.innerHTML = CHARACTERS.map(
      (c) => `
      <article class="glass-card char-card" style="--char-accent:${c.accent}" data-prompt="${c.prompt}">
        <div class="char-top">
          <img class="char-avatar" src="${c.img}" alt="${c.name}" loading="lazy" />
          <div>
            <span class="char-role">${lang === "fa" ? c.roleFa : c.role}</span>
            <h3>${lang === "fa" ? `${c.nameFa} (${c.name})` : c.name}</h3>
          </div>
        </div>
        <p>${lang === "fa" ? c.descFa : c.desc}</p>
      </article>`,
    ).join("");
    grid.querySelectorAll(".char-card").forEach((card) => {
      card.addEventListener("click", () =>
        copy(card.getAttribute("data-prompt"), lang === "fa" ? "پرامپت شخصیت کپی شد ✓" : "Persona prompt copied ✓"),
      );
    });
  }

  function renderChips() {
    const ramBox = document.getElementById("ramChips");
    const vramBox = document.getElementById("vramChips");
    ramBox.innerHTML = [4, 8, 16, 32, 64, 128]
      .map((v) => `<button type="button" class="chip ${v === ram ? "active" : ""}" data-ram="${v}">${v} GB</button>`)
      .join("");
    vramBox.innerHTML = [0, 4, 8, 12, 24, 48]
      .map((v) => `<button type="button" class="chip ${v === vram ? "active" : ""}" data-vram="${v}">${v === 0 ? "CPU Only" : `${v} GB`}</button>`)
      .join("");
    ramBox.querySelectorAll(".chip").forEach((btn) =>
      btn.addEventListener("click", () => {
        ram = Number(btn.dataset.ram);
        renderChips();
        renderModels();
      }),
    );
    vramBox.querySelectorAll(".chip").forEach((btn) =>
      btn.addEventListener("click", () => {
        vram = Number(btn.dataset.vram);
        renderChips();
        renderModels();
      }),
    );
  }

  function renderModels() {
    const eff = Math.max(ram, vram + ram * 0.5);
    const grid = document.getElementById("modelsGrid");
    grid.innerHTML = MODELS.map((m) => {
      let cls = "fit-heavy";
      let badge = lang === "fa" ? `نیاز به ${m.minRam}GB رم` : `Needs ${m.minRam}GB+`;
      if (m.recRam <= eff && m.sizeGb <= ram * 0.55) {
        cls = "fit-best";
        badge = lang === "fa" ? "پیشنهادی سیستم شما" : "Best Fit";
      } else if (m.minRam <= eff) {
        cls = "fit-tight";
        badge = lang === "fa" ? "قابل اجرا (سنگین)" : "Runs Tight";
      }
      const cmd = `ollama run hf.co/${m.repo}:${m.quant}`;
      return `
        <div class="model-card">
          <div class="card-head">
            <h4>${m.name}</h4>
            <span class="fit-pill ${cls}">${badge}</span>
          </div>
          <p class="card-desc">${lang === "fa" ? m.noteFa : m.noteEn} · ${m.sizeGb} GB</p>
          <div class="code-line">${cmd}</div>
          <button type="button" class="btn btn-glass btn-sm copy-cmd" data-cmd="${cmd}">
            ${lang === "fa" ? "کپی دستور اجرا (Ollama)" : "Copy Ollama command"}
          </button>
        </div>`;
    }).join("");
    grid.querySelectorAll(".copy-cmd").forEach((btn) =>
      btn.addEventListener("click", () => copy(btn.dataset.cmd)),
    );
  }

  function renderProviders() {
    const grid = document.getElementById("providersGrid");
    grid.innerHTML = PROVIDERS.map(
      (p) => `
      <div class="provider-card">
        <div class="card-head">
          <h4>${p.name}</h4>
          <span class="fit-pill fit-best">${p.badge}</span>
        </div>
        <p class="card-desc">${lang === "fa" ? p.descFa : p.descEn}</p>
        <div class="code-line">${p.url}</div>
        <button type="button" class="btn btn-outline btn-sm copy-url" data-url="${p.url}">
          ${lang === "fa" ? "کپی Base URL" : "Copy Base URL"}
        </button>
      </div>`,
    ).join("");
    grid.querySelectorAll(".copy-url").forEach((btn) =>
      btn.addEventListener("click", () => copy(btn.dataset.url)),
    );
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.getElementById("langToggle").textContent = lang === "fa" ? "EN" : "فا";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      el.innerHTML = lang === "fa" ? faBackup[k] : I18N_EN[k] || faBackup[k];
    });
    renderPreview();
    renderCharacters();
    renderChips();
    renderModels();
    renderProviders();
  }

  document.getElementById("langToggle").addEventListener("click", () => {
    lang = lang === "fa" ? "en" : "fa";
    applyLang();
  });

  document.querySelectorAll(".mock-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".mock-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      activeTab = tab.dataset.tab;
      renderPreview();
    });
  });

  applyLang();
})();
