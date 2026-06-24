import React from 'react';
import {useCurrentFrame, useVideoConfig, spring} from 'remotion';

const U = 50;
const CX = 250;
const CY = 400;
const LW = 10;
const STICK = '#1c2030';
const ACCENT = '#2980b9';

interface Pose {
  headR: number;
  neck: [number, number];
  shoulderL: [number, number];
  shoulderR: [number, number];
  elbowL: [number, number];
  elbowR: [number, number];
  handL: [number, number];
  handR: [number, number];
  hip: [number, number];
  kneeL: [number, number];
  kneeR: [number, number];
  footL: [number, number];
  footR: [number, number];
}

const POSES: Record<string, Pose> = {
  idle: {
    headR: U * 0.75,
    neck: [0, -U * 2.0],
    shoulderL: [-U * 1.1, -U * 1.1],
    shoulderR: [U * 1.1, -U * 1.1],
    elbowL: [-U * 1.3, U * 0.2],
    elbowR: [U * 1.3, U * 0.2],
    handL: [-U * 1.2, U * 1.5],
    handR: [U * 1.2, U * 1.5],
    hip: [0, U * 1.6],
    kneeL: [-U * 0.7, U * 3.2],
    kneeR: [U * 0.7, U * 3.2],
    footL: [-U * 0.9, U * 4.8],
    footR: [U * 0.9, U * 4.8],
  },
  talk: {
    headR: U * 0.75,
    neck: [0, -U * 2.0],
    shoulderL: [-U * 1.1, -U * 1.1],
    shoulderR: [U * 1.1, -U * 1.1],
    elbowL: [-U * 0.9, U * 0.4],
    elbowR: [U * 1.6, -U * 0.3],
    handL: [-U * 0.8, U * 1.6],
    handR: [U * 2.1, -U * 0.9],
    hip: [0, U * 1.6],
    kneeL: [-U * 0.7, U * 3.2],
    kneeR: [U * 0.7, U * 3.2],
    footL: [-U * 0.9, U * 4.8],
    footR: [U * 0.9, U * 4.8],
  },
  point_right: {
    headR: U * 0.75,
    neck: [0, -U * 2.0],
    shoulderL: [-U * 1.1, -U * 1.1],
    shoulderR: [U * 1.1, -U * 1.1],
    elbowL: [-U * 0.9, U * 0.5],
    elbowR: [U * 1.8, -U * 1.1],
    handL: [-U * 0.8, U * 1.6],
    handR: [U * 3.0, -U * 1.1],
    hip: [0, U * 1.6],
    kneeL: [-U * 0.7, U * 3.2],
    kneeR: [U * 0.7, U * 3.2],
    footL: [-U * 0.9, U * 4.8],
    footR: [U * 0.9, U * 4.8],
  },
  point_left: {
    headR: U * 0.75,
    neck: [0, -U * 2.0],
    shoulderL: [-U * 1.1, -U * 1.1],
    shoulderR: [U * 1.1, -U * 1.1],
    elbowL: [-U * 1.8, -U * 1.1],
    elbowR: [U * 0.9, U * 0.5],
    handL: [-U * 3.0, -U * 1.1],
    handR: [U * 0.8, U * 1.6],
    hip: [0, U * 1.6],
    kneeL: [-U * 0.7, U * 3.2],
    kneeR: [U * 0.7, U * 3.2],
    footL: [-U * 0.9, U * 4.8],
    footR: [U * 0.9, U * 4.8],
  },
  think: {
    headR: U * 0.75,
    neck: [0, -U * 2.0],
    shoulderL: [-U * 1.1, -U * 1.1],
    shoulderR: [U * 1.1, -U * 1.1],
    elbowL: [-U * 0.7, U * 0.4],
    elbowR: [U * 1.5, -U * 0.8],
    handL: [-U * 0.6, U * 1.6],
    handR: [U * 0.9, -U * 1.7],
    hip: [0, U * 1.6],
    kneeL: [-U * 0.7, U * 3.2],
    kneeR: [U * 0.7, U * 3.2],
    footL: [-U * 0.9, U * 4.8],
    footR: [U * 0.9, U * 4.8],
  },
  celebrate: {
    headR: U * 0.75,
    neck: [0, -U * 2.0],
    shoulderL: [-U * 1.1, -U * 1.1],
    shoulderR: [U * 1.1, -U * 1.1],
    elbowL: [-U * 1.9, -U * 2.2],
    elbowR: [U * 1.9, -U * 2.2],
    handL: [-U * 1.6, -U * 3.6],
    handR: [U * 1.6, -U * 3.6],
    hip: [0, U * 1.6],
    kneeL: [-U * 1.0, U * 2.8],
    kneeR: [U * 1.0, U * 2.8],
    footL: [-U * 1.3, U * 4.3],
    footR: [U * 1.3, U * 4.3],
  },
  write: {
    headR: U * 0.75,
    neck: [0, -U * 2.0],
    shoulderL: [-U * 1.1, -U * 1.1],
    shoulderR: [U * 1.1, -U * 1.1],
    elbowL: [-U * 0.9, U * 0.5],
    elbowR: [U * 1.5, U * 0.0],
    handL: [-U * 0.8, U * 1.6],
    handR: [U * 2.0, U * 0.8],
    hip: [0, U * 1.6],
    kneeL: [-U * 0.7, U * 3.2],
    kneeR: [U * 0.7, U * 3.2],
    footL: [-U * 0.9, U * 4.8],
    footR: [U * 0.9, U * 4.8],
  },
  walk_a: {
    headR: U * 0.75,
    neck: [0, -U * 2.0],
    shoulderL: [-U * 1.1, -U * 1.1],
    shoulderR: [U * 1.1, -U * 1.1],
    elbowL: [-U * 1.6, -U * 0.1],
    elbowR: [U * 0.7, U * 0.4],
    handL: [-U * 2.0, U * 1.1],
    handR: [U * 0.7, U * 1.6],
    hip: [0, U * 1.6],
    kneeL: [-U * 0.3, U * 2.7],
    kneeR: [U * 0.9, U * 3.2],
    footL: [U * 0.1, U * 3.9],
    footR: [U * 1.1, U * 4.8],
  },
  walk_b: {
    headR: U * 0.75,
    neck: [0, -U * 2.0],
    shoulderL: [-U * 1.1, -U * 1.1],
    shoulderR: [U * 1.1, -U * 1.1],
    elbowL: [-U * 0.7, U * 0.4],
    elbowR: [U * 1.6, -U * 0.1],
    handL: [-U * 0.7, U * 1.6],
    handR: [U * 2.0, U * 1.1],
    hip: [0, U * 1.6],
    kneeL: [-U * 0.9, U * 3.2],
    kneeR: [U * 0.3, U * 2.7],
    footL: [-U * 1.1, U * 4.8],
    footR: [-U * 0.1, U * 3.9],
  },
};

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function interpPose(a: Pose, b: Pose, t: number): Pose {
  const lj = (ja: [number, number], jb: [number, number]): [number, number] => [
    lerp(ja[0], jb[0], t),
    lerp(ja[1], jb[1], t),
  ];
  return {
    headR: lerp(a.headR, b.headR, t),
    neck: lj(a.neck, b.neck),
    shoulderL: lj(a.shoulderL, b.shoulderL),
    shoulderR: lj(a.shoulderR, b.shoulderR),
    elbowL: lj(a.elbowL, b.elbowL),
    elbowR: lj(a.elbowR, b.elbowR),
    handL: lj(a.handL, b.handL),
    handR: lj(a.handR, b.handR),
    hip: lj(a.hip, b.hip),
    kneeL: lj(a.kneeL, b.kneeL),
    kneeR: lj(a.kneeR, b.kneeR),
    footL: lj(a.footL, b.footL),
    footR: lj(a.footR, b.footR),
  };
}

function Seg({
  a,
  b,
  width = LW,
}: {
  a: [number, number];
  b: [number, number];
  width?: number;
}) {
  return (
    <line
      x1={CX + a[0]}
      y1={CY + a[1]}
      x2={CX + b[0]}
      y2={CY + b[1]}
      stroke={STICK}
      strokeWidth={width}
      strokeLinecap="round"
    />
  );
}

function Joint({j}: {j: [number, number]}) {
  return (
    <circle
      cx={CX + j[0]}
      cy={CY + j[1]}
      r={7}
      fill={ACCENT}
      stroke="white"
      strokeWidth={2.5}
    />
  );
}

interface Props {
  action: string;
}

export const StickFigure: React.FC<Props> = ({action}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const isWalking = action === 'walk' || action === 'walk_a' || action === 'walk_b';
  const targetPoseName = POSES[action] ? action : 'idle';

  let pose: Pose;
  if (isWalking) {
    const cycle = (Math.sin((frame / 20) * Math.PI * 2) + 1) / 2;
    pose = interpPose(POSES.walk_a, POSES.walk_b, cycle);
  } else {
    const progress = spring({
      fps,
      frame,
      config: {damping: 14, stiffness: 70, mass: 0.9},
      durationInFrames: Math.round(fps * 0.6),
    });
    pose = interpPose(POSES.idle, POSES[targetPoseName], Math.min(1, progress));
  }

  const bob = Math.sin((frame / (fps * 3)) * Math.PI * 2) * 4;
  const headCX = CX + pose.neck[0];
  const headCY = CY + pose.neck[1] - pose.headR * 1.1 + bob;
  const shift = (j: [number, number]): [number, number] => [j[0], j[1] + bob];

  const segments: Array<[[number, number], [number, number], number?]> = [
    [shift(pose.neck), shift(pose.hip), LW + 2],
    [shift(pose.neck), shift(pose.shoulderL)],
    [shift(pose.neck), shift(pose.shoulderR)],
    [shift(pose.shoulderL), shift(pose.elbowL)],
    [shift(pose.elbowL), shift(pose.handL)],
    [shift(pose.shoulderR), shift(pose.elbowR)],
    [shift(pose.elbowR), shift(pose.handR)],
    [shift(pose.hip), shift(pose.kneeL)],
    [shift(pose.kneeL), shift(pose.footL)],
    [shift(pose.hip), shift(pose.kneeR)],
    [shift(pose.kneeR), shift(pose.footR)],
  ];

  const jointDots: [number, number][] = [
    shift(pose.shoulderL),
    shift(pose.shoulderR),
    shift(pose.elbowL),
    shift(pose.elbowR),
    shift(pose.hip),
    shift(pose.kneeL),
    shift(pose.kneeR),
  ];

  // eye offset relative to head center
  const eyeY = headCY - pose.headR * 0.18;
  const er = Math.max(5, pose.headR * 0.1);
  const mouthY = headCY + pose.headR * 0.28;
  const mw = pose.headR * 0.38;

  return (
    <svg
      width={500}
      height={700}
      style={{
        position: 'absolute',
        left: 290,
        top: 1130,
        overflow: 'visible',
      }}
    >
      <defs>
        <filter id="fig-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="4" dy="5" stdDeviation="7" floodColor="#b0bcd4" floodOpacity="0.7" />
        </filter>
      </defs>

      <g filter="url(#fig-shadow)">
        {/* head */}
        <circle
          cx={headCX}
          cy={headCY}
          r={pose.headR}
          fill="white"
          stroke={STICK}
          strokeWidth={LW}
        />

        {/* body */}
        {segments.map(([a, b, w], i) => (
          <Seg key={i} a={a} b={b} width={w} />
        ))}

        {/* joints */}
        {jointDots.map((j, i) => (
          <Joint key={i} j={j} />
        ))}

        {/* eyes */}
        <circle cx={headCX - pose.headR * 0.32} cy={eyeY} r={er} fill={STICK} />
        <circle cx={headCX + pose.headR * 0.32} cy={eyeY} r={er} fill={STICK} />

        {/* smile */}
        <path
          d={`M ${headCX - mw} ${mouthY} Q ${headCX} ${mouthY + pose.headR * 0.22} ${headCX + mw} ${mouthY}`}
          stroke={STICK}
          strokeWidth={Math.max(3, LW / 2)}
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};
