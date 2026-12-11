import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { KenomicWalkthrough50s } from "./KenomicWalkthrough/KenomicWalkthrough50s";
import { FPS, TOTAL_DURATION_FRAMES } from "./KenomicWalkthrough/scenesData";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition
        id="KenomicWalkthrough50s"
        component={KenomicWalkthrough50s}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
