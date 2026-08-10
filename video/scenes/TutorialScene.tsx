import {useCurrentFrame} from 'remotion';
import {CornerLabel, GameplayStage, ProductCaption} from '../components';

export const TutorialScene = () => {
  const frame = useCurrentFrame();
  const districts = frame >= 98;
  return (
    <GameplayStage src={districts ? 'video/gameplay-tutorial-districts.png' : 'video/gameplay-tutorial-indicators.png'}>
      <CornerLabel>ANIMATED ONBOARDING</CornerLabel>
      <ProductCaption start={2} width={1320}>
        {districts
          ? 'Arrows and live highlights show how to investigate districts before deciding.'
          : 'The tutorial teaches city indicators directly on top of the working simulation.'}
      </ProductCaption>
    </GameplayStage>
  );
};
