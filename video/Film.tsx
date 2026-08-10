import {Audio} from '@remotion/media';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {Sequence, staticFile} from 'remotion';
import {ConsequenceScene} from './scenes/ConsequenceScene';
import {DecisionScene} from './scenes/DecisionScene';
import {ExploreScene} from './scenes/ExploreScene';
import {FinaleScene} from './scenes/FinaleScene';
import {HelperScene} from './scenes/HelperScene';
import {HookScene} from './scenes/HookScene';
import {ImpactScene} from './scenes/ImpactScene';
import {LearnScene} from './scenes/LearnScene';
import {RevealScene} from './scenes/RevealScene';
import {ThesisScene} from './scenes/ThesisScene';
import {FPS, TRANSITION} from './theme';

const timing = linearTiming({durationInFrames: TRANSITION});
const starts = [252, 534, 906, 1278, 1620, 2172, 2604, 2916, 3288];
const clicks = [1680, 1760, 1912, 2042, 2268, 2388, 2685];

const Soundtrack = () => (
  <>
    <Audio
      src={staticFile('video/audio/econcity-score-mastered.mp3')}
      volume={(frame) => {
        if (frame < 45) return (0.72 * frame) / 45;
        if (frame > 3480) return Math.max(0, (0.72 * (3600 - frame)) / 120);
        return 0.72;
      }}
    />
    {starts.map((start) => (
      <Sequence key={start} from={start} durationInFrames={30} premountFor={FPS}>
        <Audio src={staticFile('video/audio/whoosh.wav')} volume={0.24} />
      </Sequence>
    ))}
    {clicks.map((start) => (
      <Sequence key={start} from={start} durationInFrames={24} premountFor={FPS}>
        <Audio src={staticFile('video/audio/click.wav')} volume={0.2} />
      </Sequence>
    ))}
    <Sequence from={3298} durationInFrames={75} premountFor={FPS}>
      <Audio src={staticFile('video/audio/ding.wav')} volume={0.16} />
    </Sequence>
  </>
);

export const EconCityFilm = () => (
  <>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={270} premountFor={FPS} name="01 Hook">
        <HookScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={300} premountFor={FPS} name="02 Thesis">
        <ThesisScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={390} premountFor={FPS} name="03 Product reveal">
        <RevealScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={390} premountFor={FPS} name="04 Explore">
        <ExploreScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={360} premountFor={FPS} name="05 Learn">
        <LearnScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={570} premountFor={FPS} name="06 Decide">
        <DecisionScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={450} premountFor={FPS} name="07 Consequence">
        <ConsequenceScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={330} premountFor={FPS} name="08 Helper">
        <HelperScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={390} premountFor={FPS} name="09 Impact">
        <ImpactScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={312} premountFor={FPS} name="10 Finale">
        <FinaleScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Soundtrack />
  </>
);
