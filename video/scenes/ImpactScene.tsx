import {useCurrentFrame} from 'remotion';
import {FilmFrame, Grain, Kicker, Reveal} from '../components';
import {appear, colors, fonts} from '../theme';

const places = [
  {title: 'Classrooms', detail: 'A playable policy lab', color: colors.gold},
  {title: 'Libraries', detail: 'Community learning nights', color: colors.blue},
  {title: 'Workshops', detail: 'A shared civic conversation', color: colors.mint},
  {title: 'Homes', detail: 'Curiosity without a textbook', color: colors.coral},
];

const stack = ['React 18', 'TypeScript', 'Canvas 2D', 'Vite', 'Vitest', 'Vercel Functions', 'DeepSeek V4 Flash'];

export const ImpactScene = () => {
  const frame = useCurrentFrame();
  return (
    <FilmFrame>
      <div style={{position: 'absolute', left: 94, top: 76}}>
        <Kicker>Built to travel</Kicker>
      </div>
      <Reveal start={18} style={{position: 'absolute', left: 94, top: 126, width: 1340}}>
        <h1 style={{fontSize: 86, lineHeight: 0.98, letterSpacing: -3, margin: 0}}>
          Financial literacy becomes something a community can explore together.
        </h1>
      </Reveal>
      <div
        style={{
          position: 'absolute',
          left: 94,
          right: 94,
          top: 390,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 22,
        }}
      >
        {places.map((place, index) => (
          <div
            key={place.title}
            style={{
              minHeight: 225,
              padding: '34px 34px 28px',
              background: colors.inkSoft,
              borderTop: `8px solid ${place.color}`,
              opacity: appear(frame, 80 + index * 18, 22),
              transform: `translateY(${(1 - appear(frame, 80 + index * 18, 22)) * 44}px)`,
            }}
          >
            <div style={{fontFamily: fonts.pixel, fontSize: 16, color: place.color}}>0{index + 1}</div>
            <strong style={{display: 'block', fontSize: 46, marginTop: 30}}>{place.title}</strong>
            <span style={{display: 'block', fontSize: 27, color: 'rgba(255,254,250,0.68)', marginTop: 10}}>
              {place.detail}
            </span>
          </div>
        ))}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 94,
          right: 94,
          bottom: 76,
          borderTop: `2px solid ${colors.line}`,
          paddingTop: 30,
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          opacity: appear(frame, 180, 25),
        }}
      >
        <strong style={{fontSize: 27, color: colors.gold}}>Built with</strong>
        {stack.map((item) => (
          <span key={item} style={{fontSize: 25, color: 'rgba(255,254,250,0.78)'}}>
            {item}
          </span>
        ))}
      </div>
      <Grain />
    </FilmFrame>
  );
};
