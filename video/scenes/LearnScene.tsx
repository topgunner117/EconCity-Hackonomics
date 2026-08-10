import {CornerLabel, Cursor, GameplayStage, ProductCaption} from '../components';

export const LearnScene = () => {
  return (
    <GameplayStage src="video/showcase-glossary.png">
      <CornerLabel>LEARN IN CONTEXT</CornerLabel>
      <ProductCaption start={2} width={720} placement="top">
        Economic terms explain themselves when students hover, so the decision never has to stop.
      </ProductCaption>
      <Cursor
        start={20}
        points={[
          {frame: 0, x: 1020, y: 720},
          {frame: 14, x: 1392, y: 806},
          {frame: 112, x: 1392, y: 806},
          {frame: 128, x: 1564, y: 806},
        ]}
      />
    </GameplayStage>
  );
};
