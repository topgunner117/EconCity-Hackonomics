import {useCurrentFrame} from 'remotion';
import {BrowserFrame, FilmFrame, Grain, Kicker, Rain, Reveal} from '../components';
import {appear, colors} from '../theme';

const chain = [
  {label: 'Earlier policy', value: 'Rebuild stronger', color: colors.gold},
  {label: 'Unexpected event', value: 'Severe storm', color: colors.blue},
  {label: 'City outcome', value: 'Crossing holds', color: colors.mint},
];

export const ConsequenceScene = () => {
  const frame = useCurrentFrame();
  const storm = frame >= 185;
  return (
    <FilmFrame>
      <div style={{position: 'absolute', left: 94, top: 72, zIndex: 10}}>
        <Kicker>Choices do not disappear</Kicker>
      </div>
      <Reveal start={16} style={{position: 'absolute', left: 94, top: 118, zIndex: 10}}>
        <h1 style={{fontSize: 76, lineHeight: 1, letterSpacing: -2, margin: 0}}>
          They wait for the world to change.
        </h1>
      </Reveal>
      <div
        style={{
          position: 'absolute',
          left: 76,
          right: 76,
          top: 226,
          height: 610,
          opacity: appear(frame, 30, 24),
        }}
      >
        <BrowserFrame src={storm ? 'video/showcase-storm-result.png' : 'video/showcase-storm.png'} />
        {storm ? <Rain /> : null}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 112,
          right: 112,
          bottom: 54,
          display: 'grid',
          gridTemplateColumns: '1fr 90px 1fr 90px 1fr',
          alignItems: 'center',
          gap: 12,
        }}
      >
        {chain.map((item, index) => (
          <div key={item.label} style={{display: 'contents'}}>
            <div
              style={{
                minHeight: 132,
                padding: '24px 28px',
                background: colors.inkSoft,
                borderTop: `7px solid ${item.color}`,
                opacity: appear(frame, 76 + index * 54, 22),
              }}
            >
              <div style={{fontSize: 21, color: 'rgba(255,254,250,0.65)'}}>{item.label}</div>
              <strong style={{display: 'block', fontSize: 37, marginTop: 9}}>{item.value}</strong>
            </div>
            {index < chain.length - 1 ? (
              <div
                style={{
                  height: 6,
                  background: colors.gold,
                  position: 'relative',
                  opacity: appear(frame, 112 + index * 54, 20),
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    right: -1,
                    top: -11,
                    width: 0,
                    height: 0,
                    borderTop: '14px solid transparent',
                    borderBottom: '14px solid transparent',
                    borderLeft: `18px solid ${colors.gold}`,
                  }}
                />
              </div>
            ) : null}
          </div>
        ))}
      </div>
      {storm ? (
        <div
          style={{
            position: 'absolute',
            right: 112,
            top: 260,
            padding: '20px 28px',
            background: colors.gold,
            color: colors.ink,
            fontSize: 31,
            fontWeight: 700,
            opacity: appear(frame, 198, 24),
          }}
        >
          The reinforced crossing holds.
        </div>
      ) : null}
      <Grain />
    </FilmFrame>
  );
};
