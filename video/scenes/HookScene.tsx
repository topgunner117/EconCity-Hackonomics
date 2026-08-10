import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Brand, Grain, PixelSkyline, Reveal} from '../components';
import {appear, colors, fonts} from '../theme';

export const HookScene = () => {
  const frame = useCurrentFrame();
  const cityOpacity = interpolate(frame, [10, 90], [0.2, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const overlay = interpolate(frame, [50, 170], [0.82, 0.34], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{background: colors.ink, color: colors.white, fontFamily: fonts.ui}}>
      <AbsoluteFill style={{opacity: cityOpacity}}>
        <PixelSkyline />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `linear-gradient(90deg, rgba(6,29,42,${overlay}) 0%, rgba(6,29,42,0.62) 52%, rgba(6,29,42,0.18) 100%)`,
        }}
      />
      <div style={{position: 'absolute', left: 94, top: 82, opacity: appear(frame, 10, 26)}}>
        <Brand />
      </div>
      <div style={{position: 'absolute', left: 94, top: 270, width: 1280}}>
        <Reveal start={36}>
          <div style={{fontFamily: fonts.pixel, fontSize: 20, color: colors.gold, marginBottom: 28}}>
            EVERY CITY MAKES CHOICES
          </div>
        </Reveal>
        <Reveal start={62} distance={64}>
          <div style={{fontSize: 106, lineHeight: 0.94, letterSpacing: -4, fontWeight: 700}}>
            A city is a budget
            <br />
            made visible.
          </div>
        </Reveal>
        <Reveal start={145}>
          <div style={{fontSize: 42, marginTop: 38, color: 'rgba(255,254,250,0.82)'}}>
            Every choice leaves a mark.
          </div>
        </Reveal>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 94,
          right: 94,
          bottom: 72,
          height: 5,
          background: `linear-gradient(90deg, ${colors.gold} 0 36%, rgba(255,255,255,0.14) 36%)`,
          opacity: appear(frame, 205, 24),
        }}
      />
      <Grain />
    </AbsoluteFill>
  );
};
