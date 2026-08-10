import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {CornerLabel, Cursor, ProductCaption} from '../components';
import {colors, fonts} from '../theme';

export const HelperScene = () => {
  const frame = useCurrentFrame();
  const answered = frame >= 156;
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
        }}
      />
      <CornerLabel>ECONEDUCATION HELPER</CornerLabel>
      <ProductCaption start={2} width={1600}>
        {answered
          ? 'The response connects resilience, cost avoidance, and opportunity cost to the student’s real game state.'
          : 'Students can ask why an outcome happened without receiving spoilers about future decisions.'}
      </ProductCaption>
      {!answered ? (
        <Cursor
          start={34}
          points={[
            {frame: 0, x: 972, y: 562},
            {frame: 13, x: 972, y: 695},
            {frame: 20, x: 972, y: 695},
          ]}
          clicks={[20]}
        />
      ) : null}
    </AbsoluteFill>
  );
};
