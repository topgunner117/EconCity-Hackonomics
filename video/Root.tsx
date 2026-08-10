import {Composition, Folder} from 'remotion';
import '@fontsource/atkinson-hyperlegible/400.css';
import '@fontsource/atkinson-hyperlegible/700.css';
import '@fontsource/press-start-2p/400.css';
import {EconCityFilm} from './Film';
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
import {DURATION, FPS, HEIGHT, WIDTH} from './theme';

const sceneProps = {fps: FPS, width: WIDTH, height: HEIGHT};

export const VideoRoot = () => (
  <>
    <Composition id="EconCityDemo" component={EconCityFilm} durationInFrames={DURATION} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Folder name="EconCity-Scenes">
      <Composition id="Scene01-Hook" component={HookScene} durationInFrames={150} {...sceneProps} />
      <Composition id="Scene02-Reveal" component={RevealScene} durationInFrames={210} {...sceneProps} />
      <Composition id="Scene03-Explore" component={ExploreScene} durationInFrames={300} {...sceneProps} />
      <Composition id="Scene04-Learn" component={LearnScene} durationInFrames={270} {...sceneProps} />
      <Composition id="Scene05-Tutorial" component={TutorialScene} durationInFrames={210} {...sceneProps} />
      <Composition id="Scene06-Advanced" component={AdvancedScene} durationInFrames={240} {...sceneProps} />
      <Composition id="Scene07-Decision" component={DecisionScene} durationInFrames={450} {...sceneProps} />
      <Composition id="Scene08-Council" component={CouncilScene} durationInFrames={240} {...sceneProps} />
      <Composition id="Scene09-Consequence" component={ConsequenceScene} durationInFrames={420} {...sceneProps} />
      <Composition id="Scene10-Helper" component={HelperScene} durationInFrames={330} {...sceneProps} />
      <Composition id="Scene11-Technology" component={TechnologyScene} durationInFrames={300} {...sceneProps} />
      <Composition id="Scene12-Impact" component={ImpactScene} durationInFrames={300} {...sceneProps} />
      <Composition id="Scene13-Finale" component={FinaleScene} durationInFrames={276} {...sceneProps} />
    </Folder>
  </>
);
