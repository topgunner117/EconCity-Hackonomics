import {Composition, Folder} from 'remotion';
import '@fontsource/atkinson-hyperlegible/400.css';
import '@fontsource/atkinson-hyperlegible/700.css';
import '@fontsource/press-start-2p/400.css';
import {EconCityFilm} from './Film';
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
import {DURATION, FPS, HEIGHT, WIDTH} from './theme';

const sceneProps = {fps: FPS, width: WIDTH, height: HEIGHT};

export const VideoRoot = () => (
  <>
    <Composition
      id="EconCityDemo"
      component={EconCityFilm}
      durationInFrames={DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
    <Folder name="EconCity-Scenes">
      <Composition id="Scene01-Hook" component={HookScene} durationInFrames={270} {...sceneProps} />
      <Composition id="Scene02-Thesis" component={ThesisScene} durationInFrames={300} {...sceneProps} />
      <Composition id="Scene03-Reveal" component={RevealScene} durationInFrames={390} {...sceneProps} />
      <Composition id="Scene04-Explore" component={ExploreScene} durationInFrames={390} {...sceneProps} />
      <Composition id="Scene05-Learn" component={LearnScene} durationInFrames={360} {...sceneProps} />
      <Composition id="Scene06-Decide" component={DecisionScene} durationInFrames={570} {...sceneProps} />
      <Composition id="Scene07-Consequence" component={ConsequenceScene} durationInFrames={450} {...sceneProps} />
      <Composition id="Scene08-Helper" component={HelperScene} durationInFrames={330} {...sceneProps} />
      <Composition id="Scene09-Impact" component={ImpactScene} durationInFrames={390} {...sceneProps} />
      <Composition id="Scene10-Finale" component={FinaleScene} durationInFrames={312} {...sceneProps} />
    </Folder>
  </>
);
