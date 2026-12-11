import type { FC } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TOTAL_DURATION_FRAMES } from "../scenesData";
import { THEME } from "../theme";

export const BackgroundLayer: FC = () => {
  const frame = useCurrentFrame();

  // Slow floating radial orbs
  const orb1X = Math.sin(frame * 0.014) * 65;
  const orb1Y = Math.cos(frame * 0.011) * 45;

  const orb2X = Math.cos(frame * 0.012 + 1.2) * 75;
  const orb2Y = Math.sin(frame * 0.015 + 0.8) * 50;

  const orb3Scale = 1 + Math.sin(frame * 0.018) * 0.08;

  // Slowly drifting dot matrix
  const gridOffsetX = interpolate(frame, [0, TOTAL_DURATION_FRAMES], [0, 128]);
  const gridOffsetY = interpolate(frame, [0, TOTAL_DURATION_FRAMES], [0, 84]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        overflow: "hidden",
        fontFamily: THEME.fontFamily,
      }}
    >
      {/* Moving subtle dot matrix */}
      <div
        style={{
          position: "absolute",
          inset: -160,
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.11) 1.2px, transparent 1.2px)",
          backgroundSize: "34px 34px",
          backgroundPosition: `${gridOffsetX}px ${gridOffsetY}px`,
          maskImage:
            "radial-gradient(ellipse 85% 80% at 50% 50%, black 25%, transparent 100%)",
          opacity: 0.55,
        }}
      />

      {/* Subtle architectural hairline grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(99, 102, 241, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.04) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
          backgroundPosition: `${gridOffsetX * 0.4}px ${gridOffsetY * 0.4}px`,
        }}
      />

      {/* Animated Orb 1: Indigo Purple (#6366F1) */}
      <div
        style={{
          position: "absolute",
          top: -220 + orb1Y,
          left: -140 + orb1X,
          width: 820,
          height: 820,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.30) 0%, rgba(99,102,241,0.08) 45%, rgba(99,102,241,0) 72%)",
          filter: "blur(55px)",
        }}
      />

      {/* Animated Orb 2: Electric Blue (#3B82F6) */}
      <div
        style={{
          position: "absolute",
          bottom: -260 + orb2Y,
          right: -120 + orb2X,
          width: 880,
          height: 880,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.26) 0%, rgba(59,130,246,0.07) 45%, rgba(59,130,246,0) 72%)",
          filter: "blur(60px)",
        }}
      />

      {/* Animated Orb 3: Center Violet Accent */}
      <div
        style={{
          position: "absolute",
          top: "28%",
          left: "36%",
          width: 640,
          height: 640,
          borderRadius: "50%",
          transform: `scale(${orb3Scale})`,
          background:
            "radial-gradient(circle, rgba(147,51,234,0.14) 0%, rgba(99,102,241,0.05) 50%, transparent 74%)",
          filter: "blur(65px)",
        }}
      />
    </AbsoluteFill>
  );
};
