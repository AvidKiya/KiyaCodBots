(() => {
  const REPO = "AvidKiya/KiyaHub";
  const DEFAULT_RELEASE = {
    tag: "v0.93.0",
    windowsUrl: "https://github.com/AvidKiya/KiyaHub/releases/download/v0.93.0/KiyaBot-0.93.0-x64.exe",
    windowsSize: "258 MB",
    linuxUrl: "https://github.com/AvidKiya/KiyaHub/releases/download/v0.93.0/KiyaBot-0.93.0-x86_64.AppImage",
    linuxSize: "272 MB",
    checksumUrl: "https://github.com/AvidKiya/KiyaHub/releases/download/v0.93.0/SHA256SUMS.txt",
    androidGuide: "https://github.com/AvidKiya/KiyaHub/blob/main/apps/mobile/ANDROID_BUILD.md",
  };

  let release = { ...DEFAULT_RELEASE };
  let lang = "en";

  const I18N = {
    en: {
      navMachine: "Machine",
      navFeatures: "Features",
      navCompare: "Compare",
      navTeams: "For Teams",
      navPricing: "Pricing",
      navFaq: "FAQ",
      navDownload: "Download",
      navServer: "Relay →",
      heroNew: "NEW",
      heroAvail: "Available on <b>macOS</b> · <b>Windows</b> · <b>Linux</b> · <b>iOS</b> · <b>Android</b>",
      heroMeet: "Meet",
      heroSub:
        "Run <b>Codex</b>, <b>Claude</b>, <b>Gemini</b>, <b>Grok</b>, Iranian gateways and local <b>Unsloth</b> models in one persistent workspace. Agents hand off work, use tools and collaborate with your real teammates. Free for personal use.",
      heroWorkerBtn: "Cloudflare Worker",
      machineTitle: "Meet the agent machine.",
      machineSub:
        "Press a key to switch providers. Your agent keeps its work. Switch a channel cable or turn the voice dial.",
      featHeading: "What KiyaBot does",
      featSub:
        "One app for a team of AI agents that work on your computer or a private Cloudflare Worker. Running on the plans and models you already have.",
      f1Title: "Agents work as a team",
      f1Desc:
        "Each agent has its own name, instructions and workspace. Agents send each other messages, hand off tasks and share files.",
      f2Title: "Use the AI plan you have",
      f2Desc:
        "Run Codex, Claude Code, Gemini, Grok, AvalAI, GapGPT, Liara AI, Metis AI, ArvanCloud, Ollama or LM Studio with zero lock-in.",
      f3Title: "Stored on your computer",
      f3Desc:
        "Workspaces, conversations, files and browser data stay on your machine — never persisted on our servers.",
      f4Title: "Multiplayer mode",
      f4Desc:
        "Pair your desktop and Android phone privately through your own locked Cloudflare Worker relay.",
      f5Title: "Workflows",
      f5Desc:
        "Combine agents, models and approval steps into clear multi-step pipelines you can reuse anytime.",
      f6Title: "Change the provider, keep the agent",
      f6Desc:
        "An agent keeps its workspace and history when you restart or switch to a backup model.",
      priceEye: "Free for personal use",
      pCheck1: "✓ Every feature",
      pCheck2: "✓ Runs on your own computer",
      pCheck3: "✓ Uses the AI plans you already pay for",
      pBtnDl: "Download",
      pBtnTeam: "Cloudflare Worker →",
      teamsTitle: "KiyaBot for Teams",
      teamsSub:
        "Private Cloudflare Worker relay with zero-trust authentication. Nobody enters your room without cryptographic keys.",
      teamsDeploy: "Deploy Worker",
      teamsSrc: "Source code →",
      faqTitle: "Questions",
      faqSub: "Short answers about downloads, security, providers and your data.",
      faqMore: "Ask us something else →",
      cmpTitle: "Compare KiyaBot",
      ctaTitle: "Meet your first teammate",
      ctaSub:
        "Run Codex, Claude, Gemini, Grok or your own model with the plans you already pay for, each with its own workspace and context. Your work stays on your computer.",
      ctaBtnDl: "Download KiyaBot",
      ctaBtnSec: "Security Docs",
      dlWin: "Download for Windows",
      dlLin: "Download for Linux",
      dlMac: "Build for macOS",
      dlAnd: "Get Android Guide",
      mockSearch: "Search",
      mockAll: "All",
      mockUnread: "Unread",
      mockLaunch: "Launch",
      mockResearch: "Research",
      mockPrompt: "Is the Cloudflare Worker locked so nobody unauthorized can join?",
      mockComposer: "Message Sayeh...",
    },
    fa: {
      navMachine: "ماشین ایجنت",
      navFeatures: "امکانات",
      navCompare: "مقایسه",
      navTeams: "تیم‌ها و سرور",
      navPricing: "قیمت",
      navFaq: "سوالات",
      navDownload: "دانلود",
      navServer: "سرور ورکر ←",
      heroNew: "جدید",
      heroAvail: "موجود برای <b>macOS</b> · <b>Windows</b> · <b>Linux</b> · <b>iOS</b> · <b>Android</b>",
      heroMeet: "آشنا شو با",
      heroSub:
        "اجرای <b>Codex</b>، <b>Claude</b>، <b>Gemini</b>، <b>Grok</b>، ارائه‌دهندگان ایرانی و مدل‌های محلی <b>Unsloth</b> در یک فضای کاری دائمی. ایجنت‌ها کار را به هم می‌سپارند و کنار شما کار می‌کنند. کاملاً رایگان برای استفاده شخصی.",
      heroWorkerBtn: "سرور امن کلادفلر",
      machineTitle: "با ماشین ایجنت آشنا شو.",
      machineSub:
        "با یک دکمه ارائه‌دهنده را عوض کن؛ ایجنت کارش را حفظ می‌کند. کابل کانال را جابه‌جا کن یا ولوم صدا را بچرخان.",
      featHeading: "کیابات چه کاری انجام می‌دهد",
      featSub:
        "یک برنامه برای تیمی از ایجنت‌های هوش مصنوعی روی سیستم شما یا روی سرور خصوصی Cloudflare Worker.",
      f1Title: "ایجنت‌ها تیمی کار می‌کنند",
      f1Desc:
        "هر ایجنت نام، دستورالعمل و فضای کاری خودش را دارد؛ پیام می‌دهند، تسک تحویل می‌دهند و فایل به اشتراک می‌گذارند.",
      f2Title: "از اشتراکی که دارید استفاده کنید",
      f2Desc:
        "پشتیبانی از Claude Code، Codex، Gemini، Grok، آوال‌ای‌آی، گپ‌جی‌پی‌تی، لیارا، متیس، ابرآروان، Ollama و LM Studio.",
      f3Title: "ذخیره روی سیستم خودتان",
      f3Desc:
        "فضای کاری، گفتگوها، فایل‌ها و داده‌های مرورگر روی کامپیوتر شما می‌مانند — هیچ‌چیز روی سرور ذخیره نمی‌شود.",
      f4Title: "حالت چندنفره و موبایل",
      f4Desc:
        "دسکتاپ و گوشی اندروید خود را با سرور امن و قفل‌شده‌ی Cloudflare Worker به هم متصل کنید.",
      f5Title: "گردش‌کارها (Workflows)",
      f5Desc:
        "ایجنت‌ها، مدل‌ها و مراحل تایید انسانی را به یک پایپ‌لاین چندمرحله‌ای قابل تکرار تبدیل کنید.",
      f6Title: "تغییر مدل بدون از دست دادن ایجنت",
      f6Desc:
        "با تغییر ارائه‌دهنده یا ری‌استارت برنامه، حافظه و فضای کاری ایجنت دست‌نخورده باقی می‌ماند.",
      priceEye: "رایگان برای استفاده‌ی شخصی",
      pCheck1: "✓ دسترسی به همه‌ی امکانات",
      pCheck2: "✓ اجرا روی سیستم خودتان",
      pCheck3: "✓ اتصال به اشتراک‌ها و مدل‌های محلی خودتان",
      pBtnDl: "دانلود مستقیم",
      pBtnTeam: "سرور Cloudflare Worker ←",
      teamsTitle: "کیابات برای تیم‌ها",
      teamsSub:
        "سرور اختصاصی Cloudflare Worker با امنیت Zero-Trust. هیچ‌کس بدون کلید رمزنگاری‌شده نمی‌تواند وارد اتاق شما شود.",
      teamsDeploy: "راه‌اندازی ورکر",
      teamsSrc: "سورس‌کد سرور ←",
      faqTitle: "سوالات متداول",
      faqSub: "پاسخ‌های کوتاه درباره دانلود، امنیت سرور، ارائه‌دهندگان و داده‌های شما.",
      faqMore: "سوال دیگری دارید؟ ←",
      cmpTitle: "مقایسه‌ی کیابات",
      ctaTitle: "با اولین هم‌تیمی‌ات آشنا شو",
      ctaSub:
        "مدل‌های ابری و محلی خود را در یک محیط پایدار اجرا کن. فایل‌ها و کارهایت همیشه روی سیستم خودت می‌مانند.",
      ctaBtnDl: "دانلود مستقیم کیابات",
      ctaBtnSec: "مستندات امنیتی",
      dlWin: "دانلود مستقیم ویندوز",
      dlLin: "دانلود مستقیم لینوکس",
      dlMac: "ساخت نسخه macOS",
      dlAnd: "راهنمای اندروید",
      mockSearch: "جستجو",
      mockAll: "همه",
      mockUnread: "خوانده‌نشده",
      mockLaunch: "لانچ",
      mockResearch: "پژوهش",
      mockPrompt: "آیا سرور کلادفلر قفل شده که کسی بدون اجازه وارد نشه؟",
      mockComposer: "پیام به سایه...",
    },
  };

  const FAQS = {
    en: [
      {
        q: "Is KiyaBot free?",
        a: "Yes — KiyaBot is completely free for personal use under PolyForm Noncommercial 1.0.0. You get every desktop, local model, and self-hosted Worker relay feature with zero subscription fee.",
      },
      {
        q: "How does the direct download work?",
        a: "This site checks your operating system and pulls the latest verified installer straight from GitHub Releases (Windows .exe or Linux .AppImage). You can also switch platforms from the dropdown or verify SHA256SUMS.txt.",
      },
      {
        q: "Can anyone enter my Cloudflare Worker relay server?",
        a: "No. Relay Worker v2.0.0 is fail-closed: pairing returns HTTP 503 until you set a strong RELAY_ADMIN_KEY secret (min 16 chars). Rooms use separate 256-bit SHA-256 hashed tokens for desktop and mobile, lock each role to 1 device (409 on hijack), rate-limit brute force (5 fails → 15 min lockout), require auth for /status, and wipe expired rooms automatically via Durable Object alarm().",
      },
      {
        q: "Which AI models and Iranian providers are supported?",
        a: "Connect Claude Code, Codex, Gemini, Grok, OpenRouter, Hugging Face Router, AvalAI, GapGPT, Liara AI, Metis AI, ArvanCloud AI, Ollama, LM Studio, or local Unsloth Dynamic 2.0 GGUF models.",
      },
      {
        q: "Where does my data go?",
        a: "Your workspaces, conversations, browser data, and API keys stay locally on your device. The Cloudflare Worker relay is ephemeral and stores zero messages in any database.",
      },
      {
        q: "Can I use KiyaBot on Android?",
        a: "Yes. The standalone Android client (apps/mobile, v2.2.0) connects directly to APIs with SecureStore encryption, downloads local GGUF models, and pairs securely with your hardened Worker relay.",
      },
      {
        q: "What systems can run KiyaBot?",
        a: "Prebuilt installers ship for Windows 10+ (x64) and Linux (x86_64 AppImage). macOS 13+ can be built from source, and Android runs via Expo / EAS APK.",
      },
    ],
    fa: [
      {
        q: "آیا کیابات رایگان است؟",
        a: "بله — کیابات برای استفاده‌ی شخصی تحت لایسنس PolyForm Noncommercial 1.0.0 کاملاً رایگان است و تمامی امکانات دسکتاپ، مدل‌های محلی و سرور ورکر کلادفلر در دسترس شماست.",
      },
      {
        q: "دانلود مستقیم از سایت چطور کار می‌کند؟",
        a: "سایت به‌صورت خودکار سیستم‌عامل شما را تشخیص می‌دهد و آخرین نسخه‌ی رسمی را مستقیم از GitHub Releases دانلود می‌کند (فایل .exe برای ویندوز و .AppImage برای لینوکس). همچنین می‌توانید از منوی کشویی پلتفرم را عوض کنید.",
      },
      {
        q: "آیا کسی می‌تواند بدون اجازه وارد سرور Cloudflare Worker من شود؟",
        a: "خیر. نسخه‌ی ۲.۰ سرور رله به‌صورت fail-closed طراحی شده: تا زمانی که سکرت RELAY_ADMIN_KEY (حداقل ۱۶ کاراکتر) ست نشود ساخت اتاق با ۵۰۳ قفل است. توکن دسکتاپ و موبایل مجزا و ۲۵۶ بیتی هستند و فقط هش SHA-256 آن‌ها نگهداری می‌شود. هر نقش فقط به ۱ دستگاه قفل می‌شود (۴۰۹ در صورت تلاش برای نفوذ)، بعد از ۵ خطا اتاق ۱۵ دقیقه قفل می‌شود (۴۲۹) و پس از انقضا کل داده‌های اتاق با alarm() پاک می‌شود.",
      },
      {
        q: "چه مدل‌ها و ارائه‌دهندگان ایرانی پشتیبانی می‌شوند؟",
        a: "Claude Code، Codex، Gemini، Grok، OpenRouter، Hugging Face و همچنین درگاه‌های ایرانی AvalAI، GapGPT، Liara AI، Metis AI، ArvanCloud AI به‌علاوه Ollama، LM Studio و مدل‌های محلی Unsloth GGUF.",
      },
      {
        q: "اطلاعات و پیام‌های من کجا ذخیره می‌شوند؟",
        a: "فایل‌ها، گفتگوها و کلیدهای API فقط روی سیستم خودتان ذخیره می‌شوند. سرور ورکر کلادفلر هیچ پیامی را در دیتابیس ذخیره نمی‌کند.",
      },
      {
        q: "آیا نسخه‌ی اندروید هم موجود است؟",
        a: "بله. اپلیکیشن مستقل اندروید (v2.2.0) با ذخیره‌سازی رمزنگاری‌شده در SecureStore، دانلودر مدل‌های GGUF و اتصال امن به سرور ورکر کلادفلر آماده است.",
      },
      {
        q: "روی چه سیستم‌هایی اجرا می‌شود؟",
        a: "نصاب مستقیم برای ویندوز ۱۰+ (x64) و لینوکس (x86_64 AppImage) منتشر می‌شود. macOS 13+ از سورس قابل ساخت است و اندروید با Expo / EAS.",
      },
    ],
  };

  const COMPARISONS = [
    { name: "Grok Bot", badge: "Ø", grad: "radial-gradient(circle at 20% 20%, #d946ef 0%, #6d28d9 42%, #111827 95%)" },
    { name: "Hermes Agent", badge: "H", grad: "radial-gradient(circle at 80% 30%, #38bdf8 0%, #1d4ed8 46%, #0f172a 95%)" },
    { name: "Muse", badge: "M", grad: "radial-gradient(circle at 30% 80%, #fb7185 0%, #be123c 45%, #1f2937 95%)" },
    { name: "OpenClaw", badge: "O", grad: "radial-gradient(circle at 70% 20%, #0ea5e9 0%, #1e3a8a 50%, #111827 95%)" },
    { name: "Claude Cowork", badge: "✳", grad: "radial-gradient(circle at 25% 25%, #fb923c 0%, #c2410c 46%, #18181b 95%)" },
    { name: "ChatGPT dots", badge: "◎", grad: "radial-gradient(circle at 75% 75%, #4ade80 0%, #0f766e 48%, #0c4a6e 95%)" },
    { name: "Manus", badge: "m", grad: "radial-gradient(circle at 20% 70%, #22d3ee 0%, #0284c7 48%, #1e1b4b 95%)" },
    { name: "Devin", badge: "D", grad: "radial-gradient(circle at 80% 20%, #34d399 0%, #047857 52%, #064e3b 95%)" },
    { name: "Paperclip", badge: "P", grad: "radial-gradient(circle at 25% 25%, #a78bfa 0%, #6366f1 48%, #1e1b4b 95%)" },
    { name: "Viktor", badge: "V", grad: "radial-gradient(circle at 75% 30%, #fbbf24 0%, #b45309 48%, #1f2937 95%)" },
    { name: "Instinct", badge: "I", grad: "radial-gradient(circle at 30% 30%, #e5e7eb 0%, #6b7280 48%, #18181b 95%)" },
  ];

  // OS icons
  const OS_ICONS = {
    windows: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3 5.5 10.5 4v7.2H3V5.5Zm8.5-1.7L21 2.2v9H11.5V3.8ZM3 12.3h7.5v7.3L3 18.2v-5.9Zm8.5 0H21v9.5l-9.5-1.5v-8Z"/></svg>',
    linux: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c-2.2 0-3.4 1.9-3.4 4.2 0 1.3-.2 2.4-.9 3.6-1 1.7-2.2 3.8-1.9 6.3.1 1 .5 1.9 1.2 2.5-.6.4-1.2.9-1.1 1.6.1.8 1.2 1.1 2.3 1 .8-.1 1.6-.5 2.1-.5h3.4c.5 0 1.3.4 2.1.5 1.1.1 2.2-.2 2.3-1 .1-.7-.5-1.2-1.1-1.6.7-.6 1.1-1.5 1.2-2.5.3-2.5-.9-4.6-1.9-6.3-.7-1.2-.9-2.3-.9-3.6C15.4 3.9 14.2 2 12 2Z"/></svg>',
    macos: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.7 19.5c-.8 1.2-1.7 2.4-3.1 2.4-1.3 0-1.8-.8-3.3-.8-1.5 0-2 .8-3.3.8-1.3 0-2.3-1.3-3.1-2.5C4.2 17 2.9 12.4 4.7 9.4c.9-1.5 2.4-2.5 4.1-2.5 1.3 0 2.5.9 3.3.9.8 0 2.3-1.1 3.9-.9.7 0 2.6.3 3.8 2-.1.1-2.3 1.3-2.3 4 0 3.2 2.8 4.3 2.8 4.3 0 .1-.4 1.5-1.6 2.3Z"/></svg>',
    android: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 9.5 19.3 6.5a.5.5 0 0 0-.86-.5L16.7 9a9.6 9.6 0 0 0-9.4 0L5.56 6a.5.5 0 0 0-.86.5l1.7 3A8.2 8.2 0 0 0 3 16h18a8.2 8.2 0 0 0-3.4-6.5Z"/></svg>',
  };

  function detectOS() {
    const ua = (navigator.userAgentData?.platform || navigator.userAgent || "").toLowerCase();
    if (ua.includes("android")) return "android";
    if (ua.includes("linux")) return "linux";
    if (ua.includes("mac")) return "macos";
    return "windows";
  }

  function resolveDownloadUrl(os) {
    const target = os === "auto" ? detectOS() : os;
    if (target === "linux") return release.linuxUrl;
    if (target === "android") return release.androidGuide;
    if (target === "macos") return release.windowsUrl.includes("releases") ? "https://github.com/AvidKiya/KiyaHub#readme" : release.windowsUrl;
    return release.windowsUrl;
  }

  function formatMb(bytes) {
    return `${Math.round(bytes / (1024 * 1024))} MB`;
  }

  function applyDownloadUI() {
    const os = detectOS();
    const t = I18N[lang];
    const heroBtn = document.getElementById("heroPrimaryDl");
    const heroIcon = document.getElementById("heroOsIcon");
    const heroText = document.getElementById("heroDlText");

    if (heroIcon) heroIcon.innerHTML = OS_ICONS[os] || OS_ICONS.windows;
    if (heroText) {
      heroText.textContent =
        os === "linux" ? t.dlLin : os === "android" ? t.dlAnd : os === "macos" ? t.dlMac : t.dlWin;
    }
    if (heroBtn) heroBtn.href = resolveDownloadUrl(os);

    document.querySelectorAll(".js-direct-download").forEach((el) => {
      const targetOs = el.dataset.os || "auto";
      el.href = resolveDownloadUrl(targetOs);
    });

    const relTag = document.getElementById("releaseTagLabel");
    if (relTag) relTag.textContent = release.tag;
    const metaVer = document.getElementById("metaVersion");
    if (metaVer) metaVer.textContent = release.tag;
    const metaWin = document.getElementById("metaWin");
    if (metaWin) metaWin.textContent = `${release.tag} · .exe · ${release.windowsSize}`;
    const metaLin = document.getElementById("metaLin");
    if (metaLin) metaLin.textContent = `${release.tag} · .AppImage · ${release.linuxSize}`;
    const cardWin = document.getElementById("cardWinMeta");
    if (cardWin) cardWin.textContent = `Windows 10+ · x64 · ${release.tag} (${release.windowsSize})`;
    const cardLin = document.getElementById("cardLinMeta");
    if (cardLin) cardLin.textContent = `x86_64 · AppImage · ${release.tag} (${release.linuxSize})`;
    const cs = document.getElementById("checksumLink");
    if (cs) cs.href = release.checksumUrl;
  }

  function triggerDirectDownload(url) {
    if (!url) return;
    const isBinary = /\.(exe|AppImage|dmg|apk|zip)$/i.test(url);
    if (isBinary) {
      const a = document.createElement("a");
      a.href = url;
      a.setAttribute("download", "");
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    window.open(url, "_blank", "noopener");
  }

  async function hydrateGitHubMeta() {
    try {
      const [relRes, repoRes] = await Promise.all([
        fetch(`https://api.github.com/repos/${REPO}/releases/latest`),
        fetch(`https://api.github.com/repos/${REPO}`),
      ]);
      if (relRes.ok) {
        const data = await relRes.json();
        const assets = Array.isArray(data.assets) ? data.assets : [];
        const winAsset = assets.find((a) => /\.exe$/i.test(a.name));
        const linAsset = assets.find((a) => /\.AppImage$/i.test(a.name));
        const sumAsset = assets.find((a) => /SHA256SUMS\.txt$/i.test(a.name));
        if (data.tag_name) release.tag = data.tag_name;
        if (winAsset?.browser_download_url) {
          release.windowsUrl = winAsset.browser_download_url;
          release.windowsSize = formatMb(winAsset.size);
        }
        if (linAsset?.browser_download_url) {
          release.linuxUrl = linAsset.browser_download_url;
          release.linuxSize = formatMb(linAsset.size);
        }
        if (sumAsset?.browser_download_url) {
          release.checksumUrl = sumAsset.browser_download_url;
        }
        applyDownloadUI();
      }
      if (repoRes.ok) {
        const repo = await repoRes.json();
        const countEl = document.getElementById("ghStarCount");
        if (countEl && typeof repo.stargazers_count === "number" && repo.stargazers_count > 0) {
          countEl.textContent = repo.stargazers_count >= 1000
            ? `${(repo.stargazers_count / 1000).toFixed(1)}k`
            : String(repo.stargazers_count);
        }
      }
    } catch {
      // Silently keep verified v0.93.0 fallback URLs.
    }
  }

  // ==================== BILINGUAL RENDERING ====================
  function renderFaqs() {
    const wrap = document.getElementById("faqList");
    if (!wrap) return;
    wrap.innerHTML = FAQS[lang]
      .map(
        (item, idx) => `
        <div class="faq-item ${idx === 0 ? "open" : ""}">
          <button type="button" class="faq-q">
            <span>${item.q}</span>
            <span class="faq-chev">▾</span>
          </button>
          <div class="faq-a"><p>${item.a}</p></div>
        </div>`,
      )
      .join("");
    wrap.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.parentElement?.classList.toggle("open");
      });
    });
  }

  function renderComparisons() {
    const wrap = document.getElementById("compareGrid");
    if (!wrap) return;
    wrap.innerHTML = COMPARISONS.map(
      (c) => `
      <a href="#features" class="cmp-card" style="background:${c.grad}">
        <div class="cmp-icons">
          <span class="cmp-orb kiya">K</span>
          <span class="cmp-orb rival">${c.badge}</span>
        </div>
        <div class="cmp-foot">
          <span>KiyaBot vs ${c.name}</span>
          <span>→</span>
        </div>
      </a>`,
    ).join("");
  }

  function applyLanguage(next) {
    lang = next;
    document.documentElement.lang = next;
    document.documentElement.dir = next === "fa" ? "rtl" : "ltr";
    const lbl = document.getElementById("langLabel");
    if (lbl) lbl.textContent = next === "fa" ? "EN" : "FA";

    const dict = I18N[next];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.innerHTML = dict[key];
    });
    renderFaqs();
    applyDownloadUI();
  }

  // ==================== INTERACTIVE AGENT MACHINE ====================
  function initAgentMachine() {
    const matrixCanvas = document.getElementById("matrixCanvas");
    const voiceCanvas = document.getElementById("voiceGrill");
    if (!matrixCanvas || !voiceCanvas) return;

    const mCtx = matrixCanvas.getContext("2d");
    const vCtx = voiceCanvas.getContext("2d");
    let activeProvider = "Claude";
    let activeAgent = "Kiya";
    let matrixColor = "#b79bff";
    let knobLevel = 0.65;
    let playing = true;
    let routineOn = true;
    let blinkTimer = 0;

    const captionEl = document.getElementById("machCaption");
    const updateCaption = () => {
      if (captionEl) {
        captionEl.innerHTML = `<b>${activeAgent}</b> is working with <b>${activeProvider}</b>.`;
      }
    };

    document.querySelectorAll(".keycap").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".keycap").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeProvider = btn.dataset.provider || "Claude";
        matrixColor =
          activeProvider === "Claude" ? "#ff8a5b" : activeProvider === "Codex" ? "#e4e4e7" : "#c0a3ff";
        updateCaption();
      });
    });

    const knob = document.getElementById("voiceKnob");
    const ptr = document.getElementById("knobPointer");
    knob?.addEventListener("click", () => {
      knobLevel = knobLevel >= 1 ? 0.25 : +(knobLevel + 0.25).toFixed(2);
      const deg = (knobLevel - 0.5) * 180;
      knob.style.transform = `rotate(${deg}deg)`;
      if (ptr) ptr.style.opacity = "1";
    });

    document.querySelectorAll(".patch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".patch-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeAgent = btn.dataset.agent || "Kiya";
        const ca = document.getElementById("cableA");
        const cb = document.getElementById("cableB");
        const cc = document.getElementById("cableC");
        if (activeAgent === "Kiya") {
          ca?.setAttribute("stroke", "#a68cff");
          cb?.setAttribute("stroke", "#f46c3a");
          cc?.setAttribute("stroke", "#47474e");
        } else if (activeAgent === "Nova") {
          ca?.setAttribute("stroke", "#47474e");
          cb?.setAttribute("stroke", "#38bdf8");
          cc?.setAttribute("stroke", "#a68cff");
        } else {
          ca?.setAttribute("stroke", "#67dfa0");
          cb?.setAttribute("stroke", "#47474e");
          cc?.setAttribute("stroke", "#f46c3a");
        }
        updateCaption();
      });
    });

    const routineBtn = document.getElementById("routineToggle");
    routineBtn?.addEventListener("click", () => {
      routineOn = !routineOn;
      routineBtn.classList.toggle("on", routineOn);
      const clock = document.getElementById("flipClock");
      if (clock) clock.style.opacity = routineOn ? "1" : "0.4";
    });

    const playBtn = document.getElementById("machPlayBtn");
    playBtn?.addEventListener("click", () => {
      playing = !playing;
      playBtn.textContent = playing ? "❚❚" : "▶";
    });

    function drawFrame(now) {
      // CRT pixel dot-matrix face
      mCtx.clearRect(0, 0, matrixCanvas.width, matrixCanvas.height);
      const cols = 18;
      const rows = 14;
      const cw = matrixCanvas.width / cols;
      const ch = matrixCanvas.height / rows;
      if (playing) blinkTimer = (now * 0.001) % 4.2;
      const isBlink = blinkTimer > 3.92;

      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const leftEye = x >= 3 && x <= 5 && (isBlink ? y === 6 : y >= 4 && y <= 8);
          const rightEye = x >= 12 && x <= 14 && (isBlink ? y === 6 : y >= 4 && y <= 8);
          const cheek = (x === 2 || x === 3 || x === 14 || x === 15) && y === 9;
          const smile =
            (x >= 7 && x <= 10 && y === 10) || ((x === 6 || x === 11) && y === 9);
          const corner = (x === 0 || x === cols - 1) && (y === 0 || y === rows - 1);

          let fill = "rgba(255,255,255,0.04)";
          if (leftEye || rightEye || smile) fill = matrixColor;
          else if (cheek) fill = "#fb7185";
          else if (corner) fill = "rgba(255,107,53,0.4)";

          mCtx.fillStyle = fill;
          mCtx.fillRect(x * cw + 2, y * ch + 2, cw - 4, ch - 4);
        }
      }

      // Live Voice perforated grill + EQ wave
      vCtx.clearRect(0, 0, voiceCanvas.width, voiceCanvas.height);
      const gCols = 11;
      const gRows = 8;
      const gx = voiceCanvas.width / gCols;
      const gy = voiceCanvas.height / gRows;
      for (let r = 0; r < gRows; r += 1) {
        for (let c = 0; c < gCols; c += 1) {
          const cx = c * gx + gx * 0.5;
          const cy = r * gy + gy * 0.5;
          const distCenter = Math.hypot((c - 5) / 4.2, (r - 3.5) / 3.2);
          const wave = playing
            ? 0.55 + 0.45 * Math.sin(now * 0.008 + c * 0.8 + Math.abs(r - 3.5))
            : 0.2;
          const active = distCenter < wave * (0.65 + knobLevel * 0.7);
          vCtx.fillStyle = active ? "#fef08a" : "rgba(25, 10, 4, 0.55)";
          vCtx.beginPath();
          vCtx.arc(cx, cy, 3.2, 0, Math.PI * 2);
          vCtx.fill();
        }
      }

      requestAnimationFrame(drawFrame);
    }
    requestAnimationFrame(drawFrame);
  }

  // ==================== PLUSH HEXAGON MOSAIC BANNER ====================
  function initHexMosaic() {
    const canvas = document.getElementById("hexMosaic");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const PALETTE = [
      "#e05252", "#47a8ff", "#48cc7b", "#f1bc4b", "#a98bff",
      "#ee6fa8", "#3fd0b5", "#f4834b", "#7885f6", "#5bd38a",
    ];

    let tiles = [];
    function build() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(320, Math.floor(rect.width * dpr));
      canvas.height = Math.max(360, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      const r = 46;
      const dx = r * 1.72;
      const dy = r * 1.5;
      tiles = [];
      let row = 0;
      for (let y = -r; y < h + r; y += dy) {
        const offset = row % 2 === 1 ? dx / 2 : 0;
        for (let x = -r; x < w + r; x += dx) {
          const seed = Math.abs(Math.sin((x + 13) * 12.9898 + (y + 7) * 78.233));
          tiles.push({
            x: x + offset,
            y,
            color: PALETTE[Math.floor(seed * PALETTE.length)],
            mood: seed > 0.72 ? "happy" : seed > 0.42 ? "wide" : "flat",
            blinkPhase: seed * 10,
            lookX: (seed - 0.5) * 8,
          });
        }
        row += 1;
      }
    }

    function hexPath(cx, cy, radius) {
      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        const px = cx + Math.cos(a) * radius;
        const py = cy + Math.sin(a) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function draw(now) {
      const t = now * 0.001;
      ctx.fillStyle = "#111113";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (const tile of tiles) {
        const r = 42;
        hexPath(tile.x, tile.y, r);
        const grad = ctx.createRadialGradient(
          tile.x - r * 0.25,
          tile.y - r * 0.3,
          r * 0.12,
          tile.x,
          tile.y,
          r * 1.1,
        );
        grad.addColorStop(0, "rgba(255,255,255,0.28)");
        grad.addColorStop(0.28, tile.color);
        grad.addColorStop(1, "rgba(0,0,0,0.45)");
        ctx.fillStyle = tile.color;
        ctx.fill();
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = "rgba(0,0,0,0.55)";
        ctx.lineWidth = 4;
        ctx.stroke();

        // Blinking paired cute plush eyes
        const blink = ((t + tile.blinkPhase) % 4.5) > 4.25;
        ctx.fillStyle = "#fff8ef";
        const ex = tile.x + tile.lookX * 0.6;
        const ey = tile.y;
        const eh = blink ? 2.5 : tile.mood === "wide" ? 16 : tile.mood === "flat" ? 5 : 13;
        const ew = tile.mood === "flat" ? 11 : 7;

        ctx.beginPath();
        ctx.roundRect(ex - 11 - ew / 2, ey - eh / 2, ew, eh, 6);
        ctx.roundRect(ex + 11 - ew / 2, ey - eh / 2, ew, eh, 6);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    build();
    window.addEventListener("resize", build);
    requestAnimationFrame(draw);
  }

  // ==================== INTERACTIVE UI WIRING ====================
  document.addEventListener("DOMContentLoaded", () => {
    renderComparisons();
    applyLanguage("en");
    hydrateGitHubMeta();
    initAgentMachine();
    initHexMosaic();

    // Language toggle
    document.getElementById("langToggle")?.addEventListener("click", () => {
      applyLanguage(lang === "en" ? "fa" : "en");
    });

    // Split download dropdown
    const caret = document.getElementById("heroDlCaret");
    const menu = document.getElementById("heroDlMenu");
    caret?.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = menu?.hidden ?? false;
      if (menu) menu.hidden = !willOpen;
      caret.setAttribute("aria-expanded", String(willOpen));
    });
    document.addEventListener("click", () => {
      if (menu) menu.hidden = true;
      caret?.setAttribute("aria-expanded", "false");
    });

    // Direct binary downloads
    document.querySelectorAll(".js-direct-download").forEach((el) => {
      el.addEventListener("click", (e) => {
        const os = el.dataset.os || "auto";
        const target = resolveDownloadUrl(os);
        if (/\.(exe|AppImage)$/i.test(target)) {
          e.preventDefault();
          triggerDirectDownload(target);
        }
      });
    });

    // Workflow approve button
    const approveBtn = document.getElementById("wfApproveBtn");
    approveBtn?.addEventListener("click", () => {
      approveBtn.classList.add("done");
      approveBtn.textContent = "Approved ✓";
    });

    // Provider switch preview
    const switchSel = document.getElementById("providerSwitchMock");
    switchSel?.addEventListener("change", () => {
      const p = switchSel.value;
      const t1 = document.getElementById("switchProvTag");
      const t2 = document.getElementById("switchProvTag2");
      if (t1) t1.textContent = `${p} · 9:58`;
      if (t2) t2.textContent = `${p} · 10:04`;
    });

    // Teams stacked cards index
    document.querySelectorAll(".t-idx").forEach((btn) => {
      btn.addEventListener("click", () => {
        const step = btn.dataset.step;
        document.querySelectorAll(".t-idx").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.querySelectorAll(".pastel-card").forEach((card) => {
          card.classList.toggle("active", card.dataset.step === step);
        });
      });
    });

    // Copy Worker deploy command
    const copyBtn = document.getElementById("copyWorkerBtn");
    copyBtn?.addEventListener("click", async () => {
      const cmd = document.getElementById("workerCmdText")?.textContent || "";
      try {
        await navigator.clipboard.writeText(cmd);
        copyBtn.textContent = "Copied ✓";
        setTimeout(() => (copyBtn.textContent = "Copy"), 1800);
      } catch {
        copyBtn.textContent = "Ready";
      }
    });
  });
})();
