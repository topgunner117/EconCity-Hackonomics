import {useCurrentFrame} from 'remotion';
import {FilmFrame, Grain, Kicker, Reveal} from '../components';
import {appear, colors, fonts} from '../theme';

const places = [
  {title: 'Classrooms', detail: 'A playable public-budget lab', color: colors.gold},
  {title: 'Libraries', detail: 'Community learning nights', color: colors.blue},
  {title: 'Workshops', detail: 'Shared civic decisions', color: colors.mint},
  {title: 'Homes', detail: 'Financial literacy without a textbook', color: colors.coral},
];

export const ImpactScene = () => {
  const frame = useCurrentFrame();
  return (
    <FilmFrame tone="light">
      <div style={{position: 'absolute', left: 84, top: 62}}><Kicker dark>BUILT FOR COMMUNITY LEARNING</Kicker></div>
      <Reveal start={4} style={{position: 'absolute', left: 84, top: 116, width: 1600}}>
        <h1 style={{fontSize: 77, lineHeight: 1.02, letterSpacing: -3, margin: 0}}>
          One browser tab can turn a room into a public-budget workshop.
        </h1>
      </Reveal>
      <div style={{position: 'absolute', left: 84, right: 84, top: 360, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22}}>
        {places.map((place, index) => {
          const p = appear(frame, 20 + index * 9, 9);
          return (
            <div key={place.title} style={{minHeight: 360, padding: '36px 34px', background: colors.ink, color: colors.white, borderTop: `9px solid ${place.color}`, opacity: p, transform: `translateY(${(1 - p) * 38}px)`}}>
              <div style={{fontFamily: fonts.pixel, fontSize: 15, color: place.color}}>0{index + 1}</div>
              <strong style={{display: 'block', fontSize: 45, marginTop: 46}}>{place.title}</strong>
              <span style={{display: 'block', fontSize: 28, lineHeight: 1.3, color: 'rgba(255,254,250,.72)', marginTop: 18}}>{place.detail}</span>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 84, bottom: 74, fontSize: 31, fontWeight: 700, color: colors.ocean, opacity: appear(frame, 80, 9)}}>
        Players leave with a practical model of scarcity, tradeoffs, debt, resilience, and public choice.
      </div>
      <Grain />
    </FilmFrame>
  );
};
