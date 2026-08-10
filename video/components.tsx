import type {CSSProperties, ReactNode} from 'react';
import {MousePointer2} from 'lucide-react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {appear, between, colors, fonts} from './theme';

export const FilmFrame = ({
  children,
  tone = 'dark',
}: {
  children: ReactNode;
  tone?: 'dark' | 'light' | 'sky';
}) => {
  const frame = useCurrentFrame();
  const background =
    tone === 'light' ? colors.paper : tone === 'sky' ? colors.sky : colors.ink;
  const gridColor =
    tone === 'dark' ? 'rgba(117,198,157,0.065)' : 'rgba(6,29,42,0.055)';
  return (
    <AbsoluteFill
      style={{
        background,
        color: tone === 'dark' ? colors.white : colors.ink,
        fontFamily: fonts.ui,
        overflow: 'hidden',
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${gridColor} 1px, transparent 1px), linear-gradient(90deg, ${gridColor} 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
          backgroundPosition: `${-frame * 0.12}px ${-frame * 0.06}px`,
          opacity: 0.65,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            tone === 'dark'
              ? 'radial-gradient(circle at 78% 18%, rgba(43,169,210,0.22), transparent 34%), radial-gradient(circle at 12% 88%, rgba(117,198,157,0.15), transparent 34%)'
              : 'radial-gradient(circle at 78% 10%, rgba(246,200,75,0.24), transparent 26%)',
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

export const Grain = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        opacity: 0.045,
        backgroundImage:
          'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 180 180\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.88\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'.7\'/%3E%3C/svg%3E")',
        transform: `translate(${frame % 9}px, ${frame % 7}px) scale(1.02)`,
        mixBlendMode: 'soft-light',
      }}
    />
  );
};

export const Brand = ({dark = false}: {dark?: boolean}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      color: dark ? colors.ink : colors.white,
    }}
  >
    <div
      style={{
        width: 42,
        height: 42,
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gridTemplateRows: 'repeat(3, 1fr)',
        gap: 3,
        padding: 5,
        background: colors.gold,
        boxShadow: `6px 6px 0 ${dark ? colors.ink : colors.ocean}`,
      }}
    >
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((cell) => (
        <span
          key={cell}
          style={{
            background: cell === 7 ? colors.coral : colors.ink,
            opacity: cell === 1 || cell === 3 || cell === 5 ? 0.45 : 1,
          }}
        />
      ))}
    </div>
    <span
      style={{
        fontFamily: fonts.pixel,
        fontSize: 20,
        letterSpacing: 1,
      }}
    >
      ECONCITY
    </span>
  </div>
);

export const Kicker = ({children, dark = false}: {children: ReactNode; dark?: boolean}) => (
  <div
    style={{
      fontFamily: fonts.pixel,
      fontSize: 18,
      lineHeight: 1.6,
      letterSpacing: 1,
      color: dark ? colors.ocean : colors.gold,
      textTransform: 'uppercase',
    }}
  >
    {children}
  </div>
);

export const Reveal = ({
  children,
  start = 0,
  distance = 42,
  style,
}: {
  children: ReactNode;
  start?: number;
  distance?: number;
  style?: CSSProperties;
}) => {
  const frame = useCurrentFrame();
  const p = appear(frame, start, 12);
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${(1 - p) * distance}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const GameplayStage = ({
  src,
  shade = 0,
  children,
}: {
  src: string;
  shade?: number;
  children?: ReactNode;
}) => (
  <AbsoluteFill style={{background: colors.ink, fontFamily: fonts.ui}}>
    <Img
      src={staticFile(src)}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        imageRendering: 'auto',
      }}
    />
    {shade > 0 ? <AbsoluteFill style={{background: `rgba(6,29,42,${shade})`}} /> : null}
    {children}
  </AbsoluteFill>
);

export const ProductCaption = ({
  children,
  start = 0,
  width = 1420,
  placement = 'bottom',
}: {
  children: ReactNode;
  start?: number;
  width?: number;
  placement?: 'top' | 'bottom';
}) => {
  const frame = useCurrentFrame();
  const p = appear(frame, start, 10);
  return (
    <div
      style={{
        position: 'absolute',
        left: 54,
        top: placement === 'top' ? 112 : undefined,
        bottom: placement === 'bottom' ? 42 : undefined,
        width,
        padding: '22px 28px 24px',
        background: 'rgba(6,29,42,0.94)',
        color: colors.white,
        borderLeft: `9px solid ${colors.gold}`,
        boxShadow: '0 18px 60px rgba(6,29,42,0.34)',
        fontSize: 36,
        fontWeight: 700,
        lineHeight: 1.18,
        opacity: p,
        transform: `translateY(${(1 - p) * 26}px)`,
        zIndex: 12,
        fontFamily: fonts.ui,
      }}
    >
      {children}
    </div>
  );
};

export const CornerLabel = ({children}: {children: ReactNode}) => (
  <div
    style={{
      position: 'absolute',
      left: 54,
      top: 40,
      padding: '13px 18px',
      background: colors.gold,
      color: colors.ink,
      fontFamily: fonts.pixel,
      fontSize: 15,
      lineHeight: 1.3,
      boxShadow: `7px 7px 0 ${colors.ink}`,
      zIndex: 12,
    }}
  >
    {children}
  </div>
);

export const BrowserFrame = ({
  src,
  scale = 1,
  y = 0,
  x = 0,
  crop = 'cover',
}: {
  src: string;
  scale?: number;
  y?: number;
  x?: number;
  crop?: 'cover' | 'contain';
}) => (
  <div
    style={{
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      border: `2px solid ${colors.ink}`,
      borderRadius: 18,
      background: colors.ink,
      boxShadow: '0 28px 80px rgba(6,29,42,0.28)',
    }}
  >
    <div
      style={{
        height: 42,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '0 16px',
        background: colors.ink,
      }}
    >
      {[colors.coral, colors.gold, colors.mint].map((color) => (
        <span
          key={color}
          style={{width: 10, height: 10, background: color, borderRadius: 20}}
        />
      ))}
      <span
        style={{
          marginLeft: 12,
          height: 20,
          width: '48%',
          borderRadius: 5,
          background: 'rgba(255,255,255,0.1)',
        }}
      />
    </div>
    <div style={{height: 'calc(100% - 42px)', overflow: 'hidden'}}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: crop,
          objectPosition: 'center',
          imageRendering: 'auto',
          transform: `translate(${x}px, ${y}px) scale(${scale})`,
        }}
      />
    </div>
  </div>
);

export const Cursor = ({
  points,
  clicks = [],
  start = 0,
}: {
  points: Array<{frame: number; x: number; y: number}>;
  clicks?: number[];
  start?: number;
}) => {
  const frame = useCurrentFrame() - start;
  const input = points.map((point) => point.frame);
  const x = interpolate(
    frame,
    input,
    points.map((point) => point.x),
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const y = interpolate(
    frame,
    input,
    points.map((point) => point.y),
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const clickScale = clicks.reduce((value, clickFrame) => {
    const pulse = between(Math.abs(frame - clickFrame), [0, 7], [0.78, 1]);
    return Math.min(value, pulse);
  }, 1);
  const ring = clicks.some((clickFrame) => Math.abs(frame - clickFrame) < 12);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `scale(${clickScale})`,
        transformOrigin: '8px 8px',
        zIndex: 20,
        filter: 'drop-shadow(0 4px 4px rgba(6,29,42,0.35))',
      }}
    >
      {ring ? (
        <span
          style={{
            position: 'absolute',
            left: -20,
            top: -20,
            width: 58,
            height: 58,
            borderRadius: 60,
            border: `4px solid ${colors.gold}`,
            opacity: 0.7,
          }}
        />
      ) : null}
      <MousePointer2 size={44} strokeWidth={2.6} fill={colors.white} color={colors.ink} />
    </div>
  );
};

export const Pill = ({children, tone = 'gold'}: {children: ReactNode; tone?: 'gold' | 'mint' | 'blue'}) => {
  const background = tone === 'gold' ? colors.gold : tone === 'mint' ? colors.mint : colors.blue;
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        minHeight: 48,
        padding: '8px 20px',
        borderRadius: 999,
        background,
        color: colors.ink,
        fontSize: 25,
        fontWeight: 700,
      }}
    >
      {children}
    </span>
  );
};

export const Metric = ({value, label}: {value: string; label: string}) => (
  <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}>
    <strong style={{fontSize: 56, color: colors.gold, lineHeight: 1}}>{value}</strong>
    <span style={{fontSize: 25, color: 'rgba(255,254,250,0.76)'}}>{label}</span>
  </div>
);

export const PixelSkyline = ({storm = false}: {storm?: boolean}) => {
  const frame = useCurrentFrame();
  const buildings = [
    {x: 0, w: 230, h: 330, color: '#dc785f'},
    {x: 210, w: 250, h: 420, color: '#e7b453'},
    {x: 440, w: 300, h: 520, color: '#7ba9b8'},
    {x: 710, w: 235, h: 390, color: '#db7a5e'},
    {x: 920, w: 315, h: 470, color: '#89aeb7'},
    {x: 1200, w: 260, h: 350, color: '#e6ad4d'},
    {x: 1425, w: 280, h: 510, color: '#739aa8'},
    {x: 1670, w: 250, h: 410, color: '#d9755c'},
  ];
  return (
    <AbsoluteFill style={{background: storm ? colors.storm : colors.sky}}>
      <div
        style={{
          position: 'absolute',
          left: 1420,
          top: 100,
          width: 150,
          height: 150,
          borderRadius: 200,
          background: storm ? '#d9e2df' : colors.gold,
          opacity: storm ? 0.25 : 0.95,
        }}
      />
      <div style={{position: 'absolute', bottom: 150, left: 0, right: 0, height: 630}}>
        {buildings.map((building, index) => (
          <div
            key={building.x}
            style={{
              position: 'absolute',
              left: building.x,
              bottom: 0,
              width: building.w,
              height: building.h,
              background: building.color,
              border: `8px solid ${colors.ink}`,
              boxShadow: `inset 0 -22px 0 rgba(6,29,42,0.12)`,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 20,
                padding: '48px 28px',
              }}
            >
              {Array.from({length: 12}).map((_, windowIndex) => (
                <span
                  key={windowIndex}
                  style={{
                    height: 34,
                    background:
                      (windowIndex + index + Math.floor(frame / 30)) % 4 === 0
                        ? colors.gold
                        : '#d7eef0',
                    border: `5px solid ${colors.ink}`,
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 160, background: '#415767', borderTop: `10px solid ${colors.ink}`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 70, height: 8, background: `repeating-linear-gradient(90deg, ${colors.gold} 0 70px, transparent 70px 120px)`}} />
      </div>
    </AbsoluteFill>
  );
};

export const Rain = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{overflow: 'hidden', opacity: 0.58}}>
      {Array.from({length: 52}).map((_, index) => {
        const x = (index * 83) % 2000;
        const y = (index * 131 + frame * 30) % 1280 - 160;
        return (
          <span
            key={index}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 5,
              height: 54,
              background: '#bfe9f2',
              transform: 'rotate(14deg)',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
