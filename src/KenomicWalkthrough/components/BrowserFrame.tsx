import type { CSSProperties, FC, ReactNode } from "react";
import { THEME } from "../theme";

type BrowserFrameProps = {
  children: ReactNode;
  url?: string;
  style?: CSSProperties;
};

export const BrowserFrame: FC<BrowserFrameProps> = ({
  children,
  url = "app.kenomic.ai • Base Sepolia",
  style,
}) => {
  return (
    <div
      style={{
        borderRadius: 22,
        border: `1px solid ${THEME.borderSubtle}`,
        background: "rgba(16, 16, 22, 0.92)",
        boxShadow:
          "0 35px 90px rgba(0, 0, 0, 0.65), 0 0 60px rgba(79, 70, 229, 0.18)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      {/* Top gradient hairline */}
      <div
        style={{
          height: 2,
          width: "100%",
          background: THEME.gradientAccent,
        }}
      />
      {/* Browser chrome */}
      <div
        style={{
          height: 44,
          padding: "0 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(24, 24, 33, 0.95)",
          borderBottom: `1px solid ${THEME.borderSubtle}`,
        }}
      >
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              background: "#EF4444",
              display: "inline-block",
            }}
          />
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              background: "#F59E0B",
              display: "inline-block",
            }}
          />
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              background: "#10B981",
              display: "inline-block",
            }}
          />
        </div>

        <div
          style={{
            padding: "5px 24px",
            borderRadius: 999,
            background: "rgba(255, 255, 255, 0.06)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            color: THEME.textSecondary,
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: "0.02em",
            fontFamily: THEME.fontFamily,
          }}
        >
          {url}
        </div>

        <div
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: "#818CF8",
            fontFamily: THEME.fontFamily,
          }}
        >
          PUBLIC BETA
        </div>
      </div>

      {/* Viewport */}
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
};
