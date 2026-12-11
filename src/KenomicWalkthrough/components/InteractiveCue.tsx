import type { FC } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import type { InteractiveCueType } from "../scenesData";

type InteractiveCueProps = {
  cue: InteractiveCueType;
  durationInFrames: number;
};

const CursorSvg: FC = () => (
  <svg
    width="34"
    height="34"
    viewBox="0 0 28 28"
    fill="none"
    style={{
      filter: "drop-shadow(0 6px 12px rgba(0, 0, 0, 0.65))",
    }}
  >
    <path
      d="M5.5 3.5L22.5 13.8L14.6 15.8L11.2 23.2L5.5 3.5Z"
      fill="#FFFFFF"
      stroke="#07070B"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const CursorAndRipple: FC<{
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  clickFrame: number;
  ringColor?: string;
}> = ({
  fromX,
  fromY,
  toX,
  toY,
  clickFrame,
  ringColor = "#6366F1",
}) => {
  const frame = useCurrentFrame();

  const moveStart = Math.max(14, clickFrame - 34);

  const cursorX = interpolate(frame, [moveStart, clickFrame - 4], [fromX, toX], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const cursorY = interpolate(frame, [moveStart, clickFrame - 4], [fromY, toY], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const cursorOpacity = interpolate(frame, [moveStart - 6, moveStart + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cursorScale = interpolate(
    frame,
    [clickFrame - 2, clickFrame + 3, clickFrame + 9],
    [1, 0.82, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const rippleSize = interpolate(
    frame,
    [clickFrame, clickFrame + 24],
    [12, 86],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );
  const rippleOpacity = interpolate(
    frame,
    [clickFrame, clickFrame + 4, clickFrame + 24],
    [0, 0.9, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const targetGlowOpacity = interpolate(
    frame,
    [clickFrame - 6, clickFrame + 4, clickFrame + 28],
    [0, 0.95, 0.35],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <>
      {/* Target pulse ring */}
      {frame >= clickFrame - 6 && (
        <div
          style={{
            position: "absolute",
            left: `${toX}%`,
            top: `${toY}%`,
            width: 38,
            height: 38,
            borderRadius: "50%",
            transform: "translate(-50%, -50%)",
            border: `2px solid ${ringColor}`,
            boxShadow: `0 0 24px ${ringColor}`,
            opacity: targetGlowOpacity,
          }}
        />
      )}

      {/* Expanding click ripple */}
      {frame >= clickFrame && (
        <div
          style={{
            position: "absolute",
            left: `${toX}%`,
            top: `${toY}%`,
            width: rippleSize,
            height: rippleSize,
            borderRadius: "50%",
            transform: "translate(-50%, -50%)",
            border: `2.5px solid ${ringColor}`,
            background: `${ringColor}28`,
            opacity: rippleOpacity,
          }}
        />
      )}

      {/* Animated SVG Cursor */}
      <div
        style={{
          position: "absolute",
          left: `${cursorX}%`,
          top: `${cursorY}%`,
          opacity: cursorOpacity,
          transform: `translate(-4px, -4px) scale(${cursorScale})`,
          transformOrigin: "4px 4px",
        }}
      >
        <CursorSvg />
      </div>
    </>
  );
};

const GlowBox: FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  delay?: number;
}> = ({ x, y, w, h, color, delay = 14 }) => {
  const frame = useCurrentFrame();
  const enterOpacity = interpolate(frame, [delay, delay + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 0.72 + Math.sin(frame * 0.14) * 0.28;

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: `${w}%`,
        height: `${h}%`,
        transform: "translate(-50%, -50%)",
        borderRadius: 12,
        border: `2px solid ${color}`,
        boxShadow: `0 0 28px ${color}99, inset 0 0 18px ${color}33`,
        opacity: enterOpacity * pulse,
      }}
    />
  );
};

export const InteractiveCue: FC<InteractiveCueProps> = ({
  cue,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  if (cue.kind === "cursor-click") {
    return (
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <CursorAndRipple
          fromX={cue.fromX}
          fromY={cue.fromY}
          toX={cue.toX}
          toY={cue.toY}
          clickFrame={cue.clickFrame}
          ringColor={cue.ringColor}
        />
      </div>
    );
  }

  if (cue.kind === "dual-glow") {
    return (
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {cue.targets.map((t, idx) => (
          <GlowBox
            key={idx}
            x={t.x}
            y={t.y}
            w={t.w}
            h={t.h}
            color={t.color}
            delay={16 + idx * 18}
          />
        ))}
      </div>
    );
  }

  if (cue.kind === "glow-and-click") {
    return (
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <GlowBox
          x={cue.glow.x}
          y={cue.glow.y}
          w={cue.glow.w}
          h={cue.glow.h}
          color={cue.glow.color}
          delay={12}
        />
        <CursorAndRipple
          fromX={cue.fromX}
          fromY={cue.fromY}
          toX={cue.toX}
          toY={cue.toY}
          clickFrame={cue.clickFrame}
          ringColor={cue.glow.color}
        />
      </div>
    );
  }

  // curve-pulse: glowing pulse line tracing the bonding curve
  const progress = interpolate(
    frame,
    [16, Math.max(36, durationInFrames - 24)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  const pathD = cue.points
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
    .join(" ");

  const segFloat = progress * (cue.points.length - 1);
  const segIndex = Math.min(cue.points.length - 2, Math.floor(segFloat));
  const segT = segFloat - segIndex;
  const p0 = cue.points[segIndex];
  const p1 = cue.points[segIndex + 1];
  const dotX = p0.x + (p1.x - p0.x) * segT;
  const dotY = p0.y + (p1.y - p0.y) * segT;

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    >
      <defs>
        <filter id="curve-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.1" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path
        d={pathD}
        fill="none"
        stroke="#34D399"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - progress}
        filter="url(#curve-glow)"
        opacity={0.95}
      />

      <circle
        cx={dotX}
        cy={dotY}
        r="1.4"
        fill="#FFFFFF"
        stroke="#34D399"
        strokeWidth="0.6"
        filter="url(#curve-glow)"
      />
    </svg>
  );
};
