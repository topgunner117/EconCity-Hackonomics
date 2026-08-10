import {useCurrentFrame} from 'remotion';
import {CornerLabel, Cursor, GameplayStage, ProductCaption} from '../components';

export const DecisionScene = () => {
  const frame = useCurrentFrame();
  const phase = frame < 150 ? 'budget' : frame < 300 ? 'policy' : 'committed';
  const src =
    phase === 'budget'
      ? 'video/showcase-budget.png'
      : phase === 'policy'
        ? 'video/showcase-policy.png'
        : 'video/showcase-committed.png';
  return (
    <GameplayStage src={src}>
      <CornerLabel>{phase === 'budget' ? 'BALANCE' : phase === 'policy' ? 'CHOOSE' : 'COMMIT'}</CornerLabel>
      <ProductCaption start={2} width={1540}>
        {phase === 'budget'
          ? 'Students balance the budget of a real city while scarcity forces visible tradeoffs.'
          : phase === 'policy'
            ? 'They compare policy evidence without seeing a forecast of the result.'
            : 'The city records the choice, reveals immediate effects, and carries it into future years.'}
      </ProductCaption>
      {phase === 'budget' ? (
        <Cursor
          start={20}
          points={[
            {frame: 0, x: 476, y: 476},
            {frame: 11, x: 587, y: 476},
            {frame: 18, x: 587, y: 476},
            {frame: 31, x: 1250, y: 476},
            {frame: 42, x: 1362, y: 476},
            {frame: 49, x: 1362, y: 476},
            {frame: 67, x: 1556, y: 828},
          ]}
          clicks={[18, 49, 67]}
        />
      ) : phase === 'policy' ? (
        <Cursor
          start={166}
          points={[
            {frame: 0, x: 625, y: 573},
            {frame: 14, x: 1384, y: 573},
            {frame: 28, x: 1384, y: 795},
            {frame: 35, x: 1384, y: 795},
          ]}
          clicks={[35]}
        />
      ) : null}
    </GameplayStage>
  );
};
