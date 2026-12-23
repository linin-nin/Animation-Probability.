import React from "react";
import { Composition } from "remotion";
import { Scene1, SCENE1_FRAMES } from "./Scene1";

export const FilmRoot: React.FC = () => (
  <Composition id="GiveUpScene1" component={Scene1} durationInFrames={SCENE1_FRAMES} fps={30} width={1920} height={1080} />
);
