import {useCurrentFrame} from 'remotion';
import {CornerLabel, Cursor, GameplayStage, ProductCaption} from '../components';

export const ExploreScene = () => {
  const frame = useCurrentFrame();
  const changed = frame >= 146;
  return (
    <GameplayStage src={changed ? 'video/showcase-explore-midtown.png' : 'video/showcase-explore.png'}>
      <CornerLabel>EXPLORE SIX DISTRICTS</CornerLabel>
      <ProductCaption start={3}>
        {changed
          ? 'A new neighborhood reveals different residents, local evidence, and policy priorities.'
          : 'Students compare neighborhood evidence before making citywide policy.'}
      </ProductCaption>
      <Cursor
        start={22}
        points={[
          {frame: 0, x: 1588, y: 141},
          {frame: 12, x: 1742, y: 141},
          {frame: 22, x: 1742, y: 141},
          {frame: 72, x: 1500, y: 560},
          {frame: 116, x: 404, y: 625},
          {frame: 124, x: 404, y: 625},
          {frame: 150, x: 604, y: 625},
        ]}
        clicks={[22, 124]}
      />
    </GameplayStage>
  );
};
