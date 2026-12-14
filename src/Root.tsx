import React from "react";
import { Composition, Still } from "remotion";
import { CharacterSheet, PoseSheet } from "./sheets/CharacterSheet";
import { Episode, storyFrames } from "./episode/Episode";
import { LAYOUTS } from "./stickman/theme";
import type { Story } from "./episode/types";
import demo from "./videos/demo/story.json";

// Every story is registered twice from the SAME story.json:
//   <Name>Short  9:16 1080x1920  YouTube Shorts / TikTok / Reels
//   <Name>Long   16:9 1920x1080  regular YouTube
const STORIES: Record<string, Story> = { Demo: demo as unknown as Story };

export const Root: React.FC = () => (
  <>
    <Still id="CharacterSheet" component={CharacterSheet} width={1920} height={1080} />
    <Still id="PoseSheet" component={PoseSheet} width={1920} height={1080} />
    {Object.entries(STORIES).map(([name, story]) => (
      <React.Fragment key={name}>
        <Composition id={`${name}Short`} component={Episode} defaultProps={{ story, format: "portrait" as const }}
          durationInFrames={storyFrames(story)} fps={story.meta.fps ?? 30} width={LAYOUTS.portrait.W} height={LAYOUTS.portrait.H} />
        <Composition id={`${name}Long`} component={Episode} defaultProps={{ story, format: "landscape" as const }}
          durationInFrames={storyFrames(story)} fps={story.meta.fps ?? 30} width={LAYOUTS.landscape.W} height={LAYOUTS.landscape.H} />
      </React.Fragment>
    ))}
  </>
);
