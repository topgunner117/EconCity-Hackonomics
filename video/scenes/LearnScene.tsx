import {useCurrentFrame} from 'remotion';
import {BrowserFrame, FilmFrame, Grain, Kicker, Pill, Reveal} from '../components';
import {appear, colors} from '../theme';

export const LearnScene = () => {
  const frame = useCurrentFrame();
  return (
    <FilmFrame tone="light">
      <div style={{position: 'absolute', left: 94, top: 74}}>
        <Kicker dark>Understanding adapts</Kicker>
      </div>
      <div style={{position: 'absolute', left: 94, top: 152, width: 670}}>
        <Reveal start={18}>
          <h1 style={{fontSize: 78, lineHeight: 0.98, letterSpacing: -2, margin: 0}}>
            Support appears exactly where confusion does.
          </h1>
        </Reveal>
        <Reveal start={62}>
          <p style={{fontSize: 32, lineHeight: 1.4, color: colors.ocean, margin: '30px 0 0'}}>
            Change the teaching lens. Hover a complex term. Keep the decision moving.
          </p>
        </Reveal>
        <div style={{display: 'flex', gap: 12, marginTop: 40, opacity: appear(frame, 110, 22)}}>
          <Pill>Guided</Pill>
          <Pill tone="blue">Civic</Pill>
          <Pill tone="mint">Systems</Pill>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 820,
          right: 78,
          top: 130,
          bottom: 90,
          opacity: appear(frame, 32, 28),
        }}
      >
        <BrowserFrame src="video/showcase-glossary.png" scale={1.08} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 960,
          bottom: 98,
          width: 620,
          padding: '30px 34px',
          background: colors.ink,
          color: colors.white,
          borderLeft: `10px solid ${colors.gold}`,
          boxShadow: '0 24px 70px rgba(6,29,42,0.28)',
          opacity: appear(frame, 168, 22),
          transform: `translateY(${(1 - appear(frame, 168, 22)) * 36}px)`,
        }}
      >
        <strong style={{fontSize: 31, color: colors.gold}}>Opportunity cost</strong>
        <div style={{fontSize: 25, lineHeight: 1.35, marginTop: 8}}>
          The value of the best alternative sacrificed by a decision.
        </div>
      </div>
      <Grain />
    </FilmFrame>
  );
};
