/* ============================================================
   کیابات — agent character SVGs (single source of truth)
   Used by the page (live studio colors) and by gen-agents.mjs
   to emit the standalone assets/agents/*.svg files.
   ============================================================ */

export const AGENTS = [
  {
    id: "kia",
    name: "کیا",
    role: "فرماندهٔ مداری",
    body: "#2f7cf6",
    ring: "#7dd3fc",
    shape: "round",
    ringType: "orbit",
    face: "calm",
    antenna: "ball",
    badge: "dot",
    desc: "تیم زندهٔ ایجنت‌ها را هماهنگ می‌کند، اهداف بزرگ را به گام‌های دقیق می‌شکند و کار را به نتیجه می‌رساند.",
    prompt:
      "تو «کیا» هستی، فرماندهٔ مداری تیم کیابات. اهداف بزرگ را به گام‌های دقیق بشکن، بین ایجنت‌ها هماهنگ کن و کار را تا نتیجه پیش ببر.",
  },
  {
    id: "nova",
    name: "نووا",
    role: "معمار کد",
    body: "#7c5cf6",
    ring: "#c4b5fd",
    shape: "soft",
    ringType: "orbit",
    face: "focus",
    antenna: "twin",
    badge: "code",
    desc: "معماری تمیز طراحی می‌کند، باگ‌های پیچیده را شکار می‌کند و کد آماده تولید می‌نویسد.",
    prompt:
      "تو «نووا» هستی، معمار کد تیم کیابات. معماری تمیز طراحی کن، باگ‌های پیچیده را شکار کن و کد آمادهٔ تولید بنویس.",
  },
  {
    id: "sayeh",
    name: "سایه",
    role: "تحلیلگر عمیق",
    body: "#14b8a6",
    ring: "#5eead4",
    shape: "round",
    ringType: "none",
    face: "calm",
    antenna: "none",
    badge: "band",
    desc: "مقالات، اسناد و بازارها را به گزارش‌های شفاف، دقیق و قابل استناد تبدیل می‌کند.",
    prompt: "تو «سایه» هستی، تحلیلگر عمیق تیم کیابات. مقالات و اسناد را به گزارش‌های شفاف، دقیق و قابل استناد تبدیل کن.",
  },
  {
    id: "artin",
    name: "آرتین",
    role: "طراح و نویسنده",
    body: "#ec4899",
    ring: "#f9a8d4",
    shape: "soft",
    ringType: "double",
    face: "happy",
    antenna: "star",
    badge: "star",
    desc: "لحن برند، ایده‌های UI/UX مدرن و داستان‌نویسی فارسی حرفه‌ای خلق می‌کند.",
    prompt:
      "تو «آرتین» هستی، طراح و نویسندهٔ تیم کیابات. لحن برند، ایده‌های UI/UX مدرن و داستان‌نویسی فارسی حرفه‌ای خلق کن.",
  },
  {
    id: "radar",
    name: "رادار",
    role: "امنیت و کنترل کیفیت",
    body: "#f59e0b",
    ring: "#fcd34d",
    shape: "tall",
    ringType: "orbit",
    face: "focus",
    antenna: "dish",
    badge: "scan",
    desc: "پیش از انتشار، آسیب‌پذیری‌ها، نشت داده و حالت‌های مرزی را با دقت رادار کشف می‌کند.",
    prompt:
      "تو «رادار» هستی، امنیت و کنترل کیفیت تیم کیابات. پیش از انتشار، آسیب‌پذیری‌ها، نشت داده و حالت‌های مرزی را با دقت کشف کن.",
  },
  {
    id: "soroush",
    name: "سروش",
    role: "خودکارسازی و مدل محلی",
    body: "#10b981",
    ring: "#6ee7b7",
    shape: "tall",
    ringType: "double",
    face: "calm",
    antenna: "twin2",
    badge: "leds",
    desc: "استقرار کلادفلر، پایپ‌لاین‌های خودکار و اجرای مدل‌های محلی Unsloth را راه‌اندازی می‌کند.",
    prompt:
      "تو «سروش» هستی، خودکارسازی و مدل محلی تیم کیابات. استقرار کلادفلر، پایپ‌لاین‌های خودکار و اجرای مدل‌های محلی Unsloth را راه‌اندازی کن.",
  },
];

const SHAPES = {
  round: { x: 22, y: 26, w: 76, h: 70, rx: 34 },
  soft: { x: 18, y: 28, w: 84, h: 66, rx: 26 },
  tall: { x: 27, y: 18, w: 66, h: 84, rx: 30 },
};

let uid = 0;

function clamp255(n) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

export function lighten(hex, amount) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return hex;
  const n = Number.parseInt(m[1], 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const mix = (c) => clamp255(c + (255 - c) * amount);
  return `#${((mix(r) << 16) | (mix(g) << 8) | mix(b)).toString(16).padStart(6, "0")}`;
}

function antennaMarkup(kind, hy, ring) {
  const top = hy - 16;
  switch (kind) {
    case "ball":
      return `<rect x="57" y="${hy - 14}" width="6" height="16" rx="3" fill="rgba(255,255,255,0.3)"/>
        <circle cx="60" cy="${top}" r="7.5" fill="${ring}"/>
        <circle cx="60" cy="${top}" r="7.5" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.6"/>`;
    case "twin":
      return `<rect x="42" y="${hy - 12}" width="5" height="14" rx="2.5" fill="rgba(255,255,255,0.3)"/>
        <rect x="73" y="${hy - 12}" width="5" height="14" rx="2.5" fill="rgba(255,255,255,0.3)"/>
        <circle cx="44.5" cy="${top + 2}" r="5.5" fill="${ring}"/>
        <circle cx="75.5" cy="${top + 2}" r="5.5" fill="${ring}"/>`;
    case "twin2":
      return `<rect x="46" y="${hy - 10}" width="5" height="12" rx="2.5" fill="rgba(255,255,255,0.3)"/>
        <rect x="69" y="${hy - 10}" width="5" height="12" rx="2.5" fill="rgba(255,255,255,0.3)"/>
        <circle cx="48.5" cy="${top + 3}" r="4.5" fill="${ring}"/>
        <circle cx="71.5" cy="${top + 3}" r="4.5" fill="${ring}"/>`;
    case "star":
      return `<rect x="57.5" y="${hy - 13}" width="5" height="15" rx="2.5" fill="rgba(255,255,255,0.3)"/>
        <path d="M60 ${top - 9} L63.5 ${top - 2.5} L70 ${top} L63.5 ${top + 2.5} L60 ${top + 9} L56.5 ${top + 2.5} L50 ${top} L56.5 ${top - 2.5} Z" fill="${ring}"/>`;
    case "dish":
      return `<rect x="57.5" y="${hy - 12}" width="5" height="14" rx="2.5" fill="rgba(255,255,255,0.3)"/>
        <path d="M46 ${top + 2} a14 9 0 0 1 28 0 Z" fill="${ring}"/>
        <path d="M46 ${top + 2} a14 9 0 0 1 28 0" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="1.6"/>`;
    default:
      return "";
  }
}

function badgeMarkup(kind, hy) {
  const y = hy + 7;
  switch (kind) {
    case "dot":
      return `<circle cx="60" cy="${y}" r="3.6" fill="rgba(255,255,255,0.75)"/>`;
    case "code":
      return `<rect x="51" y="${y - 2.5}" width="5" height="5" rx="1.4" fill="rgba(255,255,255,0.7)"/>
        <rect x="64" y="${y - 2.5}" width="5" height="5" rx="1.4" fill="rgba(255,255,255,0.7)"/>`;
    case "band":
      return `<rect x="34" y="${y - 2}" width="52" height="4.5" rx="2.2" fill="rgba(255,255,255,0.55)"/>`;
    case "star":
      return `<path d="M60 ${y - 5} L62 ${y - 1.5} L65.5 ${y} L62 ${y + 1.5} L60 ${y + 5} L58 ${y + 1.5} L54.5 ${y} L58 ${y - 1.5} Z" fill="rgba(255,255,255,0.8)"/>`;
    case "scan":
      return `<circle cx="51" cy="${y}" r="2.2" fill="rgba(255,255,255,0.7)"/>
        <circle cx="60" cy="${y}" r="2.2" fill="rgba(255,255,255,0.7)"/>
        <circle cx="69" cy="${y}" r="2.2" fill="rgba(255,255,255,0.7)"/>`;
    case "leds":
      return `<circle cx="55" cy="${y}" r="2.8" fill="rgba(255,255,255,0.75)"/>
        <circle cx="65" cy="${y}" r="2.8" fill="rgba(255,255,255,0.45)"/>`;
    default:
      return "";
  }
}

function eyesMarkup(face, cx, cy) {
  if (face === "happy") {
    return `<path d="M${cx - 17} ${cy + 4} q7 -11 14 0" fill="none" stroke="#eaf2ff" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M${cx + 3} ${cy + 4} q7 -11 14 0" fill="none" stroke="#eaf2ff" stroke-width="5.5" stroke-linecap="round"/>`;
  }
  const h = face === "focus" ? 9 : 15;
  const y = cy - h / 2;
  return `<rect x="${cx - 15}" y="${y}" width="13" height="${h}" rx="${h / 2}" fill="#eaf2ff"/>
    <rect x="${cx + 2}" y="${y}" width="13" height="${h}" rx="${h / 2}" fill="#eaf2ff"/>`;
}

function ringMarkup(kind, H, ring) {
  if (kind === "none") return "";
  const cy = H.y + H.h + 8;
  const rx = H.w / 2 + 15;
  const one = (ry, op, sw) =>
    `<ellipse cx="60" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${ring}" stroke-width="${sw}" opacity="${op}"/>`;
  if (kind === "double") {
    return `${one(10, 0.9, 4)}${one(15, 0.4, 3.5)}`;
  }
  return `${one(11, 0.9, 4.5)}${one(11, 0.18, 9)}`;
}

/**
 * Builds the SVG markup for one agent.
 * `over` overrides live studio values: body, ring, shape, ringType, face.
 */
export function agentSVG(agent, over = {}) {
  const body = over.body ?? agent.body;
  const ring = over.ring ?? agent.ring;
  const shape = SHAPES[over.shape ?? agent.shape] ?? SHAPES.round;
  const ringType = over.ringType ?? agent.ringType;
  const face = over.face ?? agent.face;
  uid += 1;
  const gid = `ag${uid}`;

  const vx = shape.x + 11;
  const vy = shape.y + 14;
  const vw = shape.w - 22;
  const vh = shape.h - 34;
  const cx = 60;
  const cy = vy + vh / 2;
  const mouthY = vy + vh + 7;
  const earY = cy - 12;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="${agent.name}">
    <defs>
      <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${lighten(body, 0.35)}"/>
        <stop offset="1" stop-color="${body}"/>
      </linearGradient>
    </defs>
    <circle cx="60" cy="58" r="52" fill="${body}" opacity="0.12"/>
    ${ringMarkup(ringType, shape, ring)}
    ${antennaMarkup(agent.antenna, shape.y, ring)}
    <rect x="${shape.x - 9}" y="${earY}" width="11" height="24" rx="5.5" fill="${body}" stroke="rgba(255,255,255,0.25)" stroke-width="1.6"/>
    <rect x="${shape.x + shape.w - 2}" y="${earY}" width="11" height="24" rx="5.5" fill="${body}" stroke="rgba(255,255,255,0.25)" stroke-width="1.6"/>
    <rect x="${shape.x}" y="${shape.y}" width="${shape.w}" height="${shape.h}" rx="${shape.rx}" fill="url(#${gid})"/>
    <rect x="${shape.x}" y="${shape.y}" width="${shape.w}" height="${shape.h}" rx="${shape.rx}" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.8"/>
    ${badgeMarkup(agent.badge, shape.y)}
    <rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" rx="15" fill="#0a0b0e"/>
    ${eyesMarkup(face, cx, cy)}
    <rect x="${cx - 9}" y="${mouthY}" width="18" height="5" rx="2.5" fill="rgba(10,11,14,0.5)"/>
  </svg>`;
}
