import type { CSSProperties, FC, ReactNode } from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GLASS_CARD_STYLE, THEME } from "../theme";

type GlassCardProps = {
  children: ReactNode;
  delayFrames?: number;
  style?: CSSProperties;
  accentTop?: boolean;
};

export const GlassCard: FC<GlassCardProps> = ({
  children,
  delayFrames = 0,
  style,
  accentTop = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.8 },
  });

  const opacity = interpolate(
    frame,
    [delayFrames, delayFrames + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const translateY = interpolate(progress, [0, 1], [28, 0]);
  const scale = interpolate(progress, [0, 1], [0.95, 1]);

  return (
    <div
      style={{
        ...GLASS_CARD_STYLE,
        position: "relative",
        overflow: "hidden",
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        ...style,
      }}
    >
      {accentTop && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            background: THEME.gradientAccent,
          }}
        />
      )}
      {children}
    </div>
  );
};
