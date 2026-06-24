import React from 'react';
import {AbsoluteFill} from 'remotion';

export const Background: React.FC = () => (
  <AbsoluteFill
    style={{
      background: 'linear-gradient(180deg, #ffffff 0%, #f0f5ff 100%)',
      backgroundImage:
        'linear-gradient(180deg, #ffffff 0%, #f0f5ff 100%), ' +
        'radial-gradient(circle, #dde6f5 1px, transparent 1px)',
      backgroundSize: 'cover, 90px 90px',
    }}
  >
    {/* Dot grid overlay */}
    <svg
      width="100%"
      height="100%"
      style={{position: 'absolute', top: 0, left: 0, opacity: 0.5}}
    >
      <defs>
        <pattern id="dots" x="0" y="0" width="90" height="90" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1.5" fill="#c8d4e8" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dots)" />
    </svg>
  </AbsoluteFill>
);
