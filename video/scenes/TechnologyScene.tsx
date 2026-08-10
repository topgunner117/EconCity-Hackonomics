import {useCurrentFrame} from 'remotion';
import {FilmFrame, Grain, Kicker, Reveal} from '../components';
import {appear, colors, fonts} from '../theme';

const nodes = [
  {title: 'Budget engine', detail: 'Scarcity and allocations', color: colors.gold},
  {title: 'District model', detail: 'Residents and local data', color: colors.blue},
  {title: 'Decision memory', detail: 'Delayed policy effects', color: colors.coral},
  {title: 'Event system', detail: 'Conditions and shocks', color: colors.mint},
  {title: 'Secure AI helper', detail: 'State-aware explanations', color: colors.gold},
];

export const TechnologyScene = () => {
  const frame = useCurrentFrame();
  return (
    <FilmFrame>
      <div style={{position: 'absolute', left: 76, top: 58}}><Kicker>ONE CONNECTED SIMULATION</Kicker></div>
      <Reveal start={4} style={{position: 'absolute', left: 76, top: 105, width: 1670}}>
        <h1 style={{fontSize: 68, lineHeight: 1.04, letterSpacing: -2, margin: 0}}>
          The system remembers what students fund, who benefits, and what happens later.
        </h1>
      </Reveal>
      <div style={{position: 'absolute', left: 80, right: 80, top: 310, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 18}}>
        {nodes.map((node, index) => {
          const p = appear(frame, 22 + index * 10, 9);
          return (
            <div key={node.title} style={{position: 'relative', minHeight: 300, padding: '32px 28px', background: colors.inkSoft, borderTop: `8px solid ${node.color}`, opacity: p, transform: `translateY(${(1 - p) * 38}px)`}}>
              <div style={{fontFamily: fonts.pixel, color: node.color, fontSize: 15}}>0{index + 1}</div>
              <strong style={{display: 'block', fontSize: 37, lineHeight: 1.05, marginTop: 42}}>{node.title}</strong>
              <span style={{display: 'block', fontSize: 25, lineHeight: 1.28, marginTop: 18, color: 'rgba(255,254,250,.7)'}}>{node.detail}</span>
              {index < nodes.length - 1 ? <span style={{position: 'absolute', right: -27, top: 142, zIndex: 3, color: colors.white, fontSize: 44}}>→</span> : null}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 80, right: 80, bottom: 74, display: 'flex', justifyContent: 'space-between', borderTop: `2px solid ${colors.line}`, paddingTop: 30, opacity: appear(frame, 92, 9), fontSize: 25, color: 'rgba(255,254,250,.78)'}}>
        {['React 18', 'TypeScript', 'Canvas 2D', 'Vite', 'Vitest', 'Vercel Functions', 'DeepSeek V4 Flash'].map((item) => <span key={item}>{item}</span>)}
      </div>
      <Grain />
    </FilmFrame>
  );
};
