import React from "react";
import { Composition } from "remotion";
import { SelfTest } from "./selftest/SelfTest";
import { PrimerosGigantes } from "./videos/primeros-gigantes/Video";
import PGTL from "./videos/primeros-gigantes/timeline.json";
import { ClaudeViral, CV_DUR } from "./videos/claude-viral/ClaudeViral";
// VIDEO-REGISTRY: Claude adds one <Composition> per video below (id = slug in PascalCase, duration from timeline.json).
export const Root: React.FC = () => <>
  <Composition id="SelfTest" component={SelfTest} width={1920} height={1080} fps={30} durationInFrames={120} />
  <Composition id="PrimerosGigantes" component={PrimerosGigantes} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(PGTL.duration * 30)} />
  <Composition id="ClaudeViral" component={ClaudeViral} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(CV_DUR * 30)} />
</>;
