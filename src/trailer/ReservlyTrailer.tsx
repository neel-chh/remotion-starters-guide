import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {AbsoluteFill} from 'remotion';
import {FONT} from './fonts';
import {Music} from './Music';
import {Brand} from './scenes/Brand';
import {Hook} from './scenes/Hook';
import {Menu} from './scenes/Menu';
import {Outro} from './scenes/Outro';
import {Rewards} from './scenes/Rewards';
import {TablePlan} from './scenes/TablePlan';
import type {TrailerProps} from './schema';
import {SCENES, TRANSITION} from './timing';

const timing = linearTiming({durationInFrames: TRANSITION});

export const ReservlyTrailer = (props: TrailerProps) => {
  const {primaryColor} = props;

  return (
    <AbsoluteFill style={{fontFamily: FONT, backgroundColor: '#000000'}}>
      <TransitionSeries>
        <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES.hook}>
          <Hook hook={props.hook} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition timing={timing} presentation={fade()} />
        <TransitionSeries.Sequence name="Brand" durationInFrames={SCENES.brand}>
          <Brand claim={props.brand.claim} primaryColor={primaryColor} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition timing={timing} presentation={slide({direction: 'from-right'})} />
        <TransitionSeries.Sequence name="Table plan" durationInFrames={SCENES.tables}>
          <TablePlan tables={props.tables} primaryColor={primaryColor} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition timing={timing} presentation={slide({direction: 'from-right'})} />
        <TransitionSeries.Sequence name="Rewards" durationInFrames={SCENES.rewards}>
          <Rewards rewards={props.rewards} primaryColor={primaryColor} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition timing={timing} presentation={slide({direction: 'from-right'})} />
        <TransitionSeries.Sequence name="Menu" durationInFrames={SCENES.menu}>
          <Menu menu={props.menu} primaryColor={primaryColor} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition timing={timing} presentation={fade()} />
        <TransitionSeries.Sequence name="Outro" durationInFrames={SCENES.outro}>
          <Outro outro={props.outro} primaryColor={primaryColor} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <Music />
    </AbsoluteFill>
  );
};
