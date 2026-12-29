import {Audio} from '@remotion/media';
import {interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export const Music = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  // tag::volume[]
  const volume = interpolate(
    frame,
    [0, 10, durationInFrames - 45, durationInFrames - 1],
    [0, 0.7, 0.7, 0],
  );

  return <Audio src={staticFile('music.wav')} volume={volume} />;
  // end::volume[]
};
