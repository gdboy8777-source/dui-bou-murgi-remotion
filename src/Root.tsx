import React from "react";
import {Composition} from "remotion";
import {Sheet, Sheet2} from "./Sheet";
import {Film} from "./ui/Film";
import {SHOTS} from "./scenes";
import {FPS, W, H, SHOW_BUBBLES} from "./config";
import {TOTAL_FRAMES} from "./lib/timeline";
const Main: React.FC<{showBubbles: boolean; withAudio: boolean}> = (p) => <Film shots={SHOTS} showBubbles={p.showBubbles} withAudio={p.withAudio} />;
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Film" component={Main} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} defaultProps={{showBubbles: SHOW_BUBBLES, withAudio: false}} />
    <Composition id="Sheet" component={Sheet} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Sheet2" component={Sheet2} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
);
