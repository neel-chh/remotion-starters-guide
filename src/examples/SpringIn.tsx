import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

// Left square: linear interpolate(). Right square: spring().
export const SpringIn = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // tag::values[]
  const linear = interpolate(frame, [0, 30], [0, 1], {extrapolateRight: 'clamp'});
  const springy = spring({frame, fps, config: {damping: 9}});
  // end::values[]

  return (
    <AbsoluteFill
      style={{
        backgroundColor: 'white',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 200,
      }}
    >
      {[linear, springy].map((scale, i) => (
        <div
          key={i}
          style={{width: 300, height: 300, backgroundColor: '#4D91FF', scale: String(scale)}}
        />
      ))}
    </AbsoluteFill>
  );
};
