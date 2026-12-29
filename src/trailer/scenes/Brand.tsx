import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FadeUp} from '../../components/FadeUp';
import {Logo} from '../../components/Logo';

export const Brand = ({claim, primaryColor}: {claim: string; primaryColor: string}) => {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  const scale = spring({frame, fps, delay: 6, config: {damping: 11}});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: primaryColor,
        color: 'white',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: 56,
      }}
    >
      <div style={{scale: String(scale)}}>
        <Logo size={230} inverted />
      </div>
      <FadeUp delay={20} style={{width: Math.min(1250, width - 160)}}>
        <div style={{fontSize: 92, fontWeight: 600, letterSpacing: -2.5, lineHeight: 1.1}}>
          {claim}
        </div>
      </FadeUp>
    </AbsoluteFill>
  );
};
