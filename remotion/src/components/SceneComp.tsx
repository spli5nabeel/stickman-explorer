import React from 'react';
import {AbsoluteFill} from 'remotion';
import type {Scene} from '../types';
import {Background} from './Background';
import {TitleBar} from './TitleBar';
import {StickFigure} from './StickFigure';
import {NarrationBar} from './NarrationBar';
import {ProgressDots} from './ProgressDots';
import {VisualElement} from './VisualElement';

interface Props {
  scene: Scene;
  sceneIndex: number;
  totalScenes: number;
}

export const SceneComp: React.FC<Props> = ({scene, sceneIndex, totalScenes}) => {
  return (
    <AbsoluteFill>
      <Background />
      <TitleBar title={scene.title} />

      {/* visual zone — clipped so elements never bleed into the narration/stick area */}
      <div style={{
        position: 'absolute',
        top: 160,
        left: 0,
        right: 0,
        height: 950,
        overflow: 'hidden',
        zIndex: 5,
      }}>
        {/* translate children so their y coords are relative to the frame, not this container */}
        <div style={{position: 'absolute', top: -160, left: 0, right: 0}}>
          {scene.visuals.map((vis, i) => (
            <VisualElement key={i} visual={vis} />
          ))}
        </div>
      </div>

      <StickFigure action={scene.stick_man_action} />

      {scene.narration && <NarrationBar text={scene.narration} />}

      <ProgressDots current={sceneIndex} total={totalScenes} />
    </AbsoluteFill>
  );
};
