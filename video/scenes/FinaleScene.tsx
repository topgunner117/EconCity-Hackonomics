import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Brand, Grain, PixelSkyline, Reveal} from '../components';
import {appear, colors, fonts} from '../theme';

export const FinaleScene = () => {
  const frame = useCurrentFrame();
  const push = interpolate(frame, [0, 276], [1.02, 1.13], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: colors.ink, color: colors.white, fontFamily: fonts.ui}}>
      <AbsoluteFill style={{transform: `scale(${push})`}}><PixelSkyline /></AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(6,29,42,.72)'}} />
      <div style={{position: 'absolute', left: 84, top: 66, opacity: appear(frame, 2, 9)}}><Brand /></div>
      <div style={{position: 'absolute', left: 90, right: 90, top: 248, textAlign: 'center'}}>
        <Reveal start={5} distance={38}>
          <h1 style={{fontSize: 96, lineHeight: .98, letterSpacing: -4, margin: 0}}>
            Students do not just study a city budget. They run one.
          </h1>
        </Reveal>
        <Reveal start={34}>
          <div style={{fontSize: 39, color: 'rgba(255,254,250,.84)', marginTop: 34}}>
            Explore the city, make the tradeoff, and discover what the choice changes.
          </div>
        </Reveal>
        <Reveal start={66}>
          <div style={{display: 'inline-block', marginTop: 46, padding: '22px 31px', background: colors.gold, color: colors.ink, fontFamily: fonts.pixel, fontSize: 18, boxShadow: `9px 9px 0 ${colors.ocean}`}}>
            ECON-CITY-HACKONOMICS.VERCEL.APP
          </div>
        </Reveal>
      </div>
      <Grain />
    </AbsoluteFill>
  );
};
