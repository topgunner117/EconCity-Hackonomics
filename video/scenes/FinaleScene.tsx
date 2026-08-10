import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Brand, Grain, PixelSkyline} from '../components';
import {appear, colors, disappear, fonts} from '../theme';

const topics = [
  {label: 'Scarcity', x: 12, y: 18, size: 28, color: colors.gold, rotate: -4},
  {label: 'Opportunity cost', x: 34, y: 15, size: 25, color: colors.mint, rotate: 3},
  {label: 'Public debt', x: 57, y: 19, size: 31, color: colors.coral, rotate: -2},
  {label: 'Tax incidence', x: 82, y: 16, size: 23, color: colors.blue, rotate: 4},
  {label: 'Inflation', x: 22, y: 31, size: 35, color: colors.blue, rotate: 2},
  {label: 'Unemployment', x: 48, y: 31, size: 24, color: colors.gold, rotate: -3},
  {label: 'Externalities', x: 73, y: 30, size: 29, color: colors.mint, rotate: 3},
  {label: 'Public goods', x: 91, y: 33, size: 22, color: colors.coral, rotate: -5},
  {label: 'Budget constraints', x: 11, y: 45, size: 24, color: colors.coral, rotate: 3},
  {label: 'Resilience', x: 35, y: 44, size: 34, color: colors.gold, rotate: -2},
  {label: 'Cost avoidance', x: 61, y: 45, size: 26, color: colors.blue, rotate: 4},
  {label: 'Fiscal capacity', x: 84, y: 46, size: 28, color: colors.mint, rotate: -3},
  {label: 'Tradeoffs', x: 17, y: 59, size: 31, color: colors.mint, rotate: -4},
  {label: 'Equity', x: 39, y: 58, size: 24, color: colors.coral, rotate: 5},
  {label: 'Efficiency', x: 56, y: 60, size: 34, color: colors.gold, rotate: -2},
  {label: 'Economic shocks', x: 78, y: 59, size: 26, color: colors.blue, rotate: 4},
  {label: 'Emergency reserves', x: 92, y: 64, size: 21, color: colors.coral, rotate: -5},
  {label: 'Civic trust', x: 9, y: 74, size: 25, color: colors.gold, rotate: 3},
  {label: 'Rent pressure', x: 28, y: 72, size: 29, color: colors.blue, rotate: -4},
  {label: 'Emissions', x: 47, y: 74, size: 23, color: colors.mint, rotate: 2},
  {label: 'Risk management', x: 67, y: 73, size: 30, color: colors.coral, rotate: -3},
  {label: 'Public choice', x: 87, y: 77, size: 26, color: colors.gold, rotate: 4},
  {label: 'Intergenerational equity', x: 18, y: 87, size: 22, color: colors.blue, rotate: -2},
  {label: 'Infrastructure', x: 43, y: 86, size: 29, color: colors.gold, rotate: 3},
  {label: 'Sustainability', x: 65, y: 87, size: 25, color: colors.mint, rotate: -4},
  {label: 'Community impact', x: 86, y: 89, size: 28, color: colors.coral, rotate: 2},
];

export const FinaleScene = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: colors.ink, color: colors.white, fontFamily: fonts.ui}}>
      <AbsoluteFill style={{scale: interpolate(frame, [0, 450], [1.02, 1.13], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}><PixelSkyline /></AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(6,29,42,.82)'}} />
      <div style={{position: 'absolute', left: 84, top: 66, opacity: appear(frame, 2, 8) * disappear(frame, 168, 10)}}><Brand /></div>
      {topics.map((topic, index) => {
        const reveal = appear(frame, 8 + index * 5, 7);
        const clear = disappear(frame, 168, 10);
        return (
          <div
            key={topic.label}
            style={{
              position: 'absolute',
              left: `${topic.x}%`,
              top: `${topic.y}%`,
              translate: '-50% -50%',
              rotate: `${topic.rotate}deg`,
              scale: .45 + reveal * .55,
              padding: '12px 18px',
              border: `3px solid ${topic.color}`,
              borderRadius: index % 3 === 0 ? 7 : 999,
              background: index % 4 === 0 ? topic.color : 'rgba(6,29,42,.94)',
              color: index % 4 === 0 ? colors.ink : colors.white,
              boxShadow: `7px 7px 0 rgba(6,29,42,.52)`,
              fontSize: topic.size,
              fontWeight: 700,
              whiteSpace: 'nowrap',
              opacity: reveal * clear,
            }}
          >
            {topic.label}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 86, right: 86, top: 245, textAlign: 'center', opacity: appear(frame, 190, 10) * disappear(frame, 302, 10)}}>
        <h1 style={{fontSize: 88, lineHeight: 1, letterSpacing: -4, margin: 0}}>
          Students do not just study a city budget. They run one.
        </h1>
        <div style={{fontSize: 38, color: 'rgba(255,254,250,.84)', marginTop: 34, opacity: appear(frame, 215, 9) * disappear(frame, 302, 10)}}>
          Explore the city, make the tradeoff, and discover what the choice changes.
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '47%',
          width: 1280,
          translate: '-50% -50%',
          textAlign: 'center',
          opacity: appear(frame, 320, 12),
        }}
      >
        <div style={{fontFamily: fonts.pixel, fontSize: 18, color: colors.gold}}>PLAY THE CITY</div>
        <div style={{fontSize: 50, fontWeight: 700, marginTop: 30}}>Continue the story at</div>
        <div style={{display: 'inline-block', marginTop: 28, padding: '25px 36px', background: colors.gold, color: colors.ink, fontFamily: fonts.pixel, fontSize: 21, boxShadow: `11px 11px 0 ${colors.ocean}`}}>
          ECON-CITY-HACKONOMICS.VERCEL.APP
        </div>
      </div>
      <Grain />
    </AbsoluteFill>
  );
};
