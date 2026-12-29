import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FadeUp} from '../../components/FadeUp';
import {Logo} from '../../components/Logo';
import type {TrailerProps} from '../schema';

export const Outro = ({outro, primaryColor}: Pick<TrailerProps, 'outro' | 'primaryColor'>) => {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  const button = spring({frame, fps, delay: 30, config: {damping: 12}});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        color: 'white',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <FadeUp delay={6}>
        <Logo size={150} />
      </FadeUp>
      <FadeUp delay={14} style={{width: Math.min(1300, width - 160), marginTop: 50}}>
        <div style={{fontSize: 96, fontWeight: 600, letterSpacing: -2.5, lineHeight: 1.1}}>
          {outro.title}
        </div>
      </FadeUp>
      <div
        style={{
          marginTop: 60,
          backgroundColor: primaryColor,
          borderRadius: 60,
          padding: '28px 64px',
          fontSize: 46,
          fontWeight: 600,
          scale: String(button),
        }}
      >
        {outro.button}
      </div>
      <FadeUp delay={42} style={{marginTop: 40, fontSize: 42}}>
        {outro.url}
      </FadeUp>
    </AbsoluteFill>
  );
};
