import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import {Background} from './Background';
import {StickFigure} from './StickFigure';

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const slideUp = spring({
    fps, frame,
    config: {damping: 12, stiffness: 80},
    durationInFrames: Math.round(fps * 0.6),
  });

  const opacity = interpolate(frame, [0, Math.round(fps * 0.3)], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const textY = 700 + (1 - slideUp) * 50;

  return (
    <AbsoluteFill>
      <Background />

      <div
        style={{
          position: 'absolute', top: textY,
          left: 0, right: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          opacity,
        }}
      >
        <h1
          style={{
            fontFamily: "'Arial Black', Arial, sans-serif",
            fontWeight: 900, fontSize: 100,
            color: '#2980b9', margin: 0,
            textShadow: '3px 3px 0 rgba(41,128,185,0.2)',
          }}
        >
          Got it!
        </h1>
        <p
          style={{
            fontFamily: 'Arial, sans-serif',
            fontSize: 52, color: '#1c2030',
            margin: '20px 0 0', fontWeight: 600,
          }}
        >
          Now you know.
        </p>

        {/* divider */}
        <div style={{
          width: 200, height: 4,
          background: '#2980b9', borderRadius: 2,
          marginTop: 32,
        }} />

        <p style={{
          fontFamily: 'Arial, sans-serif',
          fontSize: 40, color: '#8ea5c0',
          margin: '24px 0 0',
        }}>
          👍 Like &amp; Subscribe
        </p>
      </div>

      <StickFigure action="celebrate" />
    </AbsoluteFill>
  );
};
