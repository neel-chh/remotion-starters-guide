import {Composition, Folder, Still} from 'remotion';
import de from '../props/de.json';
import {BrokenCssAnimation} from './examples/BrokenCssAnimation';
import {FadeIn} from './examples/FadeIn';
import {SpringIn} from './examples/SpringIn';
import {TwoScenes} from './examples/TwoScenes';
import {TimelineFigure} from './figures/TimelineFigure';
import {ReservlyTrailer} from './trailer/ReservlyTrailer';
import {trailerSchema} from './trailer/schema';
import {FPS, TRAILER_DURATION} from './trailer/timing';

const landscape = {fps: FPS, width: 1920, height: 1080};
const portrait = {fps: FPS, width: 1080, height: 1920};

export const RemotionRoot = () => (
  <>
    <Folder name="Trailer">
      <Composition
        id="ReservlyTrailer"
        component={ReservlyTrailer}
        durationInFrames={TRAILER_DURATION}
        {...landscape}
        schema={trailerSchema}
        defaultProps={de}
      />
      <Composition
        id="ReservlyTrailerVertical"
        component={ReservlyTrailer}
        durationInFrames={TRAILER_DURATION}
        {...portrait}
        schema={trailerSchema}
        defaultProps={de}
      />
    </Folder>
    <Folder name="Examples">
      <Composition
        id="FadeIn"
        component={FadeIn}
        durationInFrames={90}
        {...landscape}
        defaultProps={{title: 'Hello Remotion'}}
      />
      <Composition id="SpringIn" component={SpringIn} durationInFrames={60} {...landscape} />
      <Composition id="TwoScenes" component={TwoScenes} durationInFrames={120} {...landscape} />
      <Composition
        id="BrokenCssAnimation"
        component={BrokenCssAnimation}
        durationInFrames={60}
        {...landscape}
      />
    </Folder>
    <Still id="TimelineFigure" component={TimelineFigure} width={1620} height={500} />
  </>
);
