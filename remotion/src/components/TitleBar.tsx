import React from 'react';
import {useCurrentFrame, useVideoConfig, spring} from 'remotion';

interface Props {
  title: string;
}

export const TitleBar: React.FC<Props> = ({title}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress = spring({
    fps,
    frame,
    config: {damping: 16, stiffness: 90},
    durationInFrames: Math.round(fps * 0.5),
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 155,
        background: 'white',
        borderBottom: '4px solid #2980b9',
        display: 'flex',
        alignItems: 'center',
        paddingLeft: 28,
        boxShadow: '0 2px 20px rgba(0,0,0,0.08)',
        transform: `translateY(${(1 - progress) * -155}px)`,
      }}
    >
      {/* left accent stripe */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 8,
          background: '#2980b9',
        }}
      />
      <span
        style={{
          fontFamily: "'Arial Black', Arial, sans-serif",
          fontWeight: 900,
          fontSize: 62,
          color: '#1c2030',
          letterSpacing: -1,
          marginLeft: 16,
          textShadow: '2px 2px 0 rgba(0,0,0,0.08)',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          maxWidth: 1020,
        }}
      >
        {title}
      </span>
    </div>
  );
};
