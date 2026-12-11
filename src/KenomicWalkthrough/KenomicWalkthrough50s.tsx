import type { FC } from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { BackgroundLayer } from "./components/BackgroundLayer";
import { BrandOverlay } from "./components/BrandOverlay";
import { SubtitleBar } from "./components/SubtitleBar";
import { WalkthroughScene } from "./components/WalkthroughScene";
import { CROSSFADE_FRAMES, WALKTHROUGH_SCENES } from "./scenesData";
import { THEME } from "./theme";

export const KenomicWalkthrough50s: FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bg }}>
      <Audio src={staticFile("voiceover-full.wav")} />
      <BackgroundLayer />

      {WALKTHROUGH_SCENES.map((scene, index) => {
        const isFirst = index === 0;
        const isLast = index === WALKTHROUGH_SCENES.length - 1;
        const seqDuration = isLast
          ? scene.durationInFrames
          : scene.durationInFrames + CROSSFADE_FRAMES;

        const content = <WalkthroughScene scene={scene} isFirst={isFirst} />;

        if (isFirst) {
          return (
            <Sequence
              key={scene.id}
              durationInFrames={seqDuration}
              name={scene.label}
            >
              {content}
            </Sequence>
          );
        }

        return (
          <Sequence
            key={scene.id}
            from={scene.from}
            durationInFrames={seqDuration}
            name={scene.label}
          >
            {content}
          </Sequence>
        );
      })}

      <SubtitleBar />
      <BrandOverlay />
    </AbsoluteFill>
  );
};
