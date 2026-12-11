import type { FC } from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ASSETS } from "../assets";
import { TOTAL_DURATION_FRAMES } from "../scenesData";
import { THEME } from "../theme";

export const BrandOverlay: FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Persistent rotating icon angle
  const iconRotate = interpolate(frame, [0, TOTAL_DURATION_FRAMES], [0, 240]);

  // Top timeline progress bar (0% -> 100%)
  const progressPercent = interpolate(
    frame,
    [0, TOTAL_DURATION_FRAMES],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Intro Mascot (0.0s - 6.0s -> frames 0 - 180) with lively spring()
  const mascotEnter = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 120, mass: 0.85 },
  });
  const mascotExit = spring({
    frame: Math.max(0, frame - 164),
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const mascotScale =
    interpolate(mascotEnter, [0, 1], [0.55, 1]) *
    interpolate(mascotExit, [0, 1], [1, 0.85]);
  const mascotX =
    interpolate(mascotEnter, [0, 1], [-80, 0]) +
    interpolate(mascotExit, [0, 1], [0, -40]);
  const mascotFloatY = Math.sin(frame * 0.07) * 9;
  const mascotOpacity = interpolate(frame, [0, 10, 164, 180], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Outro Brand Sign-off (65.5s - 69.0s -> frames 1965 - 2070) with lively spring()
  const outroSpring = spring({
    frame: Math.max(0, frame - 1965),
    fps,
    config: { damping: 13, stiffness: 120 },
  });
  const outroOpacity = interpolate(frame, [1965, 1980], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroScale = interpolate(outroSpring, [0, 1], [0.82, 1]);
  const outroY = interpolate(outroSpring, [0, 1], [28, 0]);
  const outroIconRotate = interpolate(frame, [1965, 2070], [0, 42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Final fade to black at the very end (last 15 frames)
  const fadeOutBlack = interpolate(
    frame,
    [TOTAL_DURATION_FRAMES - 15, TOTAL_DURATION_FRAMES],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none", fontFamily: THEME.fontFamily }}>
      {/* Top Progress Bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: "rgba(255, 255, 255, 0.06)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progressPercent}%`,
            background: THEME.gradientAccent,
            boxShadow: "0 0 14px rgba(99, 102, 241, 0.85)",
          }}
        />
      </div>

      {/* Top-Left Persistent Brand Watermark */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 36,
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "7px 15px",
          borderRadius: 999,
          background: "rgba(12, 12, 18, 0.72)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: `1px solid ${THEME.borderSubtle}`,
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.45)",
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.94)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 16px rgba(99, 102, 241, 0.55)",
            transform: `rotate(${iconRotate}deg)`,
          }}
        >
          <Img
            src={ASSETS.logoIcon}
            style={{ width: 20, height: 20, objectFit: "contain" }}
          />
        </div>
        <Img
          src={ASSETS.logoWordmark}
          style={{ height: 20, width: "auto", objectFit: "contain" }}
        />
      </div>

      {/* Top-Right Context Badge */}
      <div
        style={{
          position: "absolute",
          top: 22,
          right: 36,
          padding: "7px 15px",
          borderRadius: 999,
          background:
            "linear-gradient(90deg, rgba(99,102,241,0.22), rgba(59,130,246,0.22), rgba(147,51,234,0.18))",
          border: "1px solid rgba(129, 140, 248, 0.35)",
          backdropFilter: "blur(12px)",
          color: "#C7D2FE",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        KENOMIC • BASE SEPOLIA WALKTHROUGH
      </div>

      {/* Intro Mascot Companion (0.0s - 6.0s) */}
      {frame < 185 && (
        <div
          style={{
            position: "absolute",
            left: 56,
            bottom: 92,
            opacity: mascotOpacity,
            transform: `translateX(${mascotX}px) translateY(${mascotFloatY}px) scale(${mascotScale})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              padding: 10,
              borderRadius: 24,
              background:
                "linear-gradient(145deg, rgba(255,255,255,0.16), rgba(255,255,255,0.04))",
              border: "1px solid rgba(255,255,255,0.2)",
              boxShadow:
                "0 24px 60px rgba(0,0,0,0.65), 0 0 42px rgba(99,102,241,0.35)",
            }}
          >
            <div
              style={{
                width: 172,
                height: 172,
                borderRadius: 18,
                background: "#FFFFFF",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Img
                src={ASSETS.mascotBuilder}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          </div>

          <div
            style={{
              padding: "5px 12px",
              borderRadius: 999,
              background: "rgba(12, 12, 18, 0.85)",
              border: "1px solid rgba(129, 140, 248, 0.45)",
              color: "#C7D2FE",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.06em",
            }}
          >
            HANDS-ON REVIEW
          </div>
        </div>
      )}

      {/* Outro Brand Card (65.5s - 69.0s) */}
      {frame >= 1965 && (
        <div
          style={{
            position: "absolute",
            right: 48,
            bottom: 96,
            opacity: outroOpacity,
            transform: `translateY(${outroY}px) scale(${outroScale})`,
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "14px 22px",
            borderRadius: 20,
            background: "rgba(12, 12, 18, 0.88)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(99, 102, 241, 0.45)",
            boxShadow:
              "0 20px 55px rgba(0,0,0,0.72), 0 0 40px rgba(99,102,241,0.32)",
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: "50%",
              background: "rgba(255, 255, 255, 0.95)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow:
                "0 0 28px rgba(99, 102, 241, 0.65), 0 0 42px rgba(59, 130, 246, 0.4)",
              transform: `rotate(${outroIconRotate}deg)`,
            }}
          >
            <Img
              src={ASSETS.logoIcon}
              style={{ width: 38, height: 38, objectFit: "contain" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <Img
              src={ASSETS.logoWordmark}
              style={{ height: 26, width: "auto", objectFit: "contain" }}
            />
            <span
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "#93C5FD",
              }}
            >
              Try Kenomic AI on Base Sepolia
            </span>
          </div>
        </div>
      )}

      {/* Final fade to black */}
      <AbsoluteFill
        style={{
          backgroundColor: "#000000",
          opacity: fadeOutBlack,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
