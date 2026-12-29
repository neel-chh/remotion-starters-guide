import type {ReactNode} from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {FadeUp} from './FadeUp';

type Props = {
  title: string;
  text: string;
  background: string;
  color: string;
  children: ReactNode;
};

// Text next to a visual in landscape, text above the visual in portrait.
export const FeatureScene = ({title, text, background, color, children}: Props) => {
  // tag::portrait[]
  const {width, height} = useVideoConfig();
  const portrait = height > width;
  // end::portrait[]

  return (
    <AbsoluteFill
      style={{
        backgroundColor: background,
        color,
        flexDirection: portrait ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: portrait ? 90 : 110,
        padding: portrait ? '0 90px' : '0 130px',
      }}
    >
      <div style={{width: portrait ? '100%' : 700, flexShrink: 0}}>
        <FadeUp delay={8}>
          <div style={{fontSize: 88, fontWeight: 600, lineHeight: 1.08, letterSpacing: -2.5, textWrap: 'balance'}}>
            {title}
          </div>
        </FadeUp>
        <FadeUp delay={16}>
          <div style={{fontSize: 40, lineHeight: 1.4, marginTop: 32, textWrap: 'balance'}}>{text}</div>
        </FadeUp>
      </div>
      <FadeUp delay={12}>{children}</FadeUp>
    </AbsoluteFill>
  );
};
