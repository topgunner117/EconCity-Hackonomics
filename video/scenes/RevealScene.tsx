import {useCurrentFrame} from 'remotion';
import {Brand, BrowserFrame, FilmFrame, Grain, Metric, Reveal} from '../components';
import {appear, colors} from '../theme';

export const RevealScene = () => {
  const frame = useCurrentFrame();
  const p = appear(frame, 30, 32);
  return (
    <FilmFrame tone="light">
      <div style={{position: 'absolute', left: 94, top: 68}}>
        <Brand dark />
      </div>
      <Reveal start={16} style={{position: 'absolute', right: 94, top: 70}}>
        <div style={{fontSize: 30, fontWeight: 700, color: colors.ocean}}>
          A living community budget simulator
        </div>
      </Reveal>
      <div
        style={{
          position: 'absolute',
          left: 94,
          right: 94,
          top: 150,
          height: 720,
          opacity: p,
          transform: `translateY(${(1 - p) * 58}px) scale(${0.96 + p * 0.04})`,
        }}
      >
        <BrowserFrame src="video/showcase-hero.png" />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 94,
          right: 94,
          bottom: 60,
          display: 'flex',
          justifyContent: 'space-between',
          padding: '28px 42px',
          background: colors.ink,
          borderRadius: 12,
          opacity: appear(frame, 160, 24),
        }}
      >
        <Metric value="8" label="years of connected decisions" />
        <Metric value="6" label="living districts" />
        <Metric value="24" label="terms taught in context" />
      </div>
      <Grain />
    </FilmFrame>
  );
};
