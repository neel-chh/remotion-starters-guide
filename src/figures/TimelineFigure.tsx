import {AbsoluteFill} from 'remotion';
import {FONT} from '../trailer/fonts';
import {FPS, SCENES, TRAILER_DURATION, TRANSITION} from '../trailer/timing';

const NAMES = ['Hook', 'Brand', 'Table plan', 'Rewards', 'Menu', 'Outro'];
const SCALE = 2;

// Draws the timeline figure of the paper from the real timing constants.
export const TimelineFigure = () => {
  const lengths = Object.values(SCENES);
  const starts = lengths.map(
    (_, i) => lengths.slice(0, i).reduce((sum, n) => sum + n, 0) - i * TRANSITION,
  );

  return (
    <AbsoluteFill style={{backgroundColor: 'white', fontFamily: FONT, color: '#333333', padding: 50}}>
      <div style={{position: 'relative', width: TRAILER_DURATION * SCALE, height: 420}}>
        {[...starts, TRAILER_DURATION].map((s) => (
          <div key={s} style={{position: 'absolute', left: s * SCALE, top: 0, height: 400, borderLeft: '2px solid #DDDDDD', fontSize: 22, lineHeight: 1.3, paddingLeft: 6, whiteSpace: 'nowrap'}}>
            {s}
            <br />
            {(s / FPS).toFixed(1)} s
          </div>
        ))}
        {lengths.map((length, i) => (
          <div
            key={NAMES[i]}
            style={{
              position: 'absolute',
              left: starts[i] * SCALE,
              top: 75 + i * 54,
              width: length * SCALE,
              height: 46,
              borderRadius: 8,
              backgroundColor: '#4D91FF',
              color: 'white',
              fontSize: 22,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              paddingLeft: 14,
              boxSizing: 'border-box',
            }}
          >
            {NAMES[i]} ({length})
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
