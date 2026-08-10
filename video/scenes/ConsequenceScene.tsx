import {useCurrentFrame} from 'remotion';
import {CornerLabel, GameplayStage, ProductCaption} from '../components';
import {appear, colors} from '../theme';

export const ConsequenceScene = () => {
  const frame = useCurrentFrame();
  const result = frame >= 205;
  return (
    <GameplayStage src={result ? 'video/showcase-storm-result.png' : 'video/showcase-storm.png'}>
      <CornerLabel>CONNECTED CONSEQUENCES</CornerLabel>
      <ProductCaption start={2} width={1600}>
        {result
          ? 'Because the city invested earlier, the reinforced crossing holds and the avoided loss becomes visible.'
          : 'A severe storm tests the bridge years later, connecting an unexpected event to an earlier decision.'}
      </ProductCaption>
      <div
        style={{
          position: 'absolute',
          right: 48,
          top: 40,
          display: 'flex',
          alignItems: 'center',
          gap: 15,
          padding: '16px 20px',
          background: 'rgba(6,29,42,.94)',
          color: colors.white,
          fontSize: 25,
          fontWeight: 700,
          opacity: appear(frame, 24, 8),
        }}
      >
        <span style={{color: colors.gold}}>Earlier investment</span>
        <span>→</span>
        <span style={{color: colors.blue}}>Storm</span>
        <span>→</span>
        <span style={{color: colors.mint}}>{result ? 'Avoided loss' : 'Outcome pending'}</span>
      </div>
    </GameplayStage>
  );
};
