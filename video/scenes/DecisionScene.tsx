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
            {frame: 0, x: 520, y: 278},
            {frame: 12, x: 468, y: 278},
            {frame: 20, x: 468, y: 278},
            {frame: 36, x: 520, y: 416},
            {frame: 48, x: 486, y: 416},
            {frame: 56, x: 486, y: 416},
          ]}
          clicks={[20, 56]}
        />
      ) : phase === 'policy' ? (
        <Cursor
          start={166}
          points={[
            {frame: 0, x: 1240, y: 340},
            {frame: 14, x: 1570, y: 340},
            {frame: 20, x: 1570, y: 340},
            {frame: 39, x: 1730, y: 936},
            {frame: 48, x: 1730, y: 936},
          ]}
          clicks={[20, 48]}
        />
      ) : null}
    </GameplayStage>
  );
};
