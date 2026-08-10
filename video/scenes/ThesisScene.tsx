import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FilmFrame, Grain, Kicker, Reveal} from '../components';
import {appear, colors, fonts} from '../theme';

const ideas = [
  {label: 'Scarcity', start: 30, color: colors.gold},
  {label: 'Tradeoffs', start: 64, color: colors.coral},
  {label: 'Consequences', start: 98, color: colors.mint},
];

export const ThesisScene = () => {
  const frame = useCurrentFrame();
  return (
    <FilmFrame>
      <div style={{position: 'absolute', left: 94, top: 82}}>
        <Kicker>Economics is already happening</Kicker>
      </div>
      <div style={{position: 'absolute', left: 94, top: 190, width: 980}}>
        {ideas.map((idea) => {
          const p = appear(frame, idea.start, 25);
          return (
            <div
              key={idea.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                marginBottom: 12,
                opacity: p,
                transform: `translateX(${(1 - p) * -72}px)`,
              }}
            >
              <span style={{width: 26, height: 92, background: idea.color}} />
              <span style={{fontSize: 108, fontWeight: 700, lineHeight: 1}}>{idea.label}</span>
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: 'absolute',
          right: 94,
          top: 185,
          width: 600,
          padding: '48px 50px',
          border: `2px solid ${colors.line}`,
          background: 'rgba(11,49,66,0.72)',
          opacity: appear(frame, 145, 25),
          transform: `translateY(${(1 - appear(frame, 145, 25)) * 52}px)`,
        }}
      >
        <div style={{fontSize: 31, lineHeight: 1.35, color: 'rgba(255,254,250,0.72)'}}>
          Most people meet economics as a worksheet.
        </div>
        <div style={{height: 2, background: colors.line, margin: '34px 0'}} />
        <div style={{fontSize: 56, lineHeight: 1.05, fontWeight: 700}}>
          EconCity turns it into a world.
        </div>
      </div>
      <Reveal start={225} style={{position: 'absolute', left: 98, bottom: 76}}>
        <div style={{fontFamily: fonts.pixel, fontSize: 16, color: colors.gold}}>
          LEARN BY DECIDING
        </div>
      </Reveal>
      <Grain />
    </FilmFrame>
  );
};
