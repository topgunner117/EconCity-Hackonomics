import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {CornerLabel, Cursor, ProductCaption} from '../components';
import {appear, colors, fonts} from '../theme';

const question = 'Why did rebuilding for future floods protect Riverside during the storm?';

export const HelperScene = () => {
  const frame = useCurrentFrame();
  const answered = frame >= 168;
  const typedCharacters = Math.min(question.length, Math.max(0, Math.floor((frame - 58) * 1.15)));
  const typedQuestion = question.slice(0, typedCharacters);
  return (
    <AbsoluteFill style={{background: colors.ink, color: colors.white, fontFamily: fonts.ui, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(43,169,210,.32), transparent 56%)'}} />
      <Img
        src={staticFile(answered ? 'video/helper-panel-answer.png' : 'video/helper-panel-question.png')}
        style={{
          position: 'absolute',
          left: 510,
          top: 0,
          width: 900,
          height: 1080,
          objectFit: 'cover',
          boxShadow: '0 0 100px rgba(0,0,0,.6)',
          opacity: answered ? appear(frame, 168, 8) : 1,
          scale: answered ? interpolate(frame, [168, 178], [.985, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1,
        }}
      />
      <CornerLabel>ECONEDUCATION HELPER</CornerLabel>
      <ProductCaption start={2} width={1600}>
        {answered
          ? 'The answer connects resilience, cost avoidance, and opportunity cost to the student’s real game state.'
          : 'A revealed-outcome prompt becomes a specific question about the city’s latest result.'}
      </ProductCaption>
      {!answered ? (
        <>
          {frame >= 52 ? (
            <div
              style={{
                position: 'absolute',
                left: 615,
                top: 750,
                width: 650,
                height: 72,
                display: 'flex',
                alignItems: 'center',
                padding: '0 20px',
                border: '2px solid #abc3cc',
                borderRadius: 12,
                background: '#f1f6f8',
                color: colors.ink,
                fontSize: 25,
                lineHeight: 1.1,
                zIndex: 8,
              }}
            >
              {typedQuestion}
              <span style={{width: 2, height: 29, marginLeft: 3, background: colors.ocean, opacity: frame % 16 < 9 ? 1 : 0}} />
            </div>
          ) : null}
          {frame >= 140 ? (
            <div
              style={{
                position: 'absolute',
                left: 790,
                top: 528,
                padding: '12px 18px',
                background: colors.ink,
                color: colors.white,
                borderLeft: `6px solid ${colors.gold}`,
                fontSize: 22,
                fontWeight: 700,
                opacity: appear(frame, 140, 7),
                zIndex: 10,
              }}
            >
              Reading Year 6 city memory<span style={{color: colors.gold}}>•••</span>
            </div>
          ) : null}
          <Cursor
            start={18}
            points={[
              {frame: 0, x: 1080, y: 560},
              {frame: 13, x: 795, y: 640},
              {frame: 24, x: 795, y: 640},
              {frame: 40, x: 940, y: 785},
              {frame: 112, x: 1314, y: 785},
              {frame: 120, x: 1314, y: 785},
            ]}
            clicks={[24, 120]}
          />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
