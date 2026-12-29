import {AbsoluteFill} from 'remotion';

// ANTI-PATTERN, for demonstration only.
// A CSS animation runs on the browser's clock and ignores Remotion's frame number.
export const BrokenCssAnimation = () => (
  <AbsoluteFill style={{backgroundColor: 'white', justifyContent: 'center'}}>
    <style>{`@keyframes slide { from { left: 0; } to { left: 1620px; } }`}</style>
    <div
      style={{
        position: 'absolute',
        width: 300,
        height: 300,
        backgroundColor: '#ac0e31',
        animation: 'slide 2s linear forwards',
      }}
    />
  </AbsoluteFill>
);
