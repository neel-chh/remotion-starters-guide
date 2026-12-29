import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';

const Scene = ({label, color}: {label: string; color: string}) => {
  const frame = useCurrentFrame(); // starts at 0 inside every <Sequence>

  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        color: 'white',
        fontSize: 90,
        fontFamily: 'sans-serif',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {label}, local frame {frame}
    </AbsoluteFill>
  );
};

// tag::sequences[]
export const TwoScenes = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={60}>
      <Scene label="Scene A" color="#4D91FF" />
    </Sequence>
    <Sequence from={60} durationInFrames={60}>
      <Scene label="Scene B" color="#111111" />
    </Sequence>
  </AbsoluteFill>
);
// end::sequences[]
