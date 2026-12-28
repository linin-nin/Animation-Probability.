import React from "react";
import { Composition, registerRoot } from "remotion";
import { FPS, NO_ONE_FRAMES, NoOneIsComing } from "./NoOneIsComing";

// Own entry point: this film needs only its local Khmer fonts, not the cartoon template's web fonts.
registerRoot(() => <Composition id="NoOneIsComing" component={NoOneIsComing} durationInFrames={NO_ONE_FRAMES} fps={FPS} width={1920} height={1080} />);
