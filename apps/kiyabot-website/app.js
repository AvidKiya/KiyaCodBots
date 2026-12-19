/* ============================================================
   کیابات — KiyaBot marketing site interactions
   Studio (live agent coloring), hero robot, copy helpers,
   model advisor, relay health test. State persists locally.
   ============================================================ */

import { AGENTS, agentSVG, lighten } from "./agent-svg.js";

/* ------------------------------------------------------------ color utils */

function hexToHsl(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return { h: 0, s: 0, l: 0 };
  const n = Number.parseInt(m[1], 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToHex(h, s, l) {
  const S = s / 100;
  const L = l / 100;
  const c = (1 - Math.abs(2 * L - 1)) * S;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = L - c / 2;
  let rgb = [0, 0, 0];
  if (h < 60) rgb = [c, x, 0];
  else if (h < 120) rgb = [x, c, 0];
  else if (h < 180) rgb = [0, c, x];
  else if (h < 240) rgb = [0, x, c];
  else if (h < 300) rgb = [x, 0, c];
  else rgb = [c, 0, x];
  const to = (v) =>
    Math.round((v + m) * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${to(rgb[0])}${to(rgb[1])}${to(rgb[2])}`;
}

/* ------------------------------------------------------------ site data */

const PALETTES = [
  ["فیروزه", "#14b8a6", "#5eead4"],
  ["یاقوت", "#e11d48", "#fda4af"],
  ["زمرد", "#059669", "#6ee7b7"],
  ["الماس", "#38bdf8", "#e0f2fe"],
  ["یشم", "#16a34a", "#86efac"],
  ["عقیق", "#ea580c", "#fdba74"],
  ["مرجان", "#fb7185", "#fecdd3"],
  ["آماتیست", "#8b5cf6", "#ddd6fe"],
  ["توپاز", "#f59e0b", "#fde68a"],
  ["گارنت", "#b91c1c", "#fca5a5"],
  ["لاجورد", "#1d4ed8", "#93c5fd"],
  ["کهربا", "#d97706", "#fcd34d"],
  ["مروارید", "#e7e5e4", "#cbd5e1"],
  ["اسپینل", "#be185d", "#f9a8d4"],
  ["تورمالین", "#0f766e", "#99f6e4"],
  ["اوپال", "#67e8f9", "#a5f3fc"],
  ["یشم تیره", "#065f46", "#34d399"],
  ["نئون", "#a3e635", "#d9f99d"],
];

const FEATURES = [
  [
    "🤝",
    "ایجنت‌ها تیمی کار می‌کنند",
    "هر ایجنت نام، دستورالعمل و فضای کاری مستقل دارد. ایجنت‌ها به هم پیام می‌دهند، کار تحویل می‌دهند و فایل به اشتراک می‌گذارند.",
  ],
  [
    "🔌",
    "از اشتراک و مدل خودت استفاده کن",
    "Codex، Claude، Gemini، Grok، OpenCode، درگاه‌های ایرانی، Ollama، LM Studio و Unsloth Dynamic GGUF از Hugging Face.",
  ],
  [
    "🔒",
    "ذخیره روی سیستم خودت",
    "گفتگوها، فایل‌ها، تنظیمات رنگ و دادهٔ مرورگر روی کامپیوتر و گوشی خودت ذخیره می‌شوند نه روی سرور ما.",
  ],
  [
    "⚙️",
    "گردش‌کارها (Workflows)",
    "ایجنت‌ها، مدل‌ها و مراحل تأیید را در پایپ‌لاین‌های چندمرحله‌ای ترکیب کن و هر بار دوباره استفاده کن.",
  ],
  [
    "👥",
    "حالت چندنفره و سرور کلادفلر",
    "سرور رلهٔ شخصی‌ات را در ۲ دقیقه روی کلادفلر بساز تا موبایل، دسکتاپ و هم‌تیمی‌هایت مستقیم متصل شوند.",
  ],
  [
    "🔄",
    "عوض کردن مدل بدون از دست رفتن کار",
    "هر لحظه بین مدل‌ها جابه‌جا شو یا Fallback تعریف کن تا وقتی سهمیهٔ یک مدل تمام شد کار متوقف نشود.",
  ],
];

const MODELS = [
  {
    name: "Gemma 3 270M QAT",
    size: 0.28,
    desc: "فوق‌سبک برای اندروید و CPU",
    cmd: "ollama run hf.co/unsloth/gemma-3-270m-it-qat-GGUF:Q4_K_M",
  },
  {
    name: "Qwen3 4B Instruct (Dynamic 2.0)",
    size: 2.7,
    desc: "بهترین فارسی و کدنویسی سبک",
    cmd: "ollama run hf.co/unsloth/Qwen3-4B-Instruct-2507-GGUF:UD-Q4_K_XL",
  },
  {
    name: "Qwen3 4B Thinking",
    size: 2.8,
    desc: "استدلال مرحله‌به‌مرحله در حجم کم",
    cmd: "ollama run hf.co/unsloth/Qwen3-4B-Thinking-2507-GGUF:UD-Q4_K_XL",
  },
  {
    name: "DeepSeek R1-0528 Qwen3 8B",
    size: 5.2,
    desc: "قدرت استدلالی بالا برای ۱۶GB RAM",
    cmd: "ollama run hf.co/unsloth/DeepSeek-R1-0528-Qwen3-8B-GGUF:UD-Q4_K_XL",
  },
  {
    name: "Qwen3 30B-A3B MoE",
    size: 18.6,
    desc: "فوق‌سریع MoE برای سیستم‌های ۳۲GB+",
    cmd: "ollama run hf.co/unsloth/Qwen3-30B-A3B-Instruct-2507-GGUF:UD-Q4_K_XL",
  },
  {
    name: "Qwen3 235B-A22B Thinking",
    size: 59,
    desc: "پرچم‌دار ورک‌استیشن ۹۶–۱۲۸GB",
    cmd: "ollama run hf.co/unsloth/Qwen3-235B-A22B-Thinking-2507-GGUF:UD-IQ1_S",
  },
];

const PROVIDERS = [
  [
    "اول‌ای‌آی (AvalAI)",
    "ایران · ریالی",
    "۴۵۰+ مدل OpenAI / Anthropic / Gemini با پرداخت ریالی",
    "https://api.avalai.ir/v1",
  ],
  ["گپ‌جی‌پی‌تی — داخلی", "ایران · ریالی", "درگاه سریع داخلی با مستندات فارسی", "https://api.gapgpt.ir/v1"],
  ["گپ‌جی‌پی‌تی — CDN خارجی", "ایران · CDN", "مسیر بین‌المللی برای سرورهای خارج", "https://api.gapapi.com/v1"],
  [
    "لیارا (Liara AI)",
    "ایران · فضای کاری",
    "شناسه workspace را جایگزین کنید",
    "https://ai.liara.ir/api/WORKSPACE_ID/v1",
  ],
  [
    "متیس ای‌آی (Metis AI)",
    "ایران · ریالی",
    "درگاه ریالی (خارج: api.tapsage.com)",
    "https://api.metisai.ir/api/v1/wrapper/openai_chat_completion",
  ],
  [
    "آروان‌کلود (ArvanCloud AI)",
    "ایران · ابری",
    "endpoint اختصاصی پنل آروان‌کلود",
    "https://www.arvancloud.ir/fa/products/aiaas/api/openai",
  ],
  ["Hugging Face Router", "جهانی · متن‌باز", "مدل‌های متن‌باز با HF_TOKEN", "https://router.huggingface.co/v1"],
  ["Unsloth Local (llama.cpp)", "محلی · آفلاین", "اجرای ۱۰۰٪ آفلاین GGUF", "http://127.0.0.1:8080/v1"],
];

/* ------------------------------------------------------------ state */

const STORE_KEY = "kiyabot-studio-v1";

const studio = {
  body: "#13c5f1",
  ring: "#2f7cf6",
  h: 168,
  s: 89,
  l: 51,
  shape: "round",
  ringType: "orbit",
  face: "calm",
  name: "کیا",
  selected: "kia",
};

const agents = AGENTS.map((a) => ({ ...a }));

const $ = (sel) => document.querySelector(sel);

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  window.clearTimeout(toast._t);
  toast._t = window.setTimeout(() => el.classList.remove("show"), 2400);
}

async function copyText(text, confirmMsg = "کپی شد ✓") {
  try {
    await navigator.clipboard.writeText(text);
    toast(confirmMsg);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    toast(confirmMsg);
  }
}

function save() {
  try {
    localStorage.setItem(
      STORE_KEY,
      JSON.stringify({
        studio: {
          body: studio.body,
          ring: studio.ring,
          h: studio.h,
          s: studio.s,
          l: studio.l,
          shape: studio.shape,
          ringType: studio.ringType,
          face: studio.face,
          name: studio.name,
          selected: studio.selected,
        },
        agents: agents.map((a) => ({
          id: a.id,
          body: a.body,
          ring: a.ring,
          shape: a.shape,
          ringType: a.ringType,
          face: a.face,
          name: a.name,
        })),
      }),
    );
  } catch {
    /* storage unavailable — site still works for this session */
  }
}

function restore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (Array.isArray(data.agents)) {
      for (const saved of data.agents) {
        const agent = agents.find((a) => a.id === saved.id);
        if (!agent) continue;
        for (const key of ["body", "ring", "shape", "ringType", "face", "name"]) {
          if (typeof saved[key] === "string") agent[key] = saved[key];
        }
      }
    }
    if (data.studio && typeof data.studio === "object") {
      for (const key of ["body", "ring", "shape", "ringType", "face", "name", "selected"]) {
        if (typeof data.studio[key] === "string") studio[key] = data.studio[key];
      }
      if (agents.some((a) => a.id === studio.selected)) {
        const sel = agents.find((a) => a.id === studio.selected);
        const hsl = hexToHsl(studio.body);
        studio.h = hsl.h;
        studio.s = hsl.s;
        studio.l = hsl.l;
        if (sel) studio.name = sel.name;
      }
    }
  } catch {
    /* corrupted state — fall back to defaults */
  }
}

/* ------------------------------------------------------------ renders */

function applyHeroVars() {
  const root = document.documentElement.style;
  root.setProperty("--body", studio.body);
  root.setProperty("--body-light", lighten(studio.body, 0.4));
  root.setProperty("--ring", studio.ring);
}

function renderPreview() {
  const stage = $("#preview-stage");
  const agent = agents.find((a) => a.id === studio.selected) ?? agents[0];
  stage.innerHTML = agentSVG(agent, {
    body: studio.body,
    ring: studio.ring,
    shape: studio.shape,
    ringType: studio.ringType,
    face: studio.face,
  });
  applyHeroVars();
}

function renderAgents() {
  const grid = $("#agents-grid");
  grid.innerHTML = "";
  for (const agent of agents) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "agent-card";
    card.setAttribute("aria-pressed", String(agent.id === studio.selected));
    card.innerHTML = `
      ${agentSVG(agent)}
      <span class="agent-name">${agent.name}</span>
      <span class="agent-role">${agent.role}</span>
      <p class="agent-desc">${agent.desc}</p>
      <span class="agent-actions">
        <span class="btn btn-ghost btn-sm" data-role="pick">شخصیت‌سازی در استودیو</span>
        <span class="btn btn-ghost btn-sm" data-role="copy">کپی پرامپت</span>
      </span>`;
    card.addEventListener("click", (event) => {
      const target = event.target;
      const role = target instanceof HTMLElement ? target.dataset.role : undefined;
      if (role === "copy") {
        event.stopPropagation();
        void copyText(agent.prompt, `پرامپت «${agent.name}» کپی شد ✓`);
        return;
      }
      selectAgent(agent.id);
    });
    grid.appendChild(card);
  }
}

function renderPalettes() {
  const grid = $("#palette-grid");
  grid.innerHTML = "";
  for (const [name, c1, c2] of PALETTES) {
    const swatch = document.createElement("button");
    swatch.type = "button";
    swatch.className = "palette-swatch";
    swatch.style.setProperty("--c1", c1);
    swatch.style.setProperty("--c2", c2);
    swatch.dataset.name = name;
    swatch.setAttribute("role", "option");
    swatch.setAttribute("aria-selected", String(studio.body === c1 && studio.ring === c2));
    swatch.setAttribute("aria-label", `پالت ${name}`);
    swatch.addEventListener("click", () => {
      setBody(c1);
      setRing(c2);
      renderPalettes();
      renderPreview();
    });
    grid.appendChild(swatch);
  }
}

function renderFeatures() {
  $("#features-grid").innerHTML = FEATURES.map(
    ([icon, title, desc]) => `
      <article class="feature-card">
        <div class="feature-icon" aria-hidden="true">${icon}</div>
        <h3>${title}</h3>
        <p>${desc}</p>
      </article>`,
  ).join("");
}

function renderProviders() {
  $("#providers-grid").innerHTML = PROVIDERS.map(
    ([name, badge, desc, url]) => `
      <article class="provider-card">
        <div class="provider-head">
          <h3>${name}</h3>
          <span class="provider-badge">${badge}</span>
        </div>
        <p>${desc}</p>
        <div class="provider-url">
          <code>${url}</code>
          <button class="btn btn-ghost btn-sm" type="button" data-url="${url}">کپی</button>
        </div>
      </article>`,
  ).join("");
  for (const btn of document.querySelectorAll("#providers-grid [data-url]")) {
    btn.addEventListener("click", () => {
      const url = btn.getAttribute("data-url") ?? "";
      void copyText(url, "Base URL کپی شد ✓");
    });
  }
}

function renderModels() {
  const ram = Number($("#ram-select").value);
  const vram = Number($("#vram-select").value);
  $("#models-grid").innerHTML = MODELS.map((model) => {
    const fit = model.size <= ram || (vram > 0 && model.size <= vram);
    return `
      <article class="model-card ${fit ? "fit" : "dim"}">
        <div class="model-top">
          <h3>${model.name}</h3>
          ${fit ? '<span class="model-tag">مناسب</span>' : ""}
        </div>
        <span class="model-size">${model.size} GB</span>
        <p>${model.desc}</p>
        <div class="model-cmd">
          <code>${model.cmd}</code>
          <button class="btn btn-ghost btn-sm" type="button" data-cmd="${model.cmd}">کپی</button>
        </div>
      </article>`;
  }).join("");
  for (const btn of document.querySelectorAll("#models-grid [data-cmd]")) {
    btn.addEventListener("click", () => {
      void copyText(btn.getAttribute("data-cmd") ?? "", "دستور کپی شد ✓");
    });
  }
}

/* ------------------------------------------------------------ studio sync */

function syncControls() {
  $("#body-color").value = studio.body;
  $("#body-hex").value = studio.body;
  $("#ring-color").value = studio.ring;
  $("#ring-hex").value = studio.ring;
  $("#hue").value = String(studio.h);
  $("#sat").value = String(studio.s);
  $("#light").value = String(studio.l);
  $("#hue-out").textContent = `${studio.h}°`;
  $("#sat-out").textContent = `${studio.s}%`;
  $("#light-out").textContent = `${studio.l}%`;
  $("#shape-select").value = studio.shape;
  $("#ring-select").value = studio.ringType;
  $("#face-select").value = studio.face;
  $("#name-input").value = studio.name;
}

function setBody(hex) {
  studio.body = hex.toLowerCase();
  const hsl = hexToHsl(studio.body);
  studio.h = hsl.h;
  studio.s = hsl.s;
  studio.l = hsl.l;
  syncControls();
}

function setRing(hex) {
  studio.ring = hex.toLowerCase();
  syncControls();
}

function selectAgent(id) {
  const agent = agents.find((a) => a.id === id);
  if (!agent) return;
  studio.selected = id;
  studio.body = agent.body;
  studio.ring = agent.ring;
  studio.shape = agent.shape;
  studio.ringType = agent.ringType;
  studio.face = agent.face;
  studio.name = agent.name;
  const hsl = hexToHsl(studio.body);
  studio.h = hsl.h;
  studio.s = hsl.s;
  studio.l = hsl.l;
  syncControls();
  renderAgents();
  renderPalettes();
  renderPreview();
  const note = $("#apply-note");
  note.textContent = `«${agent.name}» انتخاب شد — تغییرات را بده و «اعمال روی شخصیت» را بزن.`;
}

function applyStudio() {
  const agent = agents.find((a) => a.id === studio.selected);
  if (!agent) return;
  agent.body = studio.body;
  agent.ring = studio.ring;
  agent.shape = studio.shape;
  agent.ringType = studio.ringType;
  agent.face = studio.face;
  agent.name = studio.name.trim() || agent.name;
  studio.name = agent.name;
  save();
  renderAgents();
  renderPreview();
  syncControls();
  $("#apply-note").textContent = `«${agent.name}» روی تمام بخش‌های سایت ذخیره شد ✓`;
  toast(`ذخیره شد — «${agent.name}» به‌روز شد ✓`);
}

/* ------------------------------------------------------------ hero robot */

function wireHero() {
  const stage = $("#hero-stage");
  const robot = stage.querySelector(".robot");
  const eyes = robot.querySelectorAll(".eye");

  stage.addEventListener("pointermove", (event) => {
    const rect = stage.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    robot.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg)`;
    const ex = (nx * 5).toFixed(2);
    const ey = (ny * 4).toFixed(2);
    for (const eye of eyes) eye.style.transform = `translate(${ex}px, ${ey}px)`;
  });

  stage.addEventListener("pointerleave", () => {
    robot.style.transform = "";
    for (const eye of eyes) eye.style.transform = "";
  });

  robot.addEventListener("click", () => {
    robot.classList.remove("bounce");
    void robot.getBoundingClientRect();
    robot.classList.add("bounce");
    toast("سلام! من کیام — رنگم را در استودیو عوض کن!");
  });
}

/* ------------------------------------------------------------ server box */

function wireServer() {
  const nameInput = $("#worker-name");
  const cmd = $("#deploy-cmd");
  const update = () => {
    const name = nameInput.value.trim() || "my-kiyabot-relay";
    cmd.textContent = `npx wrangler deploy --config apps/relay-server/wrangler.jsonc --name ${name}`;
  };
  nameInput.addEventListener("input", update);
  update();

  $("#copy-cmd").addEventListener("click", () => {
    void copyText(cmd.textContent ?? "", "دستور استقرار کپی شد ✓");
  });

  const urlInput = $("#health-url");
  const result = $("#health-result");
  $("#health-test").addEventListener("click", async () => {
    const base = urlInput.value.trim().replace(/\/+$/, "");
    result.classList.remove("ok", "err");
    if (!base) {
      result.textContent = "GET /health → اول آدرس سرور رله را وارد کنید";
      result.classList.add("err");
      return;
    }
    result.textContent = `GET ${base}/health → ...`;
    try {
      const res = await fetch(`${base}/health`, { signal: AbortSignal.timeout(7000) });
      const text = (await res.text()).slice(0, 160);
      result.textContent = `GET /health → ${res.status} ${text}`;
      result.classList.add(res.ok ? "ok" : "err");
    } catch {
      result.textContent = "GET /health → اتصال برقرار نشد (آدرس، CORS یا وضعیت سرور)";
      result.classList.add("err");
    }
  });
}

/* ------------------------------------------------------------ studio wire */

function wireStudio() {
  $("#body-color").addEventListener("input", (event) => {
    setBody(event.target.value);
    renderPalettes();
    renderPreview();
  });

  $("#body-hex").addEventListener("change", (event) => {
    const value = event.target.value.trim();
    if (/^#[0-9a-f]{6}$/i.test(value)) {
      setBody(value);
      renderPalettes();
      renderPreview();
    } else {
      event.target.value = studio.body;
      toast("کد رنگ باید مثل #2f7cf6 باشد");
    }
  });

  $("#ring-color").addEventListener("input", (event) => {
    setRing(event.target.value);
    renderPreview();
  });

  $("#ring-hex").addEventListener("change", (event) => {
    const value = event.target.value.trim();
    if (/^#[0-9a-f]{6}$/i.test(value)) {
      setRing(value);
      renderPreview();
    } else {
      event.target.value = studio.ring;
      toast("کد رنگ باید مثل #2f7cf6 باشد");
    }
  });

  const onHsl = () => {
    studio.h = Number($("#hue").value);
    studio.s = Number($("#sat").value);
    studio.l = Number($("#light").value);
    studio.body = hslToHex(studio.h, studio.s, studio.l);
    $("#hue-out").textContent = `${studio.h}°`;
    $("#sat-out").textContent = `${studio.s}%`;
    $("#light-out").textContent = `${studio.l}%`;
    $("#body-color").value = studio.body;
    $("#body-hex").value = studio.body;
    renderPalettes();
    renderPreview();
  };
  $("#hue").addEventListener("input", onHsl);
  $("#sat").addEventListener("input", onHsl);
  $("#light").addEventListener("input", onHsl);

  $("#shape-select").addEventListener("change", (event) => {
    studio.shape = event.target.value;
    renderPreview();
  });
  $("#ring-select").addEventListener("change", (event) => {
    studio.ringType = event.target.value;
    renderPreview();
  });
  $("#face-select").addEventListener("change", (event) => {
    studio.face = event.target.value;
    renderPreview();
  });
  $("#name-input").addEventListener("input", (event) => {
    studio.name = event.target.value;
  });

  $("#apply-btn").addEventListener("click", applyStudio);
}

/* ------------------------------------------------------------ init */

function init() {
  restore();
  renderFeatures();
  renderProviders();
  renderModels();
  renderAgents();
  renderPalettes();
  syncControls();
  renderPreview();

  wireStudio();
  wireHero();
  wireServer();

  $("#ram-select").addEventListener("change", renderModels);
  $("#vram-select").addEventListener("change", renderModels);
}

init();
