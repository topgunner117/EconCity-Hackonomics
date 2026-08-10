import {useCurrentFrame} from 'remotion';
import {BrowserFrame, Cursor, FilmFrame, Grain, Kicker, Pill, Reveal} from '../components';
import {appear, colors} from '../theme';

export const ExploreScene = () => {
  const frame = useCurrentFrame();
  const changed = frame >= 190;
  return (
    <FilmFrame>
      <div style={{position: 'absolute', left: 94, top: 82, width: 510}}>
        <Kicker>The city is the feedback</Kicker>
        <Reveal start={22}>
          <h1 style={{fontSize: 78, lineHeight: 0.98, letterSpacing: -2, margin: '34px 0 26px'}}>
            Go where the policy lands.
          </h1>
        </Reveal>
        <Reveal start={58}>
          <p style={{fontSize: 34, lineHeight: 1.38, color: 'rgba(255,254,250,0.76)', margin: 0}}>
            Explore neighborhoods, meet residents, and compare local evidence before making a citywide choice.
          </p>
        </Reveal>
        <div style={{display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 42, opacity: appear(frame, 105, 24)}}>
          <Pill>People</Pill>
          <Pill tone="mint">Evidence</Pill>
          <Pill tone="blue">Place</Pill>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 650,
          right: 80,
          top: 130,
          bottom: 102,
          opacity: appear(frame, 24, 30),
          transform: `translateX(${(1 - appear(frame, 24, 30)) * 70}px)`,
        }}
      >
        <BrowserFrame src={changed ? 'video/showcase-explore-midtown.png' : 'video/showcase-explore.png'} />
      </div>
      <Cursor
        start={90}
        points={[
          {frame: 0, x: 1520, y: 210},
          {frame: 70, x: 1600, y: 232},
          {frame: 100, x: 1600, y: 232},
          {frame: 170, x: 1120, y: 530},
        ]}
        clicks={[92]}
      />
      {changed ? (
        <div
          style={{
            position: 'absolute',
            right: 112,
            bottom: 128,
            padding: '18px 26px',
            background: colors.mint,
            color: colors.ink,
            fontSize: 28,
            fontWeight: 700,
            opacity: appear(frame, 192, 18),
          }}
        >
          Viewpoint changed. New evidence unlocked.
        </div>
      ) : null}
      <Grain />
    </FilmFrame>
  );
};
