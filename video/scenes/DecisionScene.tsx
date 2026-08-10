import {useCurrentFrame} from 'remotion';
import {BrowserFrame, Cursor, FilmFrame, Grain, Kicker, Pill, Reveal} from '../components';
import {appear, colors} from '../theme';

export const DecisionScene = () => {
  const frame = useCurrentFrame();
  const src =
    frame < 220
      ? 'video/showcase-budget.png'
      : frame < 410
        ? 'video/showcase-policy.png'
        : 'video/showcase-committed.png';
  return (
    <FilmFrame tone="light">
      <div style={{position: 'absolute', left: 94, top: 70}}>
        <Kicker dark>Real gameplay</Kicker>
      </div>
      <Reveal start={12} style={{position: 'absolute', left: 94, top: 112}}>
        <h1 style={{fontSize: 72, lineHeight: 1, letterSpacing: -2, margin: 0}}>
          Balance the budget. Then choose.
        </h1>
      </Reveal>
      <div style={{position: 'absolute', right: 94, top: 88, display: 'flex', gap: 12, opacity: appear(frame, 35, 20)}}>
        <Pill>Budget first</Pill>
        <Pill tone="blue">No forecast spoilers</Pill>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 76,
          right: 76,
          top: 210,
          bottom: 70,
          opacity: appear(frame, 30, 24),
        }}
      >
        <BrowserFrame src={src} />
      </div>
      {frame < 410 ? (
        <Cursor
          start={70}
          points={[
            {frame: 0, x: 435, y: 506},
            {frame: 66, x: 540, y: 506},
            {frame: 130, x: 1245, y: 500},
            {frame: 205, x: 1545, y: 820},
            {frame: 315, x: 1545, y: 820},
          ]}
          clicks={[66, 205, 315]}
        />
      ) : null}
      {frame >= 410 ? (
        <div
          style={{
            position: 'absolute',
            left: 118,
            bottom: 94,
            padding: '20px 30px',
            background: colors.mint,
            color: colors.ink,
            fontSize: 30,
            fontWeight: 700,
            opacity: appear(frame, 414, 20),
          }}
        >
          Decision recorded. Immediate effects revealed.
        </div>
      ) : null}
      <Grain />
    </FilmFrame>
  );
};
