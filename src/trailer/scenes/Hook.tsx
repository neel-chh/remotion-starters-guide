import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FadeUp} from '../../components/FadeUp';
import type {TrailerProps} from '../schema';

const EVERY = 13; // frames between two requests

export const Hook = ({hook}: Pick<TrailerProps, 'hook'>) => {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  const columnWidth = Math.min(1200, width - 160);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        color: 'white',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{width: columnWidth, display: 'flex', flexDirection: 'column', gap: 24}}>
        {hook.requests.map((request, i) => {
          const pop = spring({frame, fps, delay: i * EVERY, config: {damping: 14}});
          return (
            <div
              key={request}
              style={{
                alignSelf: i % 2 === 0 ? 'flex-start' : 'flex-end',
                backgroundColor: '#262626',
                borderRadius: 40,
                padding: '24px 42px',
                fontSize: 46,
                scale: String(pop),
                opacity: interpolate(pop, [0, 0.5], [0, 1], {extrapolateRight: 'clamp'}),
                transformOrigin: i % 2 === 0 ? 'left bottom' : 'right bottom',
              }}
            >
              {request}
            </div>
          );
        })}
        <FadeUp delay={hook.requests.length * EVERY + 4} style={{marginTop: 48}}>
          <div style={{fontSize: 84, fontWeight: 600, letterSpacing: -2.5, lineHeight: 1.1}}>
            {hook.line}
          </div>
        </FadeUp>
      </div>
    </AbsoluteFill>
  );
};
