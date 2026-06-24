import React from 'react';
import {AbsoluteFill, Sequence, CalculateMetadataFunction} from 'remotion';
import type {VideoProps} from './types';
import {Intro} from './components/Intro';
import {SceneComp} from './components/SceneComp';
import {Outro} from './components/Outro';

const FPS = 30;
const INTRO_FRAMES = Math.round(1.8 * FPS);
const OUTRO_FRAMES = Math.round(2.0 * FPS);

export const calculateMetadata: CalculateMetadataFunction<VideoProps> = ({props}) => {
  const scenes = props.script?.scenes ?? [];
  const sceneDur = scenes.reduce(
    (sum, s) => sum + Math.round(s.duration_seconds * FPS),
    0,
  );
  return {
    durationInFrames: INTRO_FRAMES + sceneDur + OUTRO_FRAMES,
    fps: FPS,
    width: 1080,
    height: 1920,
  };
};

export const defaultProps: VideoProps = {
  script: {
    topic: 'Preview',
    scenes: [
      {
        title: 'Example Scene',
        narration: 'This is a preview of the stick man video.',
        stick_man_action: 'talk',
        duration_seconds: 4,
        visuals: [{type: 'text_label', text: 'Hello!', x: 540, y: 600}],
      },
    ],
  },
};

export const StickManVideo: React.FC<VideoProps> = ({script}) => {
  const scenes = script?.scenes ?? [];

  const sceneOffsets: number[] = [];
  let offset = INTRO_FRAMES;
  for (const scene of scenes) {
    sceneOffsets.push(offset);
    offset += Math.round(scene.duration_seconds * FPS);
  }
  const outroFrom = offset;

  return (
    <AbsoluteFill>
      <Sequence durationInFrames={INTRO_FRAMES}>
        <Intro topic={script.topic} />
      </Sequence>

      {scenes.map((scene, i) => {
        const dur = Math.round(scene.duration_seconds * FPS);
        return (
          <Sequence key={i} from={sceneOffsets[i]} durationInFrames={dur}>
            <SceneComp
              scene={scene}
              sceneIndex={i}
              totalScenes={scenes.length}
            />
          </Sequence>
        );
      })}

      <Sequence from={outroFrom} durationInFrames={OUTRO_FRAMES}>
        <Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
