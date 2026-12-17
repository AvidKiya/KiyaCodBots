(() => {
  const PRIMARY_REPO = "KiyaHub/KiyaBot";
  const FALLBACK_REPO = "AvidKiya/KiyaHub";

  const FALLBACK_RELEASE = {
    repo: FALLBACK_REPO,
    stars: 0,
    tag: "v0.93.0",
    windowsUrl: "https://github.com/AvidKiya/KiyaHub/releases/download/v0.93.0/KiyaBot-0.93.0-x64.exe",
    windowsSize: "257 MB",
    linuxUrl: "https://github.com/AvidKiya/KiyaHub/releases/download/v0.93.0/KiyaBot-0.93.0-x86_64.AppImage",
    linuxSize: "271 MB",
    androidUrl: "https://github.com/AvidKiya/KiyaHub/releases/download/v0.93.0/KiyaBot-2.2.0-android-arm64-UNOFFICIAL-TEST.apk",
    androidSize: "144 MB",
    androidSha: "https://github.com/AvidKiya/KiyaHub/releases/download/v0.93.0/KiyaBot-2.2.0-android-arm64-UNOFFICIAL-TEST.sha256",
    shaUrl: "https://github.com/AvidKiya/KiyaHub/releases/download/v0.93.0/SHA256SUMS.txt",
    releasesPage: "https://github.com/AvidKiya/KiyaHub/releases",
  };

  let release = { ...FALLBACK_RELEASE };
  let currentLang = "en";
  let activeAgentId = "kiya";
  let sidebarFilter = "all";
  let simRunning = true;
  let simTimer = null;
  let globalSquadMood = "idle";

  const AGENTS = [
    {
      id: "kiya", name: "Kiya", role: "Chief Orchestrator",
      shape: "squircle", color: "#14f1c6", secondary: "#00d4ff", orbit: "dual", mood: "idle",
      model: "Claude 4 Sonnet", unread: 0,
      desc: "Breaks ambitious goals into clean execution plans, coordinates all 5 specialists, and ships releases on time.",
      task: "Coordinating v0.93.0 release verification", progress: 84,
      messages: [
        { role: "agent", trace: "2 steps · 1.1s · workspace.scan()", text: "Welcome to KiyaBot! All 6 live 3D orbital companions are online and connected locally. Hover over us to wink, click to boop, or ask me to plan a launch!" },
      ],
    },
    {
      id: "nova", name: "Nova", role: "Principal Engineer",
      shape: "hexagone", color: "#00d4ff", secondary: "#6366f1", orbit: "diamond", mood: "idle",
      model: "Codex (o3-pro)", unread: 1,
      desc: "Designs modular TypeScript, Python & Rust architectures, catches subtle regressions, and ships clean PRs.",
      task: "Auditing Durable Object alarm() cleanup", progress: 68,
      messages: [
        { role: "agent", trace: "3 steps · 1.8s · relay/src/index.ts", text: "Relay Worker v2.0.0 compiled cleanly at 23.64 KiB (gzip 6.13 KiB). Separate desktop & mobile 256-bit tokens are enforced on every WebSocket upgrade." },
      ],
    },
    {
      id: "sayeh", name: "Sayeh", role: "Deep Researcher",
      shape: "galet", color: "#9b7bff", secondary: "#e879f9", orbit: "aurora", mood: "thinking",
      model: "Gemini 3.1 Pro", unread: 2,
      desc: "Synthesizes papers, benchmarks, and docs into crisp, structured briefings backed by primary sources.",
      task: "Comparing Unsloth Q4_K_M vs IQ4_XS speed", progress: 91,
      messages: [
        { role: "agent", trace: "4 steps · 2.4s · hf.benchmarks()", text: "On 16 GB RAM, Qwen3-14B UD-IQ4_XS delivers strong reasoning while leaving headroom for browser tabs. Check the Local AI tab to generate your exact command." },
      ],
    },
    {
      id: "artin", name: "Artin", role: "Creative Director",
      shape: "nuage", color: "#f472b6", secondary: "#fbbf24", orbit: "halo", mood: "happy",
      model: "Claude 4 Sonnet", unread: 0,
      desc: "Crafts bold product identities, crisp UI layouts, and natural copy across all 18 locales.",
      task: "Refining 18-language RTL/LTR spacing", progress: 76,
      messages: [
        { role: "agent", trace: "1 step · 0.7s · brand.tokens", text: "Our new official orbital crown logo and live 60 FPS googly 3D plush engine are synced across desktop, mobile, and kiyahub.pages.dev." },
      ],
    },
    {
      id: "radar", name: "Radar", role: "Security & QA Sentinel",
      shape: "losange", color: "#fbbf24", secondary: "#fb7185", orbit: "radar", mood: "idle",
      model: "Codex (o3-pro)", unread: 1,
      desc: "Hunts vulnerabilities, token leaks, replay risks, and edge cases before anything reaches production.",
      task: "Stress-testing 5-strike 429 lockout", progress: 96,
      messages: [
        { role: "agent", trace: "5 steps · 2.9s · audit.zeroTrust()", text: "Security audit passed: fail-closed 503 when RELAY_ADMIN_KEY is missing, 409 single-device lock per role, 429 lockout after 5 bad tokens, and authenticated /status." },
      ],
    },
    {
      id: "soroush", name: "Soroush", role: "Automation & Ops",
      shape: "capsule", color: "#34d399", secondary: "#00d4ff", orbit: "satellite", mood: "happy",
      model: "Unsloth Qwen3-14B (Local)", unread: 0,
      desc: "Builds Cloudflare Pages/Workers pipelines, GitHub release builds, and offline Ollama/llama.cpp runners.",
      task: "Monitoring Windows, Linux & APK artifacts", progress: 88,
      messages: [
        { role: "agent", trace: "2 steps · 1.0s · gh.releases()", text: "Windows .exe (257 MB), Linux .AppImage (271 MB), and Android arm64 .apk (144 MB) are all indexed with SHA-256 verification." },
      ],
    },
  ];

  const SIM_EVENTS = [
    { id: "nova", state: "Writing tests", mood: "thinking", ticker: "patched WebSocket subprotocol token check.", task: "Verifying Sec-WebSocket-Protocol auth" },
    { id: "sayeh", state: "Benchmarking", mood: "thinking", ticker: "scored Unsloth Dynamic 2.0 on 16 GB RAM.", task: "Measuring tokens/sec across 3 GGUFs" },
    { id: "radar", state: "Auditing", mood: "idle", ticker: "verified 409 hijack lock on RelayRoom.", task: "Running automated token replay checks" },
    { id: "artin", state: "Polishing", mood: "happy", ticker: "checked RTL alignment for Persian, Arabic & Hebrew.", task: "Auditing CJK & Thai line wrapping" },
    { id: "soroush", state: "Deploying", mood: "happy", ticker: "synced kiyahub.pages.dev & APK checksums.", task: "Checking Cloudflare Pages edge headers" },
    { id: "kiya", state: "Delegating", mood: "wink", ticker: "handed security sign-off from Nova to Radar.", task: "Reviewing v1.0 launch checklist" },
  ];

  const FAQS = {
    en: [
      { q: "Is KiyaBot free to use?", a: "Yes. KiyaBot is completely free for personal use under PolyForm Noncommercial 1.0.0 with every desktop, local model, Android, and Worker feature unlocked." },
      { q: "Where do direct downloads come from?", a: "The site detects your OS and checks GitHub Releases for KiyaHub/KiyaBot (with seamless fallback to AvidKiya/KiyaHub during account migration). Windows .exe, Linux .AppImage, and Android arm64 .apk download directly with SHA-256 checksums." },
      { q: "Is the Android app released?", a: "Yes — Android v2.2.0 arm64 test APK (144 MB) is attached directly to the latest GitHub release, ready to install and pair with your hardened Cloudflare Worker." },
      { q: "Can anyone unauthorized enter my Cloudflare Worker?", a: "No. Worker Relay v2.0.0 is fail-closed (HTTP 503 until RELAY_ADMIN_KEY >= 16 chars is configured). It uses separate 256-bit SHA-256 hashed desktop/mobile tokens, 1-device-per-role lock (409), 5-fail 15-min lockout (429), authenticated /status, instant DELETE revocation, and alarm() TTL wipe." },
      { q: "How many languages does KiyaBot support?", a: "All 18 languages from KiyaBot's i18n suite: English, Persian, Arabic, Hebrew, Turkish, German, French, Spanish, Italian, Dutch, Polish, Portuguese, Russian, Simplified/Traditional Chinese, Japanese, Korean, and Thai — with full RTL mirroring." },
      { q: "Are the live 3D characters interactive?", a: "Yes! Every agent is rendered live at 60 FPS with kiyabot-3d.js: eyes follow your cursor, they blink, breathe, wink on hover, show thinking bubbles while replying, and burst glowing stars when clicked." },
    ],
    fa: [
      { q: "آیا کیابات رایگان است؟", a: "بله. کیابات برای استفاده‌ی شخصی تحت لایسنس PolyForm Noncommercial 1.0.0 کاملاً رایگان است." },
      { q: "فایل‌های دانلود مستقیم از کجا گرفته می‌شوند؟", a: "سایت سیستم‌عامل شما را تشخیص می‌دهد و ابتدا github.com/KiyaHub/KiyaBot (و در صورت مهاجرت فعلاً AvidKiya/KiyaHub) را بررسی کرده و فایل‌های .exe ویندوز، .AppImage لینوکس و .apk اندروید را مستقیم همراه با SHA-256 دانلود می‌کند." },
      { q: "آیا اپلیکیشن اندروید منتشر شده است؟", a: "بله — فایل KiyaBot-2.2.0-android-arm64-UNOFFICIAL-TEST.apk (حجم ۱۴۴ مگابایت) مستقیم روی آخرین ریلیز قرار دارد و می‌توانید همین الان دانلودش کنید." },
      { q: "آیا کسی می‌تواند بدون اجازه وارد سرور Cloudflare Worker من شود؟", a: "خیر. نسخه‌ی ۲.۰ به‌صورت پیش‌فرض قفل است (۵۰۳ تا تنظیم RELAY_ADMIN_KEY)، توکن‌های ۲۵۶ بیتی مجزا با هش SHA-256 دارد، هر نقش را به ۱ دستگاه قفل می‌کند (۴۰۹)، بعد از ۵ خطا ۱۵ دقیقه قفل می‌شود (۴۲۹) و پس از انقضا تمام داده‌ها را با alarm() پاک می‌کند." },
      { q: "چند زبان پشتیبانی می‌شود؟", a: "هر ۱۸ زبان کیابات با ترجمه‌ی کامل تمام بخش‌ها: فارسی، عربی، عبری (RTL کامل)، انگلیسی، ترکی، آلمانی، فرانسوی، اسپانیایی، ایتالیایی، هلندی، لهستانی، پرتغالی، روسی، چینی ساده/سنتی، ژاپنی، کره‌ای و تایلندی." },
      { q: "آیا کاراکترهای ۳بُعدی گوگولی تعاملی هستند؟", a: "بله! هر ۶ ایجنت با kiyabot-3d.js به‌صورت زنده با ۶۰ فریم رندر می‌شوند: چشم‌هایشان ماوس را دنبال می‌کند، پلک می‌زنند، نفس می‌کشند، موقع هاور چشمک می‌زنند، موقع پاسخ‌دادن حباب فکر نشان می‌دهند و با کلیک ستاره می‌پاشند." },
    ],
  };

  const OS_ICONS = {
    windows: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3 5.5 10.5 4v7.2H3V5.5Zm8.5-1.7L21 2.2v9H11.5V3.8ZM3 12.3h7.5v7.3L3 18.2v-5.9Zm8.5 0H21v9.5l-9.5-1.5v-8Z"/></svg>',
    linux: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c-2.2 0-3.4 1.9-3.4 4.2 0 1.3-.2 2.4-.9 3.6-1 1.7-2.2 3.8-1.9 6.3.1 1 .5 1.9 1.2 2.5-.6.4-1.2.9-1.1 1.6.1.8 1.2 1.1 2.3 1 .8-.1 1.6-.5 2.1-.5h3.4c.5 0 1.3.4 2.1.5 1.1.1 2.2-.2 2.3-1 .1-.7-.5-1.2-1.1-1.6.7-.6 1.1-1.5 1.2-2.5.3-2.5-.9-4.6-1.9-6.3-.7-1.2-.9-2.3-.9-3.6C15.4 3.9 14.2 2 12 2Z"/></svg>',
    android: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 9.5 19.3 6.5a.5.5 0 0 0-.86-.5L16.7 9a9.6 9.6 0 0 0-9.4 0L5.56 6a.5.5 0 0 0-.86.5l1.7 3A8.2 8.2 0 0 0 3 16h18a8.2 8.2 0 0 0-3.4-6.5ZM9 13.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm6 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/></svg>',
    macos: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.7 19.5c-.8 1.2-1.7 2.4-3.1 2.4-1.3 0-1.8-.8-3.3-.8-1.5 0-2 .8-3.3.8-1.3 0-2.3-1.3-3.1-2.5C4.2 17 2.9 12.4 4.7 9.4c.9-1.5 2.4-2.5 4.1-2.5 1.3 0 2.5.9 3.3.9.8 0 2.3-1.1 3.9-.9.7 0 2.6.3 3.8 2-.1.1-2.3 1.3-2.3 4 0 3.2 2.8 4.3 2.8 4.3 0 .1-.4 1.5-1.6 2.3Z"/></svg>',
  };

  function tr(key) {
    return window.KIYABOT_I18N?.[currentLang]?.[key] ?? window.KIYABOT_I18N?.en?.[key] ?? key;
  }

  function detectOS() {
    const ua = (navigator.userAgentData?.platform || navigator.userAgent || "").toLowerCase();
    if (ua.includes("android")) return "android";
    if (ua.includes("linux")) return "linux";
    if (ua.includes("mac")) return "macos";
    return "windows";
  }

  function osUrl(os) {
    const target = os === "auto" ? detectOS() : os;
    if (target === "linux") return release.linuxUrl;
    if (target === "android") return release.androidUrl;
    if (target === "macos") return `https://github.com/${release.repo}#readme`;
    return release.windowsUrl;
  }

  function formatMb(bytes) {
    return `${Math.round(bytes / (1024 * 1024))} MB`;
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function botCanvasHtml(a, cls, size, moodOverride) {
    const m = moodOverride || a.mood || "idle";
    return `<canvas class="${cls}" width="${size}" height="${size}" data-kiyabot-3d data-shape="${a.shape}" data-color="${a.color}" data-secondary="${a.secondary}" data-orbit="${a.orbit}" data-mood="${m}"></canvas>`;
  }

  function mount3D(root = document) {
    window.KiyaBot3D?.mountAll?.(root);
  }

  // ==================== REAL GITHUB STARS + RELEASE SYNC ====================
  function syncDownloadUI() {
    const os = detectOS();
    const primary = document.getElementById("heroDlPrimary");
    const svg = document.getElementById("heroOsSvg");
    const lbl = document.getElementById("heroDlLabel");
    if (svg) svg.innerHTML = OS_ICONS[os] || OS_ICONS.windows;
    if (lbl) {
      lbl.textContent =
        os === "linux" ? tr("dlLin") : os === "android" ? tr("dlAnd") : os === "macos" ? tr("dlMac") : tr("dlWin");
    }
    if (primary) primary.href = osUrl(os);

    document.querySelectorAll(".js-direct-dl").forEach((el) => {
      el.href = osUrl(el.dataset.os || "auto");
    });

    const starEl = document.getElementById("ghStarCount");
    if (starEl) starEl.textContent = String(release.stars);

    const ghLink = document.getElementById("ghRepoLink");
    if (ghLink) ghLink.href = `https://github.com/${release.repo}`;
    const ctaGhLink = document.getElementById("ctaGhLink");
    if (ctaGhLink) ctaGhLink.href = `https://github.com/${release.repo}`;
    const tileMacLink = document.getElementById("tileMacLink");
    if (tileMacLink) tileMacLink.href = `https://github.com/${release.repo}#readme`;
    const tileWorkerLink = document.getElementById("tileWorkerLink");
    if (tileWorkerLink) tileWorkerLink.href = `https://github.com/${release.repo}/tree/main/apps/relay-server`;
    const footDocs = document.getElementById("footDocs");
    if (footDocs) footDocs.href = `https://github.com/${release.repo}#readme`;
    const footUnsloth = document.getElementById("footUnsloth");
    if (footUnsloth) footUnsloth.href = `https://github.com/${release.repo}/blob/main/docs/local-models-unsloth.md`;
    const footIran = document.getElementById("footIran");
    if (footIran) footIran.href = `https://github.com/${release.repo}/blob/main/docs/iranian-providers.md`;
    const footRelay = document.getElementById("footRelay");
    if (footRelay) footRelay.href = `https://github.com/${release.repo}/blob/main/docs/cloudflare-remote-server.md`;
    const footGh = document.getElementById("footGh");
    if (footGh) {
      footGh.href = `https://github.com/${release.repo}`;
      footGh.textContent = `github.com/${release.repo}`;
    }
    const srcBadge = document.getElementById("liveSourceBadge");
    if (srcBadge) srcBadge.textContent = release.repo;
    const tagEl = document.getElementById("liveReleaseTag");
    if (tagEl) tagEl.textContent = release.tag;
    const ddTag = document.getElementById("ddTag");
    if (ddTag) ddTag.textContent = release.tag;

    const ddWin = document.getElementById("ddWinMeta");
    if (ddWin) ddWin.textContent = `${release.tag} · .exe · ${release.windowsSize}`;
    const ddLin = document.getElementById("ddLinMeta");
    if (ddLin) ddLin.textContent = `${release.tag} · .AppImage · ${release.linuxSize}`;
    const ddAnd = document.getElementById("ddAndMeta");
    if (ddAnd) ddAnd.textContent = `v2.2.0 · .apk · ${release.androidSize} (Test)`;

    const tWin = document.getElementById("tileWinMeta");
    if (tWin) tWin.textContent = `x64 Installer · ${release.tag} · ${release.windowsSize}`;
    const tLin = document.getElementById("tileLinMeta");
    if (tLin) tLin.textContent = `x86_64 AppImage · ${release.tag} · ${release.linuxSize}`;
    const tAnd = document.getElementById("tileAndMeta");
    if (tAnd) tAnd.textContent = `arm64 APK · ${release.androidSize} (Test build)`;

    const shaD = document.getElementById("shaDesktopLink");
    if (shaD) shaD.href = release.shaUrl;
    const ddSha = document.getElementById("ddShaLink");
    if (ddSha) ddSha.href = release.shaUrl;
    const shaA = document.getElementById("shaAndroidLink");
    if (shaA) shaA.href = release.androidSha;
    const allRel = document.getElementById("allReleasesLink");
    if (allRel) allRel.href = release.releasesPage;
  }

  async function fetchRepoData(slug) {
    const [repoRes, relRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${slug}`),
      fetch(`https://api.github.com/repos/${slug}/releases/latest`),
    ]);
    if (!repoRes.ok) return false;
    const repo = await repoRes.json();
    release.repo = repo.full_name || slug;
    release.stars = typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0;
    release.releasesPage = `https://github.com/${release.repo}/releases`;

    if (relRes.ok) {
      const rel = await relRes.json();
      const assets = Array.isArray(rel.assets) ? rel.assets : [];
      if (rel.tag_name) release.tag = rel.tag_name;
      const win = assets.find((a) => /\.exe$/i.test(a.name));
      const lin = assets.find((a) => /\.AppImage$/i.test(a.name));
      const apk = assets.find((a) => /\.apk$/i.test(a.name));
      const apkSha = assets.find((a) => /\.sha256$/i.test(a.name));
      const sha = assets.find((a) => /SHA256SUMS\.txt$/i.test(a.name));
      if (win?.browser_download_url) { release.windowsUrl = win.browser_download_url; release.windowsSize = formatMb(win.size); }
      if (lin?.browser_download_url) { release.linuxUrl = lin.browser_download_url; release.linuxSize = formatMb(lin.size); }
      if (apk?.browser_download_url) { release.androidUrl = apk.browser_download_url; release.androidSize = formatMb(apk.size); }
      if (apkSha?.browser_download_url) release.androidSha = apkSha.browser_download_url;
      if (sha?.browser_download_url) release.shaUrl = sha.browser_download_url;
    }
    return true;
  }

  async function hydrateGitHub() {
    try {
      const okPrimary = await fetchRepoData(PRIMARY_REPO);
      if (!okPrimary) await fetchRepoData(FALLBACK_REPO);
    } catch {
      // Keep verified fallback URLs & real 0 stars baseline.
    }
    syncDownloadUI();
  }

  // ==================== 18-LANGUAGE SWITCHER ====================
  function renderLangList(query = "") {
    const list = document.getElementById("langList");
    if (!list) return;
    const q = query.trim().toLowerCase();
    const langs = (window.KIYABOT_LANGS || []).filter(
      (l) => !q || l.name.toLowerCase().includes(q) || l.code.toLowerCase().includes(q),
    );
    list.innerHTML = langs
      .map(
        (l) => `<button type="button" class="lang-opt ${l.code === currentLang ? "active" : ""}" data-code="${l.code}">
          <span>${l.name}</span><code>${l.short}</code>
        </button>`,
      )
      .join("");
    list.querySelectorAll(".lang-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLang(btn.dataset.code);
        const menu = document.getElementById("langMenu");
        if (menu) menu.hidden = true;
      });
    });
  }

  function applyLang(code) {
    const meta = (window.KIYABOT_LANGS || []).find((l) => l.code === code) || { code: "en", dir: "ltr", short: "EN" };
    currentLang = meta.code;
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
    const lbl = document.getElementById("langCodeLabel");
    if (lbl) lbl.textContent = meta.short;
    const search = document.getElementById("langSearch");
    if (search) search.placeholder = tr("langSearch");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = tr(el.dataset.i18n);
    });
    const agentSearch = document.getElementById("agentSearchInput");
    if (agentSearch) agentSearch.placeholder = tr("searchPh");
    const composer = document.getElementById("demoInput");
    if (composer) composer.placeholder = tr("composerPh");

    renderLangList();
    renderShowcaseGrid();
    renderSquadMonitor();
    renderFaq();
    syncDownloadUI();
  }

  // ==================== REAL INTERACTIVE DESKTOP DEMO (LIVE 3D!) ====================
  function renderSidebar() {
    const wrap = document.getElementById("agentSidebarList");
    if (!wrap) return;
    const q = (document.getElementById("agentSearchInput")?.value || "").trim().toLowerCase();
    const filtered = AGENTS.filter((a) => {
      if (sidebarFilter === "unread" && a.unread === 0) return false;
      if (q && !a.name.toLowerCase().includes(q) && !a.role.toLowerCase().includes(q)) return false;
      return true;
    });
    wrap.innerHTML = filtered
      .map(
        (a) => `<button type="button" class="sb-agent ${a.id === activeAgentId ? "active" : ""}" data-agent="${a.id}">
          ${botCanvasHtml(a, "sb-bot-canvas", 42)}
          <div class="sb-agent-meta">
            <div class="sb-agent-top">
              <b>${a.name}</b>
              ${a.unread > 0 ? `<span class="unread-dot">${a.unread}</span>` : ""}
            </div>
            <p>${escapeHtml(a.task)}</p>
          </div>
        </button>`,
      )
      .join("");
    wrap.querySelectorAll(".sb-agent").forEach((btn) => {
      btn.addEventListener("click", () => selectAgent(btn.dataset.agent));
    });
    mount3D(wrap);
  }

  function syncActiveHeaderCanvas(agent, mood) {
    const canvas = document.getElementById("activeAgentCanvas");
    if (!canvas || !window.KiyaBot3D) return;
    window.KiyaBot3D.mount(canvas, {
      shape: agent.shape,
      color: agent.color,
      secondary: agent.secondary,
      orbitStyle: agent.orbit,
      mood: mood || agent.mood,
    });
  }

  function renderChat() {
    const agent = AGENTS.find((a) => a.id === activeAgentId) || AGENTS[0];
    syncActiveHeaderCanvas(agent);
    document.getElementById("activeAgentName").textContent = agent.name;
    document.getElementById("activeAgentRole").textContent = agent.role;
    const modelSel = document.getElementById("demoModelSelect");
    if (modelSel) modelSel.value = agent.model;

    const stream = document.getElementById("chatStream");
    if (!stream) return;
    stream.innerHTML = agent.messages
      .map(
        (m) => `<div class="msg ${m.role}">
          ${m.role === "agent" ? botCanvasHtml(agent, "msg-bot-canvas", 34) : ""}
          <div class="msg-bubble">
            ${m.trace ? `<span class="msg-trace">▸ ${escapeHtml(m.trace)}</span><br/>` : ""}
            <span>${escapeHtml(m.text)}</span>
            <span class="msg-meta">${m.role === "user" ? "You" : `${agent.name} · ${agent.model}`}</span>
          </div>
        </div>`,
      )
      .join("");
    stream.scrollTop = stream.scrollHeight;
    mount3D(stream);
  }

  function selectAgent(id) {
    activeAgentId = id;
    const a = AGENTS.find((x) => x.id === id);
    if (a) a.unread = 0;
    switchDemoView("chat");
    renderSidebar();
    renderChat();
  }

  function switchDemoView(view) {
    document.querySelectorAll(".rail-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    document.querySelectorAll(".win-view").forEach((v) => v.classList.toggle("active", v.id === `view-${view}`));
    if (view === "squad") mount3D(document.getElementById("view-squad"));
    if (view === "chat") mount3D(document.getElementById("view-chat"));
  }

  function buildAgentReply(agent, prompt) {
    const p = prompt.toLowerCase();
    if (p.includes("worker") || p.includes("security") || p.includes("audit")) {
      return {
        trace: "4 steps · 1.6s · security.audit(apps/relay-server)",
        text: `Relay Worker v2.0.0 verified: (1) Fail-closed HTTP 503 if RELAY_ADMIN_KEY < 16 chars, (2) separate 256-bit desktop/mobile tokens (SHA-256 hashed), (3) 409 single-device lock per role, (4) 429 lockout after 5 bad tokens, and (5) alarm() auto-wipe on TTL expiry.`,
      };
    }
    if (p.includes("gguf") || p.includes("unsloth") || p.includes("model") || p.includes("ram")) {
      return {
        trace: "3 steps · 1.2s · unsloth.recommend(16GB)",
        text: `Recommended for 16 GB RAM: unsloth/Qwen3-14B-GGUF (UD-IQ4_XS, ~8.2 GB). Run: ollama run hf.co/unsloth/Qwen3-14B-GGUF:Q4_K_M — or open the Local AI tab to drag RAM/VRAM sliders live.`,
      };
    }
    if (p.includes("handoff") || p.includes("nova") || p.includes("radar")) {
      const nova = AGENTS.find((a) => a.id === "nova");
      if (nova) {
        nova.unread += 1;
        nova.mood = "happy";
        nova.messages.push({ role: "agent", trace: `handoff from ${agent.name}`, text: `Picked up "${prompt}" — ready to patch and submit for Radar's audit.` });
      }
      renderSidebar();
      return {
        trace: "2 steps · 0.9s · squad.handoff(nova, radar)",
        text: `Handed off to Nova and notified Radar. Check Nova's unread badge in the sidebar — the full context transferred cleanly.`,
      };
    }
    return {
      trace: `2 steps · 1.1s · ${agent.id}.respond()`,
      text: `[${agent.name} via ${agent.model}] Got "${prompt}". Step 1: check workspace state & tests. Step 2: execute safely with local-first storage. Try switching agents or hitting "Run Pipeline" in Workflows to watch the whole team coordinate.`,
    };
  }

  function handleSendMessage(text) {
    const clean = text.trim();
    if (!clean) return;
    const agent = AGENTS.find((a) => a.id === activeAgentId) || AGENTS[0];
    agent.messages.push({ role: "user", text: clean });
    agent.mood = "thinking";
    renderChat();

    const stateEl = document.getElementById("activeAgentState");
    if (stateEl) stateEl.textContent = "● Thinking...";
    syncActiveHeaderCanvas(agent, "thinking");
    setTimeout(() => {
      const reply = buildAgentReply(agent, clean);
      agent.messages.push({ role: "agent", ...reply });
      agent.mood = "happy";
      if (stateEl) stateEl.textContent = "● Online";
      renderChat();
      syncActiveHeaderCanvas(agent, "happy");
      setTimeout(() => {
        if (agent.id === activeAgentId) {
          agent.mood = "idle";
          syncActiveHeaderCanvas(agent, "idle");
        }
      }, 2800);
    }, 680);
  }

  function renderSquadMonitor() {
    const grid = document.getElementById("squadMonitorGrid");
    if (!grid) return;
    grid.innerHTML = AGENTS.map(
      (a) => `<div class="mon-card">
        <div class="mon-head">
          ${botCanvasHtml(a, "mon-bot-canvas", 52)}
          <div><b>${a.name}</b><small>${a.role}</small></div>
        </div>
        <div class="prog-bar"><div class="prog-fill" style="width:${a.progress}%"></div></div>
        <small style="color:var(--ink-dim);font-size:0.74rem">${escapeHtml(a.task)} (${a.progress}%)</small>
        <button type="button" class="btn-glass-sm" data-open-agent="${a.id}">${tr("chatWith")}</button>
      </div>`,
    ).join("");
    grid.querySelectorAll("[data-open-agent]").forEach((btn) => {
      btn.addEventListener("click", () => selectAgent(btn.dataset.openAgent));
    });
    mount3D(grid);
  }

  function renderShowcaseGrid() {
    const grid = document.getElementById("agentsShowcaseGrid");
    if (!grid) return;
    grid.innerHTML = AGENTS.map(
      (a) => `<article class="agent-card" style="--card-accent:${a.color}">
        <div class="agent-portrait">
          ${botCanvasHtml(a, "card-bot-canvas", 190, globalSquadMood === "idle" ? a.mood : globalSquadMood)}
          <span class="card-boop-hint">Hover wink · Click boop</span>
        </div>
        <div class="agent-body">
          <span class="agent-role-tag">${a.role}</span>
          <h3>${a.name}</h3>
          <p>${a.desc}</p>
          <button type="button" class="btn-glass-sm" data-jump-card="${a.id}">${tr("chatWith")} →</button>
        </div>
      </article>`,
    ).join("");
    grid.querySelectorAll("[data-jump-card]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectAgent(btn.dataset.jumpCard);
        document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
      });
    });
    mount3D(grid);
  }

  function renderWorkflows() {
    const wrap = document.getElementById("wfPipeline");
    if (!wrap) return;
    const steps = [
      { n: "1. Plan", a: "Kiya", d: "Break spec into tasks" },
      { n: "2. Research", a: "Sayeh", d: "Verify benchmarks" },
      { n: "3. Build", a: "Nova", d: "Write & typecheck" },
      { n: "4. Audit", a: "Radar", d: "Zero-trust scan" },
      { n: "5. Deploy", a: "Soroush", d: "Pages & APK release" },
    ];
    wrap.innerHTML = steps
      .map(
        (s, i) => `<div class="wf-step" data-wf="${i}">
          <b>${s.n}</b>
          <span style="color:var(--mint)">${s.a}</span>
          <small>${s.d}</small>
          <span class="wf-st">Queued</span>
        </div>`,
      )
      .join("");
  }

  function runWorkflowPipeline() {
    const btn = document.getElementById("runPipelineBtn");
    const cards = Array.from(document.querySelectorAll(".wf-step"));
    cards.forEach((c) => {
      c.classList.remove("running", "done");
      c.querySelector(".wf-st").textContent = "Queued";
    });
    if (btn) btn.disabled = true;

    cards.forEach((c, idx) => {
      setTimeout(() => {
        c.classList.add("running");
        c.querySelector(".wf-st").textContent = "Running...";
      }, idx * 550);
      setTimeout(() => {
        c.classList.remove("running");
        c.classList.add("done");
        c.querySelector(".wf-st").textContent = "Passed ✓";
        if (idx === cards.length - 1 && btn) {
          btn.disabled = false;
          btn.textContent = tr("wfDone") + " ✓";
          setTimeout(() => (btn.textContent = tr("runWf")), 2200);
        }
      }, idx * 550 + 480);
    });
  }

  function renderLocalAdvisor() {
    const ram = Number(document.getElementById("hwRam")?.value || 16);
    const vram = Number(document.getElementById("hwVram")?.value || 8);
    document.getElementById("hwRamVal").textContent = `${ram} GB`;
    document.getElementById("hwVramVal").textContent = `${vram} GB`;
    const budget = Math.max(ram * 0.65, vram * 0.9);
    const recs =
      budget >= 20
        ? [
            { name: "Qwen3-32B Unsloth", quant: "UD-IQ4_XS (~17 GB)", cmd: "ollama run hf.co/unsloth/Qwen3-32B-GGUF:UD-IQ4_XS" },
            { name: "DeepSeek-R1-Distill-32B", quant: "Q4_K_M (~19 GB)", cmd: "ollama run hf.co/unsloth/DeepSeek-R1-Distill-Qwen-32B-GGUF" },
            { name: "Gemma-3-27B-it", quant: "Q4_K_M (~16 GB)", cmd: "ollama run hf.co/unsloth/gemma-3-27b-it-GGUF" },
          ]
        : budget >= 10
          ? [
              { name: "Qwen3-14B Unsloth", quant: "Q4_K_M (~9 GB)", cmd: "ollama run hf.co/unsloth/Qwen3-14B-GGUF:Q4_K_M" },
              { name: "DeepSeek-R1-Distill-14B", quant: "UD-IQ4_XS (~8 GB)", cmd: "ollama run hf.co/unsloth/DeepSeek-R1-Distill-Qwen-14B-GGUF" },
              { name: "Gemma-3-12B-it", quant: "Q4_K_M (~7.5 GB)", cmd: "ollama run hf.co/unsloth/gemma-3-12b-it-GGUF" },
            ]
          : [
              { name: "Qwen3-8B Unsloth", quant: "Q4_K_M (~5 GB)", cmd: "ollama run hf.co/unsloth/Qwen3-8B-GGUF:Q4_K_M" },
              { name: "Llama-3.2-3B-Instruct", quant: "Q4_K_M (~2.2 GB)", cmd: "ollama run hf.co/unsloth/Llama-3.2-3B-Instruct-GGUF" },
              { name: "Gemma-3-4B-it", quant: "Q4_K_M (~2.8 GB)", cmd: "ollama run hf.co/unsloth/gemma-3-4b-it-GGUF" },
            ];
    document.getElementById("localRecs").innerHTML = recs
      .map(
        (r) => `<div class="rec-card">
          <b>${r.name}</b>
          <span class="chip-live">${r.quant}</span>
          <code>${r.cmd}</code>
        </div>`,
      )
      .join("");
  }

  function renderRelayGates() {
    const gates = [
      { t: "RELAY_ADMIN_KEY Gate", s: "503 Fail-Closed" },
      { t: "Role-Bound 256-bit Tokens", s: "SHA-256 Hashed" },
      { t: "Single-Device Slot Lock", s: "409 Hijack Block" },
      { t: "5-Strike Lockout & TTL Wipe", s: "429 + alarm()" },
    ];
    document.getElementById("relayGates").innerHTML = gates
      .map((g) => `<div class="gate-card"><b>${g.t}</b><span class="chip-live">${g.s}</span></div>`)
      .join("");
  }

  function startSimulation() {
    if (simTimer) clearInterval(simTimer);
    let idx = 0;
    simTimer = setInterval(() => {
      if (!simRunning) return;
      const ev = SIM_EVENTS[idx % SIM_EVENTS.length];
      idx += 1;
      const ag = AGENTS.find((a) => a.id === ev.id);
      if (!ag) return;
      ag.task = ev.task;
      ag.mood = ev.mood;
      ag.progress = Math.min(99, Math.max(42, ag.progress + (idx % 2 === 0 ? 5 : -4)));
      const ticker = document.getElementById("demoTicker");
      if (ticker) {
        ticker.innerHTML = `${botCanvasHtml(ag, "ticker-bot-canvas", 32, ev.mood)}<span><b>${ag.name}</b> ${ev.ticker}</span>`;
        mount3D(ticker);
      }
      if (ev.id === activeAgentId) {
        const st = document.getElementById("activeAgentState");
        if (st) st.textContent = `● ${ev.state}`;
        syncActiveHeaderCanvas(ag, ev.mood);
      }
      renderSidebar();
      renderSquadMonitor();
    }, 4200);
  }

  function renderFaq() {
    const wrap = document.getElementById("faqList");
    if (!wrap) return;
    const list = FAQS[currentLang] || FAQS.en;
    wrap.innerHTML = list
      .map(
        (f, i) => `<div class="faq-item ${i === 0 ? "open" : ""}">
          <button type="button" class="faq-q"><span>${f.q}</span><span class="faq-chev">▾</span></button>
          <div class="faq-a"><p>${f.a}</p></div>
        </div>`,
      )
      .join("");
    wrap.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => btn.parentElement?.classList.toggle("open"));
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.KiyaBot3D?.initStarfield?.(document.getElementById("starfieldCanvas"));
    mount3D(document);
    renderShowcaseGrid();
    renderSidebar();
    renderChat();
    renderSquadMonitor();
    renderWorkflows();
    renderLocalAdvisor();
    renderRelayGates();
    applyLang("en");
    hydrateGitHub();
    startSimulation();

    // Global mood switcher on #squad (no public color picker — moods only!)
    document.querySelectorAll("#globalMoodBar .mood-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        globalSquadMood = btn.dataset.mood || "idle";
        document.querySelectorAll("#globalMoodBar .mood-pill").forEach((b) => b.classList.toggle("active", b === btn));
        window.KiyaBot3D?.setGlobalMood?.(globalSquadMood, document.getElementById("agentsShowcaseGrid"));
      });
    });

    // Orbit node jumps into real demo chat
    document.querySelectorAll("[data-jump-agent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectAgent(btn.dataset.jumpAgent);
        document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    // Rail views
    document.querySelectorAll(".rail-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchDemoView(btn.dataset.view));
    });

    // Search + tabs
    document.getElementById("agentSearchInput")?.addEventListener("input", renderSidebar);
    document.querySelectorAll(".sf-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".sf-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        sidebarFilter = tab.dataset.filter;
        renderSidebar();
      });
    });

    // Model dropdown
    document.getElementById("demoModelSelect")?.addEventListener("change", (e) => {
      const a = AGENTS.find((x) => x.id === activeAgentId);
      if (a) a.model = e.target.value;
      renderChat();
    });

    // Composer + quick prompts
    document.getElementById("demoComposer")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("demoInput");
      handleSendMessage(input.value);
      input.value = "";
    });
    document.querySelectorAll(".qp-chip").forEach((c) => {
      c.addEventListener("click", () => handleSendMessage(c.dataset.prompt));
    });

    // Live simulation toggle
    const simBtn = document.getElementById("simToggle");
    simBtn?.addEventListener("click", () => {
      simRunning = !simRunning;
      simBtn.classList.toggle("active", simRunning);
      const lbl = document.getElementById("simLabel");
      if (lbl) lbl.textContent = simRunning ? tr("simPlay") : tr("simPause");
    });

    // Workflow & HW sliders & Worker simulator
    document.getElementById("runPipelineBtn")?.addEventListener("click", runWorkflowPipeline);
    document.getElementById("hwRam")?.addEventListener("input", renderLocalAdvisor);
    document.getElementById("hwVram")?.addEventListener("input", renderLocalAdvisor);
    document.getElementById("simPairBtn")?.addEventListener("click", () => {
      const out = document.getElementById("simPairOutput");
      if (!out) return;
      const rand = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => b.toString(16).padStart(2, "0")).join("").slice(0, n);
      out.hidden = false;
      out.textContent = `SIMULATED · roomId: kb_${rand(16)} | desktopToken: <256-bit hashed> | mobileToken: <256-bit hashed> | TTL: 24h alarm() wipe`;
    });

    // Copy real worker deploy command
    document.getElementById("copyWorkerCmd")?.addEventListener("click", async (e) => {
      const cmd = document.getElementById("workerDeployCmd")?.textContent || "";
      try {
        await navigator.clipboard.writeText(cmd);
        e.target.textContent = "Copied ✓";
        setTimeout(() => (e.target.textContent = "Copy"), 1800);
      } catch {}
    });

    // Language dropdown
    const langBtn = document.getElementById("langBtn");
    const langMenu = document.getElementById("langMenu");
    langBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = langMenu.hidden;
      langMenu.hidden = !willOpen;
      langBtn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) document.getElementById("langSearch")?.focus();
    });
    document.getElementById("langSearch")?.addEventListener("input", (e) => renderLangList(e.target.value));
    langMenu?.addEventListener("click", (e) => e.stopPropagation());

    // Download split dropdown
    const caret = document.getElementById("heroCaret");
    const dlMenu = document.getElementById("heroDlMenu");
    caret?.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = dlMenu.hidden;
      dlMenu.hidden = !willOpen;
      caret.setAttribute("aria-expanded", String(willOpen));
    });
    document.addEventListener("click", () => {
      if (dlMenu) dlMenu.hidden = true;
      if (langMenu) langMenu.hidden = true;
    });

    // Direct downloads (.exe / .AppImage / .apk)
    document.querySelectorAll(".js-direct-dl").forEach((el) => {
      el.addEventListener("click", (e) => {
        const url = osUrl(el.dataset.os || "auto");
        if (/\.(exe|AppImage|apk)$/i.test(url)) {
          e.preventDefault();
          const a = document.createElement("a");
          a.href = url;
          a.setAttribute("download", "");
          a.rel = "noopener";
          document.body.appendChild(a);
          a.click();
          a.remove();
        }
      });
    });
  });
})();
