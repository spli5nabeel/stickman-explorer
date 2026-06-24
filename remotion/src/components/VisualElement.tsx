import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import type {Visual} from '../types';

function useEntrance(delayFrames = 0) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const f = Math.max(0, frame - delayFrames);
  const progress = spring({
    fps,
    frame: f,
    config: {damping: 16, stiffness: 90},
    durationInFrames: Math.round(fps * 0.5),
  });
  const opacity = interpolate(f, [0, Math.round(fps * 0.25)], [0, 1], {
    extrapolateRight: 'clamp',
  });
  return {progress, opacity};
}

const TextLabel: React.FC<{v: Visual}> = ({v}) => {
  const {progress, opacity} = useEntrance();
  return (
    <div
      style={{
        position: 'absolute',
        left: (v.x ?? 540) - 400,
        top: v.y ?? 600,
        width: 800,
        textAlign: 'center',
        opacity,
        transform: `scale(${0.85 + 0.15 * progress})`,
      }}
    >
      <span
        style={{
          fontFamily: "'Arial Black', Arial, sans-serif",
          fontWeight: 900,
          fontSize: 72,
          color: '#c0392b',
          textShadow: '3px 3px 0 rgba(0,0,0,0.1)',
          display: 'inline-block',
        }}
      >
        {v.text}
      </span>
    </div>
  );
};

const ArrayVis: React.FC<{v: Visual}> = ({v}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const values = v.values ?? [];
  const highlight = v.highlight ?? -1;
  const n = values.length;
  const boxW = Math.min(130, (920 / Math.max(n, 1)));
  const boxH = boxW * 0.75;
  const gap = 10;
  const totalW = n * (boxW + gap) - gap;
  const startX = 540 - totalW / 2;

  return (
    <div style={{position: 'absolute', top: v.y ?? 700, left: 0, width: 1080}}>
      {values.map((val, i) => {
        const delay = i * 3;
        const f = Math.max(0, frame - delay);
        const p = spring({fps, frame: f, config: {damping: 14, stiffness: 100}});
        const op = interpolate(f, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
        const isHi = i === highlight;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: startX + i * (boxW + gap),
              width: boxW,
              height: boxH,
              opacity: op,
              transform: `translateY(${(1 - p) * 30}px)`,
            }}
          >
            {/* shadow */}
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 12,
              background: '#c8d4e8', transform: 'translate(3px,4px)',
            }} />
            {/* card */}
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 12,
              background: isHi ? '#dbeafe' : '#f8fafc',
              border: `${isHi ? 3 : 1.5}px solid ${isHi ? '#2980b9' : '#d1dce8'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{
                fontFamily: "'Arial Black', Arial, sans-serif",
                fontWeight: 900,
                fontSize: Math.min(52, boxW * 0.38),
                color: isHi ? '#c0392b' : '#1c2030',
              }}>
                {String(val)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const ArrowVis: React.FC<{v: Visual}> = ({v}) => {
  const {progress, opacity} = useEntrance();
  const x1 = v.x1 ?? 300, y1 = v.y1 ?? 600;
  const x2 = v.x2 ?? 780, y2 = v.y2 ?? 600;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const al = 30;
  const ax1 = x2 - al * Math.cos(angle - 0.45);
  const ay1 = y2 - al * Math.sin(angle - 0.45);
  const ax2 = x2 - al * Math.cos(angle + 0.45);
  const ay2 = y2 - al * Math.sin(angle + 0.45);

  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2;
  const mx = cx + (x2 - x1) * progress * 0.5 - (x2 - x1) / 2 + x1 - x1;

  return (
    <svg width={1080} height={1920} style={{position: 'absolute', top: 0, left: 0, pointerEvents: 'none', opacity}}>
      <line x1={x1} y1={y1} x2={x1 + (x2-x1)*progress} y2={y1 + (y2-y1)*progress}
            stroke="#2980b9" strokeWidth={6} strokeLinecap="round" />
      {progress > 0.9 && (
        <>
          <line x1={x2} y1={y2} x2={ax1} y2={ay1} stroke="#2980b9" strokeWidth={6} strokeLinecap="round" />
          <line x1={x2} y1={y2} x2={ax2} y2={ay2} stroke="#2980b9" strokeWidth={6} strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

const BoxVis: React.FC<{v: Visual}> = ({v}) => {
  const {progress, opacity} = useEntrance();
  const bx = v.x ?? (540 - 200), by = v.y ?? 580;
  const bw = v.w ?? 400, bh = v.h ?? 120;

  return (
    <div
      style={{
        position: 'absolute',
        left: bx, top: by, width: bw, height: bh,
        opacity,
        transform: `scale(${0.9 + 0.1 * progress})`,
      }}
    >
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 18,
        background: '#c8d4e8', transform: 'translate(4px,5px)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 18,
        background: 'white', border: '3px solid #2980b9',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {v.text && (
          <span style={{
            fontFamily: 'Arial, sans-serif', fontWeight: 700,
            fontSize: 46, color: '#1c2030', textAlign: 'center', padding: '0 16px',
          }}>
            {v.text}
          </span>
        )}
      </div>
    </div>
  );
};

const CodeVis: React.FC<{v: Visual}> = ({v}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const lines = v.lines ?? [];
  const x = v.x ?? 60, y = v.y ?? 550;
  const lineH = 58, pad = 28;
  const totalH = lines.length * lineH + pad * 2;

  return (
    <div
      style={{
        position: 'absolute',
        left: x - pad, top: y - pad,
        width: 1080 - 120, height: totalH,
      }}
    >
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 16,
        background: '#c8d4e8', transform: 'translate(4px,5px)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 16,
        background: '#f8fafc', border: '1.5px solid #d1dce8',
        padding: `${pad}px`,
        overflow: 'hidden',
      }}>
        {lines.map((line, i) => {
          const delay = i * 4;
          const f = Math.max(0, frame - delay);
          const op = interpolate(f, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
          return (
            <div key={i} style={{display: 'flex', height: lineH, alignItems: 'center', opacity: op}}>
              <span style={{
                fontFamily: 'Consolas, Courier New, monospace',
                fontSize: 38, color: '#a0aec0', width: 50, flexShrink: 0,
              }}>
                {i + 1}
              </span>
              <span style={{
                fontFamily: 'Consolas, Courier New, monospace',
                fontSize: 38, color: '#c0392b', fontWeight: 600,
              }}>
                {line}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const VisualElement: React.FC<{visual: Visual}> = ({visual}) => {
  switch (visual.type) {
    case 'text_label': return <TextLabel v={visual} />;
    case 'array': return <ArrayVis v={visual} />;
    case 'arrow': return <ArrowVis v={visual} />;
    case 'box': return <BoxVis v={visual} />;
    case 'code': return <CodeVis v={visual} />;
    default: return null;
  }
};
