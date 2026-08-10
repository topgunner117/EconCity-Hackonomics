import {useCurrentFrame} from 'remotion';
import {BrowserFrame, Cursor, FilmFrame, Grain, Kicker, Reveal} from '../components';
import {appear, colors} from '../theme';

export const HelperScene = () => {
  const frame = useCurrentFrame();
  const answered = frame >= 145;
  return (
    <FilmFrame>
      <div style={{position: 'absolute', left: 94, top: 76, width: 660}}>
        <Kicker>EconEducation Helper</Kicker>
        <Reveal start={18}>
          <h1 style={{fontSize: 76, lineHeight: 1, letterSpacing: -2, margin: '30px 0 26px'}}>
            Coaching that knows the game state.
          </h1>
        </Reveal>
        <Reveal start={58}>
          <p style={{fontSize: 33, lineHeight: 1.4, color: 'rgba(255,254,250,0.74)', margin: 0}}>
            Ask why an outcome happened. The helper explains the mechanics and the economics without revealing future results.
          </p>
        </Reveal>
        <div
          style={{
            marginTop: 42,
            padding: '28px 30px',
            background: colors.inkSoft,
            borderLeft: `8px solid ${colors.gold}`,
            fontSize: 29,
            lineHeight: 1.35,
            opacity: appear(frame, 102, 22),
          }}
        >
          <strong style={{color: colors.gold}}>Question</strong>
          <div style={{marginTop: 8}}>Why did the storm outcome change?</div>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 820,
          right: 74,
          top: 108,
          bottom: 86,
          opacity: appear(frame, 28, 26),
        }}
      >
        <BrowserFrame src={answered ? 'video/showcase-helper-answer.png' : 'video/showcase-helper.png'} />
      </div>
      {!answered ? (
        <Cursor
          start={66}
          points={[
            {frame: 0, x: 1510, y: 500},
            {frame: 48, x: 1500, y: 590},
            {frame: 78, x: 1500, y: 590},
          ]}
          clicks={[76]}
        />
      ) : null}
      {answered ? (
        <div
          style={{
            position: 'absolute',
            right: 102,
            bottom: 104,
            padding: '18px 24px',
            background: colors.mint,
            color: colors.ink,
            fontSize: 27,
            fontWeight: 700,
            opacity: appear(frame, 150, 22),
          }}
        >
          Earlier decision → resilience → avoided loss
        </div>
      ) : null}
      <Grain />
    </FilmFrame>
  );
};
