/** Each palette follows this order in the UI, CSS, and JSON exports. */
export const shades = [0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;

export const palettes = {
  primary: {
    description: "Brand, primary actions, and selected states.",
    values: [
      "#F8FBFF",
      "#EFF6FF",
      "#DBEAFE",
      "#BFDBFE",
      "#93C5FD",
      "#60A5FA",
      "#3B82F6",
      "#2563EB",
      "#1D4ED8",
      "#1E40AF",
      "#1E3A8A",
    ],
  },
  secondary: {
    description: "Supporting actions and complementary accents.",
    values: [
      "#F9F9FF",
      "#EEF2FF",
      "#E0E7FF",
      "#C7D2FE",
      "#A5B4FC",
      "#818CF8",
      "#6366F1",
      "#4F46E5",
      "#4338CA",
      "#3730A3",
      "#312E81",
    ],
  },
  tertiary: {
    description: "Additional emphasis, used sparingly.",
    values: [
      "#F5FFFC",
      "#F0FDFA",
      "#CCFBF1",
      "#99F6E4",
      "#5EEAD4",
      "#2DD4BF",
      "#14B8A6",
      "#0D9488",
      "#0F766E",
      "#115E59",
      "#134E4A",
    ],
  },
  neutral: {
    description: "Surfaces, borders, and readable text.",
    values: [
      "#FFFFFF",
      "#F8FAFC",
      "#F1F5F9",
      "#E2E8F0",
      "#CBD5E1",
      "#94A3B8",
      "#64748B",
      "#475569",
      "#334155",
      "#1E293B",
      "#0F172A",
    ],
  },
  error: {
    description: "Errors, invalid fields, and destructive actions.",
    values: [
      "#FFFAFA",
      "#FEF2F2",
      "#FEE2E2",
      "#FECACA",
      "#FCA5A5",
      "#F87171",
      "#EF4444",
      "#DC2626",
      "#B91C1C",
      "#991B1B",
      "#7F1D1D",
    ],
  },
  warning: {
    description: "Caution and actions that need attention.",
    values: [
      "#FFFEF5",
      "#FFFBEB",
      "#FEF3C7",
      "#FDE68A",
      "#FCD34D",
      "#FBBF24",
      "#F59E0B",
      "#D97706",
      "#B45309",
      "#92400E",
      "#78350F",
    ],
  },
  success: {
    description: "Completed actions and positive status.",
    values: [
      "#F7FFFA",
      "#F0FDF4",
      "#DCFCE7",
      "#BBF7D0",
      "#86EFAC",
      "#4ADE80",
      "#22C55E",
      "#16A34A",
      "#15803D",
      "#166534",
      "#14532D",
    ],
  },
  info: {
    description: "Helpful context and informational feedback.",
    values: [
      "#F7FCFF",
      "#F0F9FF",
      "#E0F2FE",
      "#BAE6FD",
      "#7DD3FC",
      "#38BDF8",
      "#0EA5E9",
      "#0284C7",
      "#0369A1",
      "#075985",
      "#0C4A6E",
    ],
  },
} as const;

export type ColorFamily = keyof typeof palettes;
export const colorFamilies = Object.keys(palettes) as ColorFamily[];

function srgb(hex: string) {
  return hex
    .slice(1)
    .match(/.{2}/g)!
    .map((value) => parseInt(value, 16) / 255);
}

/** Relative luminance for six-digit sRGB colors used by the palette. */
export function luminance(hex: string) {
  const channels = srgb(hex).map((channel) => {
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

export function contrast(a: string, b: string) {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

export function swatchInk(hex: string) {
  if (contrast(hex, "#0F172A") >= 4.5) return "#0F172A";
  return contrast(hex, "#FFFFFF") >= 4.5 ? "#FFFFFF" : "#000000";
}

export const primitiveCss = `:root {\n${colorFamilies
  .flatMap((family) =>
    shades.map((shade, index) => `  --${family}-${shade}: ${palettes[family].values[index]};`),
  )
  .join("\n")}\n}`;

/** DTCG color values store normalized sRGB channels. Semantic aliases live in theme.css. */
export const colorTokens = Object.fromEntries(
  colorFamilies.map((family) => [
    family,
    Object.fromEntries(
      shades.map((shade, index) => [
        shade,
        {
          $type: "color",
          $value: {
            colorSpace: "srgb",
            components: srgb(palettes[family].values[index]),
            alpha: 1,
          },
        },
      ]),
    ),
  ]),
);
