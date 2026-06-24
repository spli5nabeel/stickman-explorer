import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';

interface Props {
  text: string;
}

export const NarrationBar: React.FC<Props> = ({text}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const slideUp = spring({
    fps,
    frame,
    config: {damping: 18, stiffness: 100},
    durationInFrames: Math.round(fps * 0.5),
  });

  const opacity = interpolate(frame, [0, Math.round(fps * 0.3)], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 590,
        left: 30,
        right: 30,
        opacity,
        transform: `translateY(${(1 - slideUp) * 40}px)`,
        zIndex: 50,
      }}
    >
      {/* shadow card */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 28,
          background: '#c8d4e8',
          transform: 'translate(4px, 5px)',
        }}
      />
      {/* main card */}
      <div
        style={{
          position: 'relative',
          background: 'white',
          borderRadius: 28,
          border: '3px solid #2980b9',
          padding: '28px 44px',
        }}
      >
        {/* accent left bar */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 12,
            bottom: 12,
            width: 6,
            background: '#2980b9',
            borderRadius: 4,
          }}
        />
        <p
          style={{
            margin: 0,
            fontFamily: 'Arial, sans-serif',
            fontSize: 48,
            fontWeight: 700,
            color: '#1c2030',
            lineHeight: 1.4,
            textAlign: 'center',
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
};
