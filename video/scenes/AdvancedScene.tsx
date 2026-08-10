import {Cursor, CornerLabel, GameplayStage, ProductCaption} from '../components';

export const AdvancedScene = () => (
  <GameplayStage src="video/gameplay-advanced.png">
    <CornerLabel>SYSTEMS MODE</CornerLabel>
    <ProductCaption start={2} width={1540}>
      Advanced mode adds unemployment, price pressure, debt, rent, emissions, and council pressure.
    </ProductCaption>
    <Cursor
      start={18}
      points={[
        {frame: 0, x: 460, y: 94},
        {frame: 12, x: 698, y: 94},
        {frame: 24, x: 932, y: 94},
        {frame: 36, x: 1156, y: 94},
        {frame: 48, x: 1394, y: 94},
      ]}
    />
  </GameplayStage>
);
