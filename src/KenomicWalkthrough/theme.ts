import type { CSSProperties } from "react";

export const THEME = {
  bg: "#07070B",
  surface: "#0B0B0F",
  indigo: "#6366F1",
  electricBlue: "#3B82F6",
  purple: "#9333EA",
  orange: "#F97316",
  emerald: "#10B981",
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
  borderSubtle: "rgba(255, 255, 255, 0.12)",
  glassBg: "rgba(14, 14, 22, 0.72)",
  gradientAccent: "linear-gradient(135deg, #6366F1 0%, #3B82F6 50%, #9333EA 100%)",
  gradientText: "linear-gradient(90deg, #A5B4FC 0%, #60A5FA 50%, #C084FC 100%)",
  fontFamily:
    '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
} as const;

export const GLASS_CARD_STYLE: CSSProperties = {
  background: THEME.glassBg,
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  border: `1px solid ${THEME.borderSubtle}`,
  borderRadius: 20,
  boxShadow:
    "0 24px 64px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
};
