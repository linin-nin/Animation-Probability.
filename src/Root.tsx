import React from "react";
import { Composition, Still } from "remotion";
import { CharacterSheet, PoseSheet } from "./sheets/CharacterSheet";
import { BackgroundSheet, TimeWeatherSheet } from "./sheets/BackgroundSheet";
import { Episode, storyFrames } from "./episode/Episode";
import { LAYOUTS } from "./stickman/theme";
import type { Story } from "./episode/types";
import demo from "./videos/demo/story.json";
import { story as noOneIsComing } from "./videos/no-one-is-coming/story";
import { Thumbnail } from "./videos/no-one-is-coming/Thumbnail";
import tour from "./videos/backgrounds-tour/story.json";

// Every story is registered twice from the SAME story.json:
//   <Name>Short  9:16 1080x1920  YouTube Shorts / TikTok / Reels
//   <Name>Long   16:9 1920x1080  regular YouTube
const STORIES: Record<string, Story> = { Demo: demo as unknown as Story, Tour: tour as unknown as Story, NoOneIsComing: noOneIsComing };

export const Root: React.FC = () => (
  <>
    <Still id="CharacterSheet" component={CharacterSheet} width={1920} height={1080} />
    <Still id="NoOneIsComingThumbnail" component={Thumbnail} defaultProps={{ design: "bold" as "bold" | "lonely" | "choice" }} width={1920} height={1080} />
    <Still id="PoseSheet" component={PoseSheet} defaultProps={{ actor: "pip" }} width={1920} height={1080} />
    <Still id="BackgroundSheet" component={BackgroundSheet} defaultProps={{ format: "landscape" as const }} width={2400} height={1640} />
    <Still id="BackgroundSheetShort" component={BackgroundSheet} defaultProps={{ format: "portrait" as const }} width={2400} height={2040} />
    <Still id="TimeWeatherSheet" component={TimeWeatherSheet} width={2400} height={1340} />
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
