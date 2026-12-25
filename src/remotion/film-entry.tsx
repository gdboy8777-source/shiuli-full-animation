import React from "react";
import { registerRoot, Composition } from "remotion";
import { ShiuliFilmScene } from "./ShiuliFilm";
import { DURATION, FPS } from "../film/Film";

const Root: React.FC = () => (
  <Composition id="ShiuliFilm" component={ShiuliFilmScene} durationInFrames={DURATION} fps={FPS} width={1920} height={1080} defaultProps={{ noAudio: false }} />
);
registerRoot(Root);
