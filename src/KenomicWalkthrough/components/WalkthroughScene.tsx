import type { FC } from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CROSSFADE_FRAMES, type WalkthroughSceneConfig } from "../scenesData";
import { THEME } from "../theme";
import { InteractiveCue } from "./InteractiveCue";

type WalkthroughSceneProps = {
  scene: WalkthroughSceneConfig;
  isFirst?: boolean;
};

const KineticCallout: FC<{
  stepTag: string;
  title: string;
  highlights: readonly string[];
  align?: "left" | "right";
}> = ({ stepTag, title, highlights }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = title.split(" ");

  const tagSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const tagY = interpolate(tagSpring, [0, 1], [16, 0]);
  const tagOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 20,
        fontFamily: THEME.fontFamily,
      }}
    >
      {/* Step Pill */}
      <div
        style={{
          opacity: tagOpacity,
          transform: `translateY(${tagY}px)`,
          padding: "7px 16px",
          borderRadius: 999,
          background:
            "linear-gradient(90deg, rgba(99,102,241,0.28), rgba(59,130,246,0.24))",
          border: "1px solid rgba(129, 140, 248, 0.45)",
          color: "#C7D2FE",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          boxShadow: "0 8px 24px rgba(99, 102, 241, 0.2)",
        }}
      >
        {stepTag}
      </div>

      {/* Per-word mask reveal headline */}
      <h2
        style={{
          margin: 0,
          fontSize: 48,
          fontWeight: 800,
          lineHeight: 1.12,
          letterSpacing: "-0.03em",
          color: THEME.textPrimary,
          display: "flex",
          flexWrap: "wrap",
          columnGap: 12,
          rowGap: 4,
        }}
      >
        {words.map((word, idx) => {
          const wordSpring = spring({
            frame: Math.max(0, frame - idx * 3),
            fps,
            config: { damping: 14, stiffness: 120 },
          });
          const translateY = interpolate(wordSpring, [0, 1], [36, 0]);
          const opacity = interpolate(
            frame,
            [idx * 3, idx * 3 + 8],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const isHighlight = idx === words.length - 1 || idx === words.length - 2;

          return (
            <span
              key={`${word}-${idx}`}
              style={{
                display: "inline-block",
                overflow: "hidden",
                paddingBottom: 4,
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  transform: `translateY(${translateY}px)`,
                  opacity,
                  ...(isHighlight
                    ? {
                        background: THEME.gradientText,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }
                    : {}),
                }}
              >
                {word}
              </span>
            </span>
          );
        })}
      </h2>

      {/* Animated Highlight Chips */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          width: "100%",
          marginTop: 4,
        }}
      >
        {highlights.map((item, idx) => {
          const delay = 12 + idx * 7;
          const chipSpring = spring({
            frame: Math.max(0, frame - delay),
            fps,
            config: { damping: 14, stiffness: 120 },
          });
          const x = interpolate(chipSpring, [0, 1], [-22, 0]);
          const opacity = interpolate(frame, [delay, delay + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={item}
              style={{
                opacity,
                transform: `translateX(${x}px)`,
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "12px 18px",
                borderRadius: 14,
                background: "rgba(18, 18, 28, 0.72)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: `1px solid ${THEME.borderSubtle}`,
                boxShadow: "0 12px 28px rgba(0, 0, 0, 0.35)",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: THEME.gradientAccent,
                  boxShadow: "0 0 12px rgba(99, 102, 241, 0.8)",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: "#E2E8F0",
                  letterSpacing: "-0.01em",
                }}
              >
                {item}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const WalkthroughScene: FC<WalkthroughSceneProps> = ({
  scene,
  isFirst = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fluid spring entrance (slide + scale + opacity + 3D perspective straightening)
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const sceneOpacity = isFirst
    ? 1
    : interpolate(frame, [0, CROSSFADE_FRAMES], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const frameTranslateY = isFirst ? 0 : interpolate(enterSpring, [0, 1], [32, 0]);
  const frameScale = isFirst ? 1 : interpolate(enterSpring, [0, 1], [0.95, 1]);

  const initialTiltY =
    scene.layout === "split-right" ? -7 : scene.layout === "split-left" ? 7 : 0;
  const rotateY = interpolate(enterSpring, [0, 1], [initialTiltY, 0]);
  const rotateX = interpolate(enterSpring, [0, 1], [4, 0]);

  // Dynamic camera slow pan & zoom inside the frame
  const cameraZoom = interpolate(frame, [0, scene.durationInFrames], [1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panX = interpolate(
    frame,
    [0, scene.durationInFrames],
    [0, scene.panTarget.x],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const panY = interpolate(
    frame,
    [0, scene.durationInFrames],
    [0, scene.panTarget.y],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const isSplit = scene.layout !== "center";

  const deviceFrame = (
    <div
      style={{
        perspective: "1200px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
      }}
    >
      <div
        style={{
          position: "relative",
          maxWidth: "92%",
          maxHeight: "84%",
          borderRadius: 22,
          background: "rgba(14, 14, 21, 0.88)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          boxShadow:
            "0 36px 96px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 60px rgba(99, 102, 241, 0.16)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          transform: `translateY(${frameTranslateY}px) scale(${frameScale}) perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Top gradient hairline */}
        <div
          style={{
            height: 2,
            width: "100%",
            background: THEME.gradientAccent,
            flexShrink: 0,
          }}
        />

        {/* Sleek glass browser bar */}
        <div
          style={{
            height: 36,
            padding: "0 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "rgba(20, 20, 30, 0.92)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                background: "#EF4444",
              }}
            />
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                background: "#F59E0B",
              }}
            />
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                background: "#10B981",
              }}
            />
          </div>

          <div
            style={{
              padding: "3px 16px",
              borderRadius: 999,
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              color: THEME.textSecondary,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.03em",
              fontFamily: THEME.fontFamily,
            }}
          >
            app.kenomic.ai • {scene.id}
          </div>

          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "#818CF8",
              fontFamily: THEME.fontFamily,
            }}
          >
            BETA
          </div>
        </div>

        {/* Image Viewport with Camera Focus + InteractiveCue */}
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            backgroundColor: THEME.surface,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              transform: `scale(${cameraZoom}) translate(${panX}px, ${panY}px)`,
              transformOrigin: "center center",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Img
              src={scene.image}
              style={{
                maxWidth: isSplit ? 1060 : 1480,
                maxHeight: isSplit ? 710 : 680,
                width: "auto",
                height: "auto",
                objectFit: "contain",
                display: "block",
              }}
            />
            {scene.cue && (
              <InteractiveCue
                cue={scene.cue}
                durationInFrames={scene.durationInFrames}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        padding: isSplit ? "80px 68px 104px" : "76px 72px 104px",
        display: "flex",
        flexDirection:
          scene.layout === "split-left"
            ? "row-reverse"
            : scene.layout === "split-right"
              ? "row"
              : "column",
        alignItems: "center",
        justifyContent: "center",
        gap: isSplit ? 44 : 18,
        fontFamily: THEME.fontFamily,
      }}
    >
      {isSplit ? (
        <>
          <div style={{ flex: "0 0 34%", maxWidth: 520 }}>
            <KineticCallout
              stepTag={scene.stepTag}
              title={scene.title}
              highlights={scene.highlights}
            />
          </div>
          <div
            style={{
              flex: 1,
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {deviceFrame}
          </div>
        </>
      ) : (
        <>
          {/* Compact centered kinetic header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              flexShrink: 0,
            }}
          >
            <span
              style={{
                padding: "5px 14px",
                borderRadius: 999,
                background: THEME.gradientAccent,
                color: "#FFFFFF",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              {scene.stepTag}
            </span>
            <h2
              style={{
                margin: 0,
                fontSize: 30,
                fontWeight: 800,
                color: THEME.textPrimary,
                letterSpacing: "-0.02em",
              }}
            >
              {scene.title}
            </h2>
          </div>

          <div
            style={{
              flex: 1,
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {deviceFrame}
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
