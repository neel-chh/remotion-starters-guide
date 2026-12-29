import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FeatureScene} from '../../components/FeatureScene';
import {Phone} from '../../components/Phone';
import type {TrailerProps} from '../schema';

const STAMPS = 8;
const FIRST_STAMP = 32;
const STAMP_EVERY = 9;

export const Rewards = ({rewards, primaryColor}: Pick<TrailerProps, 'rewards' | 'primaryColor'>) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cardFull = FIRST_STAMP + STAMPS * STAMP_EVERY + 6;
  const done = spring({frame, fps, delay: cardFull, config: {damping: 13}});

  return (
    <FeatureScene title={rewards.title} text={rewards.text} background={primaryColor} color="white">
      <Phone>
        <div style={{fontSize: 38, fontWeight: 600, lineHeight: 1.2}}>{rewards.cardTitle}</div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            justifyItems: 'center',
            gap: 18,
            marginTop: 34,
          }}
        >
          {new Array(STAMPS).fill(null).map((_, i) => {
            // tag::stamp[]
            const stamp = spring({
              frame,
              fps,
              delay: FIRST_STAMP + i * STAMP_EVERY,
              config: {damping: 12, stiffness: 180},
            });
            // end::stamp[]
            return (
              <div
                key={i}
                style={{width: 98, height: 98, borderRadius: 49, backgroundColor: '#EDEDED'}}
              >
                <div
                  style={{
                    width: 98,
                    height: 98,
                    borderRadius: 49,
                    backgroundColor: primaryColor,
                    scale: String(stamp),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="50" height="50" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12.5l4.5 4.5L19 7.5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
        <div
          style={{
            marginTop: 34,
            borderRadius: 26,
            backgroundColor: '#000000',
            color: 'white',
            textAlign: 'center',
            padding: '24px 10px',
            fontSize: 30,
            fontWeight: 600,
            opacity: interpolate(done, [0, 0.4], [0, 1], {extrapolateRight: 'clamp'}),
            scale: String(interpolate(done, [0, 1], [0.7, 1])),
          }}
        >
          {rewards.done}
        </div>
      </Phone>
    </FeatureScene>
  );
};
