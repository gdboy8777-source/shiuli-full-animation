import React from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { Film } from "../film/Film";

const WEIGHTS: [string, string][] = [["500", "Medium"], ["600", "SemiBold"], ["700", "Bold"]];

export const ShiuliFilmScene: React.FC<{ noAudio?: boolean }> = ({ noAudio }) => {
  const frame = useCurrentFrame();
  const [ready, setReady] = React.useState(false);
  const [hold] = React.useState(() => delayRender("Hind Siliguri"));
  React.useEffect(() => {
    Promise.all(
      WEIGHTS.map(([w, n]) => new FontFace("Hind Siliguri", `url(${staticFile(`fonts/HindSiliguri-${n}.ttf`)})`, { weight: w }).load().then((f) => document.fonts.add(f)))
    ).then(() => setReady(true));
  }, []);
  React.useEffect(() => { if (ready) continueRender(hold); }, [ready, hold]);
  return (
    <AbsoluteFill style={{ background: "#120d1c" }}>
      {ready && <Film frame={frame} />}
      {!noAudio && <Audio src={staticFile("shiuli.mp3")} />}
    </AbsoluteFill>
  );
};
