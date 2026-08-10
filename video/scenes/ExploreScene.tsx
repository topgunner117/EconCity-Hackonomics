import {useCurrentFrame} from 'remotion';
import {CornerLabel, Cursor, GameplayStage, ProductCaption} from '../components';

export const ExploreScene = () => {
  const frame = useCurrentFrame();
  const changed = frame >= 74;
  return (
    <GameplayStage src={changed ? 'video/showcase-explore-midtown.png' : 'video/showcase-explore.png'}>
      <CornerLabel>EXPLORE SIX DISTRICTS</CornerLabel>
      <ProductCaption start={3}>
        {changed
          ? 'A new neighborhood reveals different residents, local evidence, and policy priorities.'
          : 'Students compare neighborhood evidence before making citywide policy.'}
      </ProductCaption>
      <Cursor
        start={18}
        points={[
          {frame: 0, x: 1460, y: 180},
          {frame: 14, x: 1568, y: 255},
          {frame: 24, x: 1568, y: 255},
          {frame: 180, x: 1568, y: 255},
        ]}
        clicks={[24]}
      />
    </GameplayStage>
  );
};
