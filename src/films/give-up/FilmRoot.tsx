import React from "react";
import { Composition, Still } from "remotion";
import { Scene1, SCENE1_FRAMES } from "./Scene1";
import { Scene2, SCENE2_FRAMES } from "./Scene2";
import { Scene3, SCENE3_FRAMES } from "./Scene3";
import { Scene4, SCENE4_FRAMES } from "./Scene4";
import { Scene5, SCENE5_FRAMES } from "./Scene5";
import { Scene6, SCENE6_FRAMES } from "./Scene6";
import { Scene7, SCENE7_FRAMES } from "./Scene7";
import { Scene8, SCENE8_FRAMES } from "./Scene8";
import { ThumbA, ThumbB } from "./Thumbnail";

export const FilmRoot: React.FC = () => (
  <>
    <Composition id="GiveUpScene1" component={Scene1} durationInFrames={SCENE1_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="GiveUpScene2" component={Scene2} durationInFrames={SCENE2_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="GiveUpScene3" component={Scene3} durationInFrames={SCENE3_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="GiveUpScene4" component={Scene4} durationInFrames={SCENE4_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="GiveUpScene5" component={Scene5} durationInFrames={SCENE5_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="GiveUpScene6" component={Scene6} durationInFrames={SCENE6_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="GiveUpScene7" component={Scene7} durationInFrames={SCENE7_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="GiveUpScene8" component={Scene8} durationInFrames={SCENE8_FRAMES} fps={30} width={1920} height={1080} />
    <Still id="GiveUpThumbA" component={ThumbA} width={1920} height={1080} />
    <Still id="GiveUpThumbB" component={ThumbB} width={1920} height={1080} />
  </>
);
