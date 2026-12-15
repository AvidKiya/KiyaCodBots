export const APP_LOGO_SIZE = 240;
export const APP_LOGO_CORNER = 52;

export const KIYAHUB_HEX_OUTER = "M120 34 L194 77 L194 163 L120 206 L46 163 L46 77 Z";
export const KIYAHUB_HEX_INNER = "M120 50 L180 85 L180 155 L120 190 L60 155 L60 85 Z";
export const KIYAHUB_K_STEM = "M92 78 L92 162";
export const KIYAHUB_K_ARMS = "M154 79 L101 120 L156 161";

export const KIYAHUB_NODES = [
  { cx: 92, cy: 78, r: 6.5 },
  { cx: 154, cy: 79, r: 8 },
  { cx: 156, cy: 161, r: 8 },
] as const;

export const APP_LOGO_EYE_POINTS = {
  left: "92 78 92 162",
  right: "154 79 101 120 156 161",
} as const;
