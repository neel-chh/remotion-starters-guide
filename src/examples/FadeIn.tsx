// tag::component[]
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const FadeIn = ({title}: {title: string}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // From frame 0 to one second: opacity goes from 0 to 1.
  const opacity = interpolate(frame, [0, 1 * fps], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{backgroundColor: 'white', justifyContent: 'center', alignItems: 'center'}}
    >
      <h1 style={{opacity, fontSize: 120, fontFamily: 'sans-serif'}}>{title}</h1>
    </AbsoluteFill>
  );
};
// end::component[]
