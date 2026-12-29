import type {CSSProperties, ReactNode} from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {children: ReactNode; delay?: number; style?: CSSProperties};

export const FadeUp = ({children, delay = 0, style}: Props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const progress = spring({frame, fps, delay, config: {damping: 200}});
  const y = interpolate(progress, [0, 1], [40, 0]);

  return <div style={{...style, opacity: progress, translate: `0px ${y}px`}}>{children}</div>;
};
