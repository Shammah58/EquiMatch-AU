/**
 * EquiMatch AU - Design Tokens
 * Earth tones, equine theme - consistent across web and mobile
 */

export const colors = {
  // Primary - warm earth
  saddle: "#5C4033",
  leather: "#8B6914",
  sand: "#C4A574",
  cream: "#F5F0E6",
  linen: "#FAF7F2",

  // Accent - natural greens
  pasture: "#4A7C59",
  sage: "#7A9E7E",
  mint: "#B8D4B8",

  // Neutrals
  charcoal: "#2C2C2C",
  stone: "#6B6B6B",
  dust: "#9A9A9A",
  cloud: "#E8E4DE",

  // Semantic
  success: "#4A7C59",
  warning: "#C4A574",
  error: "#8B4513",
  info: "#5C4033",
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 48,
} as const;

export const radius = {
  sm: 4,
  md: 8,
  lg: 12,
  full: 9999,
} as const;

export const typography = {
  fontFamily: {
    sans: "Inter, system-ui, sans-serif",
    display: "Playfair Display, Georgia, serif",
  },
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 30,
  },
  fontWeight: {
    normal: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
  },
} as const;
