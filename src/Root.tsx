import React from "react";
import {Composition} from "remotion";
import {Sheet, Sheet2} from "./Sheet";
import {FPS, W, H} from "./config";
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Sheet" component={Sheet} durationInFrames={1} fps={FPS} width={W} height={H} />
    <Composition id="Sheet2" component={Sheet2} durationInFrames={1} fps={FPS} width={W} height={H} />
  </>
);
