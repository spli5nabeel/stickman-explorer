import React from 'react';

interface Props {
  current: number;
  total: number;
}

export const ProgressDots: React.FC<Props> = ({current, total}) => {
  const spacing = 28;
  const totalWidth = (total - 1) * spacing;
  const startX = 540 - totalWidth / 2;

  return (
    <svg
      width={1080}
      height={40}
      style={{position: 'absolute', top: 1860, left: 0}}
    >
      {Array.from({length: total}, (_, i) => {
        const cx = startX + i * spacing;
        if (i === current) {
          return (
            <circle key={i} cx={cx} cy={20} r={10} fill="#2980b9" />
          );
        }
        if (i < current) {
          return (
            <circle
              key={i}
              cx={cx}
              cy={20}
              r={7}
              fill="#2980b9"
              opacity={0.4}
            />
          );
        }
        return (
          <circle
            key={i}
            cx={cx}
            cy={20}
            r={7}
            fill="none"
            stroke="#c8d4e8"
            strokeWidth={2}
          />
        );
      })}
    </svg>
  );
};
