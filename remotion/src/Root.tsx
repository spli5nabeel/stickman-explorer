import React from 'react';
import {Composition} from 'remotion';
import {StickManVideo, calculateMetadata, defaultProps} from './StickManVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="StickMan"
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      component={StickManVideo as any}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      calculateMetadata={calculateMetadata as any}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={90}
      defaultProps={defaultProps}
    />
  );
};
