import {useCurrentFrame} from 'remotion';
import {CornerLabel, Cursor, GameplayStage, ProductCaption} from '../components';

export const LearnScene = () => {
  const frame = useCurrentFrame();
  const src =
    frame < 34
      ? 'video/glossary-neutral.png'
      : frame < 106
        ? 'video/glossary-opportunity-cost.png'
        : frame < 176
          ? 'video/glossary-tax-incidence.png'
          : 'video/glossary-externalities.png';
  return (
    <GameplayStage src={src}>
      <CornerLabel>LEARN IN CONTEXT</CornerLabel>
      <ProductCaption start={2} width={650} placement="top">
        Hover each economic term to reveal its meaning without leaving the decision.
      </ProductCaption>
      <Cursor
        start={14}
        points={[
          {frame: 0, x: 1100, y: 800},
          {frame: 18, x: 1494, y: 857},
          {frame: 78, x: 1494, y: 857},
          {frame: 92, x: 1693, y: 857},
          {frame: 148, x: 1693, y: 857},
          {frame: 162, x: 1186, y: 905},
          {frame: 230, x: 1186, y: 905},
        ]}
      />
    </GameplayStage>
  );
};
