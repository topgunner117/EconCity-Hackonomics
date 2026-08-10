import {Easing, interpolate} from 'remotion';

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION = 3600;
export const TRANSITION = 18;

export const colors = {
  ink: '#061d2a',
  inkSoft: '#0b3142',
  ocean: '#0e607b',
  sky: '#78c9e6',
  paper: '#f7f4e9',
  white: '#fffefa',
  gold: '#f6c84b',
  coral: '#ef7759',
  mint: '#75c69d',
  blue: '#2ba9d2',
  storm: '#365d72',
  line: 'rgba(255,254,250,0.18)',
};

export const fonts = {
  ui: 'Atkinson Hyperlegible',
  pixel: 'Press Start 2P',
};

export const ease = Easing.bezier(0.16, 1, 0.3, 1);

export const appear = (frame: number, start = 0, duration = 24) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });

export const disappear = (frame: number, start: number, duration = 20) =>
  interpolate(frame, [start, start + duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });

export const between = (
  frame: number,
  input: number[],
  output: number[],
) =>
  interpolate(frame, input, output, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ease,
  });
