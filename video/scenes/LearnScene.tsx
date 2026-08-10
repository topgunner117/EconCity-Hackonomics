import {useCurrentFrame} from 'remotion';
import {CornerLabel, Cursor, GameplayStage, ProductCaption} from '../components';
import {appear, colors} from '../theme';

export const LearnScene = () => {
  const frame = useCurrentFrame();
  return (
    <GameplayStage src="video/showcase-glossary.png">
      <CornerLabel>LEARN IN CONTEXT</CornerLabel>
      <ProductCaption start={2} width={1270}>
        Economic terms explain themselves when students hover, so the decision never has to stop.
      </ProductCaption>
      <Cursor
        start={24}
        points={[
          {frame: 0, x: 298, y: 778},
          {frame: 13, x: 830, y: 246},
          {frame: 78, x: 830, y: 246},
          {frame: 91, x: 1190, y: 246},
        ]}
      />
      <div
        style={{
          position: 'absolute',
          left: 760,
          top: 296,
          width: 590,
          padding: '24px 28px',
          background: colors.ink,
          color: colors.white,
          borderLeft: `8px solid ${colors.gold}`,
          boxShadow: '0 22px 70px rgba(6,29,42,.4)',
          opacity: appear(frame, 40, 8),
          fontSize: 29,
          lineHeight: 1.3,
        }}
      >
        <strong style={{display: 'block', color: colors.gold, fontSize: 34}}>Opportunity cost</strong>
        The value of the best alternative given up by a decision.
      </div>
    </GameplayStage>
  );
};
