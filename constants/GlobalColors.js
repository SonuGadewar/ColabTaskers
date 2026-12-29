import { Platform } from "react-native";

export const Colors = {
  // Brand & Accent
  primary: "#2563EB",
  primaryAuth: "#2762EA",
  primarySoft: "rgba(37, 99, 235, 0.1)",
  primarySoftBorder: "rgba(37, 99, 235, 0.2)",

  // Backgrounds & Surfaces
  background: "#EEF0FF",
  surface: "#FFFFFF",
  surfaceContainer: "#E2E6FA",
  surfaceVariant: "#E0E3E5",
  inputBackground: "#F3F4F6",
  adaptiveIconBackground: "#E6F4FE",
  splashLight: "#FFFFFF",
  splashDark: "#000000",

  // Badges & Chips
  badgeBackground: "#D3E4FE",
  badgeText: "#0B1C30",

  // Text & Icons
  textPrimary: "#000000",
  textSecondary: "#38485D",
  textMuted: "#737686",
  textEmail: "#5C5F61",
  textInverse: "#FFFFFF",

  // Status / Semantic
  danger: "#FF0000",

  // Borders & Dividers
  border: "#E5E7EB",
  outlineVariant: "#C3C6D7",
  cardBorder: "rgba(195, 198, 215, 0.25)",

  // Shadows
  shadow: "#000000",
  shadowCard: "0px 0px 5px 3px rgba(0, 0, 0, .05)",
  shadowInput: "0px 0px 8px 0px rgba(0, 0, 0, 0.05)",
  fabShadow: "0px 8px 24px rgba(0, 0, 0, 0.16)",
};

export const Fonts = {
  family: Platform.select({
    ios: {
      sans: "system-ui",
      serif: "ui-serif",
      rounded: "ui-rounded",
      mono: "ui-monospace",
    },
    default: {
      sans: "normal",
      serif: "serif",
      rounded: "normal",
      mono: "monospace",
    },
    web: {
      sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      serif: "Georgia, 'Times New Roman', serif",
      rounded:
        "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
      mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
    },
  }),
  size: {
    xs: 12,
    sm: 14,
    md: 15,
    base: 16,
    lg: 18,
    xl: 22,
    xxl: 32,
  },
  weight: {
    regular: "400",
    medium: "500",
    semibold: "600",
    bold: "bold",
  },
};

export const Gradients = {
  primary: {
    colors: ["#2762EA", "#2563EB"],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  primaryVibrant: {
    colors: ["#2563EB", "#4F46E5"],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
  },
  background: {
    colors: ["#EEF0FF", "#FFFFFF"],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },
  card: {
    colors: ["#FFFFFF", "#F3F4F6"],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },
  danger: {
    colors: ["#FF0000", "#DC2626"],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
};

const GlobalColors = {
  Colors,
  Fonts,
  Gradients,
};

export default GlobalColors;
