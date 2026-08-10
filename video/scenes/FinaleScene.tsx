import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Brand, Grain, PixelSkyline, Reveal} from '../components';
import {appear, colors, fonts} from '../theme';

export const FinaleScene = () => {
  const frame = useCurrentFrame();
  const shade = interpolate(frame, [0, 90], [0.52, 0.76], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{background: colors.ink, color: colors.white, fontFamily: fonts.ui}}>
      <PixelSkyline />
      <AbsoluteFill style={{background: `rgba(6,29,42,${shade})`}} />
      <div style={{position: 'absolute', left: 94, top: 78, opacity: appear(frame, 8, 22)}}>
        <Brand />
      </div>
      <div style={{position: 'absolute', left: 94, right: 94, top: 272, textAlign: 'center'}}>
        <Reveal start={24} distance={60}>
          <h1 style={{fontSize: 104, lineHeight: 0.98, letterSpacing: -4, margin: 0}}>
            Every budget teaches.
            <br />
            Every city remembers.
          </h1>
        </Reveal>
        <Reveal start={98}>
          <div style={{fontSize: 39, color: 'rgba(255,254,250,0.78)', marginTop: 34}}>
            Play the city. Learn the system.
          </div>
        </Reveal>
        <Reveal start={162}>
          <div
            style={{
              display: 'inline-block',
              marginTop: 54,
              padding: '23px 34px',
              background: colors.gold,
              color: colors.ink,
              fontFamily: fonts.pixel,
              fontSize: 19,
              boxShadow: `10px 10px 0 ${colors.ocean}`,
            }}
          >
            ECON-CITY-HACKONOMICS.VERCEL.APP
          </div>
        </Reveal>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 94,
          right: 94,
          bottom: 70,
          height: 5,
          background: `linear-gradient(90deg, ${colors.gold}, ${colors.mint}, ${colors.blue})`,
          opacity: appear(frame, 215, 22),
        }}
      />
      <Grain />
    </AbsoluteFill>
  );
};
