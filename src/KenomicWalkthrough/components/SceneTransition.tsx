import type { FC, ReactNode } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

type SceneTransitionProps = {
  children: ReactNode;
  durationInFrames: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  skipFadeOut?: boolean;
};

export const SceneTransition: FC<SceneTransitionProps> = ({
  children,
  durationInFrames,
  fadeInFrames = 15,
  fadeOutFrames = 15,
  skipFadeOut = false,
}) => {
  const frame = useCurrentFrame();

  const enterOpacity = interpolate(frame, [0, fadeInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitOpacity = skipFadeOut
    ? 1
    : interpolate(
        frame,
        [durationInFrames - fadeOutFrames, durationInFrames],
        [1, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        },
      );

  const enterX = interpolate(frame, [0, fadeInFrames], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitX = skipFadeOut
    ? 0
    : interpolate(
        frame,
        [durationInFrames - fadeOutFrames, durationInFrames],
        [0, -24],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        },
      );

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * exitOpacity,
        transform: `translateX(${enterX + exitX}px)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
