import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import {Background} from './Background';
import {StickFigure} from './StickFigure';

interface Props {
  topic: string;
}

export const Intro: React.FC<Props> = ({topic}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const slideUp = spring({
    fps, frame,
    config: {damping: 14, stiffness: 80},
    durationInFrames: Math.round(fps * 0.7),
  });

  const lineWidth = interpolate(frame, [0, Math.round(fps * 0.6)], [0, 600], {
    extrapolateRight: 'clamp',
  });

  const subOpacity = interpolate(
    frame,
    [Math.round(fps * 0.4), Math.round(fps * 0.8)],
    [0, 1],
    {extrapolateRight: 'clamp'},
  );

  const titleY = 720 + (1 - slideUp) * 60;

  return (
    <AbsoluteFill>
      <Background />

      {/* accent ring */}
      <svg width={1080} height={1920} style={{position: 'absolute', top: 0, left: 0, pointerEvents: 'none'}}>
        <circle
          cx={540}
          cy={750}
          r={interpolate(frame, [0, Math.round(fps * 0.6)], [0, 320], {extrapolateRight: 'clamp'})}
          fill="none"
          stroke="#2980b9"
          strokeWidth={2}
          opacity={0.18}
        />
      </svg>

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: titleY,
          left: 0, right: 0,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: 0,
        }}
      >
        <h1
          style={{
            fontFamily: "'Arial Black', Arial, sans-serif",
            fontWeight: 900,
            fontSize: 80,
            color: '#1c2030',
            margin: 0,
            textAlign: 'center',
            letterSpacing: -2,
            padding: '0 40px',
            textShadow: '3px 3px 0 rgba(0,0,0,0.08)',
          }}
        >
          {topic.toUpperCase()}
        </h1>

        {/* animated underline */}
        <div
          style={{
            width: lineWidth,
            height: 4,
            background: '#2980b9',
            borderRadius: 2,
            marginTop: 16,
          }}
        />

        <p
          style={{
            fontFamily: 'Arial, sans-serif',
            fontSize: 52,
            color: '#2980b9',
            margin: '20px 0 0',
            opacity: subOpacity,
            fontWeight: 600,
            letterSpacing: 1,
          }}
        >
          explained by stick man
        </p>
      </div>

      {/* stick figure at bottom */}
      <StickFigure action="idle" />
    </AbsoluteFill>
  );
};
