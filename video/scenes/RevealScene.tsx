import {useCurrentFrame} from 'remotion';
import {CornerLabel, Cursor, GameplayStage, ProductCaption} from '../components';

export const RevealScene = () => {
  const frame = useCurrentFrame();
  return (
    <GameplayStage src="video/showcase-hero.png">
      <CornerLabel>RUN THE CITY</CornerLabel>
      <ProductCaption start={4}>
        Students run a changing city where every district, resident, and public dollar matters.
      </ProductCaption>
      {frame > 36 ? (
        <Cursor
          points={[
            {frame: 0, x: 108, y: 425},
            {frame: 12, x: 108, y: 526},
            {frame: 24, x: 108, y: 628},
            {frame: 36, x: 108, y: 727},
          ]}
          start={36}
        />
      ) : null}
    </GameplayStage>
  );
};
