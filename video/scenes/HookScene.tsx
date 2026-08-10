import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Brand, Grain, PixelSkyline, Reveal} from '../components';
import {appear, colors, fonts} from '../theme';

export const HookScene = () => {
  const frame = useCurrentFrame();
  const push = interpolate(frame, [0, 150], [1.06, 1.16], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{background: colors.ink, color: colors.white, fontFamily: fonts.ui}}>
      <AbsoluteFill style={{transform: `scale(${push})`}}>
        <PixelSkyline />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(6,29,42,.92), rgba(6,29,42,.58) 62%, rgba(6,29,42,.18))'}} />
      <div style={{position: 'absolute', left: 84, top: 70, opacity: appear(frame, 2, 10)}}>
        <Brand />
      </div>
      <div style={{position: 'absolute', left: 84, top: 244, width: 1370}}>
        <Reveal start={8} distance={36}>
          <h1 style={{fontSize: 96, lineHeight: .98, letterSpacing: -4, margin: 0}}>
            City budgets shape daily life.
          </h1>
        </Reveal>
        <Reveal start={28} distance={30}>
          <div style={{fontSize: 47, lineHeight: 1.18, marginTop: 34, color: 'rgba(255,254,250,.86)'}}>
            EconCity lets students make the decisions themselves.
          </div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', left: 84, bottom: 64, fontFamily: fonts.pixel, fontSize: 16, color: colors.gold, opacity: appear(frame, 54, 10)}}>
        A COMMUNITY BUDGET SIMULATOR
      </div>
      <Grain />
    </AbsoluteFill>
  );
};
