import {CornerLabel, Cursor, GameplayStage, ProductCaption} from '../components';

export const CouncilScene = () => (
  <GameplayStage src="video/gameplay-council.png">
    <CornerLabel>COUNCIL PRESSURE</CornerLabel>
    <ProductCaption start={2} width={1550}>
      Hard mode forces students to decide which coalition gets heard before the vote.
    </ProductCaption>
    <Cursor
      start={24}
      points={[
        {frame: 0, x: 523, y: 666},
        {frame: 13, x: 961, y: 666},
        {frame: 26, x: 1395, y: 666},
        {frame: 39, x: 961, y: 666},
        {frame: 46, x: 961, y: 666},
      ]}
      clicks={[46]}
    />
  </GameplayStage>
);
