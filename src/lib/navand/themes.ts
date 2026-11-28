export type Palette = {
  id: string;
  name: string;
  bg: string;
  surface: string;
  surface2: string;
  fg: string;
  muted: string;
  border: string;
  primary: string;
  primaryFg: string;
  light: boolean;
};

export const PRESETS: Palette[] = [
  {
    id: "mes",
    name: "مس",
    bg: "#14110e",
    surface: "#221c17",
    surface2: "#2d261f",
    fg: "#f3ebdd",
    muted: "#b3a89a",
    border: "#3d342c",
    primary: "#c46a3a",
    primaryFg: "#1a120c",
    light: false,
  },
  {
    id: "yashm",
    name: "یشم",
    bg: "#101614",
    surface: "#18211d",
    surface2: "#22302a",
    fg: "#e7f2ea",
    muted: "#9bb0a4",
    border: "#31443b",
    primary: "#3e9a72",
    primaryFg: "#062117",
    light: false,
  },
  {
    id: "gach",
    name: "گچ",
    bg: "#f4efe6",
    surface: "#fffaf3",
    surface2: "#efe6d8",
    fg: "#1c1612",
    muted: "#6e6256",
    border: "#e0d3c2",
    primary: "#9a4e24",
    primaryFg: "#fffaf3",
    light: true,
  },
  {
    id: "anar",
    name: "انار",
    bg: "#160e10",
    surface: "#241618",
    surface2: "#321e22",
    fg: "#f8ecec",
    muted: "#c2a4a6",
    border: "#4a3034",
    primary: "#d4536a",
    primaryFg: "#2a0c12",
    light: false,
  },
  {
    id: "shir",
    name: "شیره‌شب",
    bg: "#12141a",
    surface: "#1b1f2a",
    surface2: "#262b39",
    fg: "#e8eaf2",
    muted: "#a3abbd",
    border: "#363c4e",
    primary: "#d7a15a",
    primaryFg: "#1c1408",
    light: false,
  },
];

export function paletteFromHue(hue: number): Palette {
  const h = ((Math.round(hue) % 360) + 360) % 360;
  return {
    id: "custom",
    name: "سفارشی",
    bg: "#12110f",
    surface: "#1c1a17",
    surface2: "#2a2622",
    fg: "#f4efe6",
    muted: "#b3a89a",
    border: "#3a342c",
    primary: `hsl(${h} 58% 56%)`,
    primaryFg: "#1a120c",
    light: false,
  };
}

export function resolvePalette(themeId: string, hue: number) {
  if (themeId === "custom") return paletteFromHue(hue);
  return PRESETS.find((item) => item.id === themeId) ?? PRESETS[0];
}

export function applyPalette(palette: Palette) {
  const root = document.documentElement;
  const pairs: [string, string][] = [
    ["--color-bg", palette.bg],
    ["--color-surface", palette.surface],
    ["--color-surface-2", palette.surface2],
    ["--color-fg", palette.fg],
    ["--color-muted", palette.muted],
    ["--color-border", palette.border],
    ["--color-primary", palette.primary],
    ["--color-primary-fg", palette.primaryFg],
  ];
  for (const [key, value] of pairs) root.style.setProperty(key, value);
  root.style.colorScheme = palette.light ? "light" : "dark";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", palette.bg);
}
