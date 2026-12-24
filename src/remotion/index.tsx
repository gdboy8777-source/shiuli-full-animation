import React from "react";
import { registerRoot, Composition } from "remotion";
import { ShiuliScene01, SH01 } from "./Shiuli01";
import { ShiuliFullScene, FULL } from "./ShiuliFull";

const Root: React.FC = () => (
  <>
    <Composition id="Shiuli01" component={ShiuliScene01} durationInFrames={SH01.durationInFrames} fps={30} width={1920} height={1080} />
    <Composition id="ShiuliFull" component={ShiuliFullScene} durationInFrames={FULL.durationInFrames} fps={30} width={1920} height={1080} defaultProps={{ noAudio: false }} />
  </>
);
registerRoot(Root);
