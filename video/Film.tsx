import {Audio} from '@remotion/media';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {Sequence, staticFile} from 'remotion';
import {AdvancedScene} from './scenes/AdvancedScene';
import {ConsequenceScene} from './scenes/ConsequenceScene';
import {CouncilScene} from './scenes/CouncilScene';
import {DecisionScene} from './scenes/DecisionScene';
import {ExploreScene} from './scenes/ExploreScene';
import {FinaleScene} from './scenes/FinaleScene';
import {HelperScene} from './scenes/HelperScene';
import {HookScene} from './scenes/HookScene';
import {ImpactScene} from './scenes/ImpactScene';
import {LearnScene} from './scenes/LearnScene';
import {RevealScene} from './scenes/RevealScene';
import {TechnologyScene} from './scenes/TechnologyScene';
import {TutorialScene} from './scenes/TutorialScene';
import {DURATION, FPS, TRANSITION} from './theme';

const timing = linearTiming({durationInFrames: TRANSITION});
const starts = [142, 344, 636, 898, 1100, 1332, 1774, 2006, 2418, 2740, 3002, 3270];
const clicks = [386, 1372, 1408, 1518, 1546, 1844, 2460, 2556];

const Soundtrack = () => (
  <>
    <Audio
      src={staticFile('video/audio/econcity-score-mastered.mp3')}
      playbackRate={3600 / DURATION}
      volume={(frame) => {
        if (frame < 36) return (0.72 * frame) / 36;
        if (frame > DURATION - 120) return Math.max(0, (0.72 * (DURATION - frame)) / 120);
        return 0.72;
      }}
    />
    {starts.map((start) => (
      <Sequence key={start} from={start} durationInFrames={24} premountFor={FPS}>
        <Audio src={staticFile('video/audio/whoosh.wav')} volume={0.2} />
      </Sequence>
    ))}
    {clicks.map((start) => (
      <Sequence key={start} from={start} durationInFrames={20} premountFor={FPS}>
        <Audio src={staticFile('video/audio/click.wav')} volume={0.2} />
      </Sequence>
    ))}
    <Sequence from={3590} durationInFrames={64} premountFor={FPS}>
      <Audio src={staticFile('video/audio/ding.wav')} volume={0.16} />
    </Sequence>
  </>
);

export const EconCityFilm = () => (
  <>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={150} premountFor={FPS} name="01 Hook">
        <HookScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={210} premountFor={FPS} name="02 Product reveal">
        <RevealScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={300} premountFor={FPS} name="03 Explore">
        <ExploreScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={270} premountFor={FPS} name="04 Learn in context">
        <LearnScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={210} premountFor={FPS} name="05 Tutorial">
        <TutorialScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={240} premountFor={FPS} name="06 Systems mode">
        <AdvancedScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={450} premountFor={FPS} name="07 Decision loop">
        <DecisionScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={240} premountFor={FPS} name="08 Council pressure">
        <CouncilScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={420} premountFor={FPS} name="09 Connected consequence">
        <ConsequenceScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={330} premountFor={FPS} name="10 Helper">
        <HelperScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={270} premountFor={FPS} name="11 Technology">
        <TechnologyScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={276} premountFor={FPS} name="12 Impact">
        <ImpactScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={450} premountFor={FPS} name="13 Finale">
        <FinaleScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Soundtrack />
  </>
);
