import type { FC } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CROSSFADE_FRAMES, WALKTHROUGH_SCENES } from "../scenesData";
import { THEME } from "../theme";

export const SubtitleBar: FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeScene =
    WALKTHROUGH_SCENES.find(
      (scene) =>
        frame >= scene.from && frame < scene.from + scene.durationInFrames,
    ) ?? WALKTHROUGH_SCENES[WALKTHROUGH_SCENES.length - 1];

  const localFrame = frame - activeScene.from;

  const textSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const textY = interpolate(textSpring, [0, 1], [12, 0]);

  const opacity = interpolate(
    localFrame,
    [
      0,
      CROSSFADE_FRAMES,
      activeScene.durationInFrames - CROSSFADE_FRAMES,
      activeScene.durationInFrames,
    ],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 20,
        paddingLeft: 64,
        paddingRight: 64,
        fontFamily: THEME.fontFamily,
      }}
    >
      <div
        style={{
          opacity,
          display: "flex",
          alignItems: "center",
          gap: 14,
          maxWidth: 1420,
          padding: "12px 24px",
          borderRadius: 999,
          background: "rgba(12, 12, 18, 0.72)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          border: `1px solid ${THEME.borderSubtle}`,
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.55)",
        }}
      >
        <span
          style={{
            padding: "4px 12px",
            borderRadius: 999,
            background: THEME.gradientAccent,
            color: "#FFFFFF",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          {activeScene.label}
        </span>

        <span
          style={{
            fontSize: 20,
            fontWeight: 600,
            color: THEME.textPrimary,
            lineHeight: 1.3,
            letterSpacing: "-0.01em",
            transform: `translateY(${textY}px)`,
          }}
        >
          {activeScene.subtitle}
        </span>
      </div>
    </AbsoluteFill>
  );
};
