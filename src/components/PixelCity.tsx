import { useEffect, useRef, useState } from 'react'
import { History } from 'lucide-react'
import type { CityEventResult, DistrictKey, Metrics } from '../game/types'

interface PixelCityProps {
  district: DistrictKey
  metrics: Metrics
  previousMetrics?: Metrics
  choices: string[]
  previousChoices?: string[]
  event?: CityEventResult | null
  year: number
  phase: string
  reducedMotion: boolean
  demoMemory?: number
}

interface SceneState {
  district: DistrictKey
  metrics: Metrics
  choices: string[]
  event?: CityEventResult | null
  year: number
  tick: number
}

const W = 1280
const H = 480
const palette = {
  skyTop: '#69bce3', skyMid: '#91d4ed', skyLow: '#c2e4eb', cloud: '#f8fcfa', cloudShade: '#d7eced',
  far: '#7da1b4', farDark: '#688da3', grass: '#62a85c', grassLight: '#84c474', grassDark: '#35764c',
  road: '#3f4c59', roadLight: '#53616d', asphalt: '#303b46', line: '#f3cf55', sidewalk: '#cbd3cc', curb: '#9aa9a4',
  ink: '#18364d', deep: '#263845', white: '#f7f9f4', window: '#b9e2e9', lit: '#f6d977',
  brick: '#b75f49', brickLight: '#d18162', brickDark: '#82463c', stone: '#cbd0c8', stoneDark: '#8c9a9c',
  cobalt: '#205b9c', cobaltLight: '#4d8bc4', amber: '#dea43a', coral: '#cc5947', green: '#3f8d59',
  water: '#3e96ba', waterLight: '#83cfdf', tree: '#2e764c', treeLight: '#4d9a5b', trunk: '#754a32',
  smoke: '#c7d2cf', skin1: '#f0b08a', skin2: '#b96f50', skin3: '#724436', shadow: '#172938',
  glassDark: '#6f9eac', metal: '#74858b', rubber: '#1c2933', chrome: '#d9e2df',
  hair1: '#2a2526', hair2: '#6a3f2e', hair3: '#d19a52', clothTeal: '#397f84', clothPlum: '#72517b',
}

function px(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
}

function pixelCircle(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string) {
  const steps = [
    [0.35, 0, .3, 1], [.18, .08, .64, .84], [.08, .18, .84, .64], [0, .35, 1, .3],
  ]
  steps.forEach(([sx, sy, sw, sh]) => px(ctx, x + radius * 2 * sx, y + radius * 2 * sy, radius * 2 * sw, radius * 2 * sh, color))
}

function label(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, color = palette.ink, size = 9) {
  ctx.fillStyle = color
  ctx.font = `400 ${size}px "Press Start 2P", monospace`
  ctx.fillText(text.toUpperCase(), Math.round(x), Math.round(y))
}

function cloud(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1) {
  px(ctx, x + 4 * scale, y + 18 * scale, 74 * scale, 11 * scale, palette.cloudShade)
  px(ctx, x, y + 14 * scale, 18 * scale, 12 * scale, palette.cloud)
  px(ctx, x + 9 * scale, y + 7 * scale, 28 * scale, 20 * scale, palette.cloud)
  px(ctx, x + 27 * scale, y, 25 * scale, 27 * scale, palette.cloud)
  px(ctx, x + 48 * scale, y + 8 * scale, 23 * scale, 19 * scale, palette.cloud)
  px(ctx, x + 66 * scale, y + 15 * scale, 17 * scale, 11 * scale, palette.cloud)
  px(ctx, x + 15 * scale, y + 24 * scale, 49 * scale, 6 * scale, palette.cloudShade)
}

function windowGrid(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, columns: number, rows: number, seed: number) {
  const cellW = w / columns
  const cellH = h / rows
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < columns; col += 1) {
      const lit = (row * 7 + col * 11 + seed) % 9 === 0
      const wx = x + col * cellW + Math.max(4, cellW * .25)
      const wy = y + row * cellH + Math.max(4, cellH * .22)
      const windowW = Math.max(8, Math.round(cellW * (seed % 3 === 0 ? .56 : .47)))
      const windowH = Math.max(9, Math.round(cellH * .46))
      const frame = seed % 4 === 1 ? palette.deep : palette.stoneDark
      px(ctx, wx - 2, wy - 2, windowW + 4, windowH + 5, frame)
      px(ctx, wx, wy, windowW, windowH, lit ? palette.lit : palette.window)
      px(ctx, wx, wy, 3, windowH, lit ? '#f2e5a7' : '#d9f1f2')
      if ((seed + col) % 3 === 0) px(ctx, wx + Math.floor(windowW / 2), wy, 2, windowH, palette.glassDark)
      px(ctx, wx - 2, wy + windowH + 2, windowW + 5, 3, frame)
      if (rows > 3 && (seed + row * 2 + col) % 7 === 0) {
        px(ctx, wx - 5, wy + windowH + 5, windowW + 11, 3, palette.deep)
        px(ctx, wx - 3, wy + windowH + 8, 3, 5, palette.deep)
        px(ctx, wx + windowW + 1, wy + windowH + 8, 3, 5, palette.deep)
      }
    }
  }
}

interface BuildingOptions {
  sign?: string
  roof?: 'flat' | 'cornice' | 'gable'
  awning?: string
  door?: boolean
  brickwork?: boolean
  accent?: string
  industrial?: boolean
  balconies?: boolean
}

function facade(ctx: CanvasRenderingContext2D, x: number, ground: number, w: number, h: number, color: string, columns: number, rows: number, seed: number, options: BuildingOptions = {}) {
  const y = ground - h
  px(ctx, x + 5, y + 8, w, h, palette.shadow)
  px(ctx, x, y, w, h, color)
  px(ctx, x, y, 5, h, 'rgba(255,255,255,.16)')
  px(ctx, x + w - 7, y, 7, h, 'rgba(23,41,56,.2)')
  if (options.brickwork) {
    for (let row = 0; row < Math.floor(h / 12); row += 1) {
      for (let col = 0; col < Math.floor(w / 26); col += 1) {
        const offset = row % 2 ? 12 : 0
        px(ctx, x + col * 26 + offset, y + row * 12, 13, 2, palette.brickDark)
      }
    }
  }
  if (options.industrial) {
    for (let rib = 18; rib < w - 10; rib += 24) px(ctx, x + rib, y + 4, 4, h - 12, palette.metal)
  }
  windowGrid(ctx, x + 4, y + 10, w - 8, h - (options.sign ? 45 : 25), columns, rows, seed)
  const accent = options.accent ?? palette.deep
  if (options.roof === 'cornice' || options.roof === 'flat') {
    px(ctx, x - 4, y - 7, w + 8, 8, accent)
    px(ctx, x + 5, y - 12, w - 10, 5, options.roof === 'cornice' ? palette.stone : accent)
    if (w > 120) {
      px(ctx, x + 17, y - 21, 28, 9, palette.stoneDark)
      px(ctx, x + 21, y - 25, 20, 4, palette.deep)
      px(ctx, x + w - 43, y - 18, 24, 6, palette.metal)
      px(ctx, x + w - 39, y - 22, 16, 4, palette.deep)
    }
  }
  if (options.roof === 'gable') {
    for (let i = 0; i < Math.ceil(w / 2); i += 4) px(ctx, x + i, y - i * .34, w - i * 2, 5, accent)
    px(ctx, x + Math.floor(w / 2) - 5, y - Math.floor(w * .17) - 8, 10, 12, palette.deep)
  }
  if (options.sign) {
    px(ctx, x + 8, ground - 61, w - 16, 19, palette.white)
    px(ctx, x + 8, ground - 61, w - 16, 3, options.accent ?? palette.cobalt)
    label(ctx, options.sign, x + 14, ground - 48, palette.ink, w < 95 ? 6 : 7)
  }
  if (options.awning) {
    px(ctx, x + 3, ground - 40, w - 6, 10, options.awning)
    for (let stripe = 0; stripe < w - 12; stripe += 18) px(ctx, x + 8 + stripe, ground - 40, 9, 10, palette.white)
    px(ctx, x + 6, ground - 30, w - 12, 3, palette.deep)
  }
  if (options.door !== false) {
    px(ctx, x + w / 2 - 10, ground - 28, 20, 28, palette.deep)
    px(ctx, x + w / 2 - 6, ground - 24, 12, 16, palette.window)
    px(ctx, x + w / 2 + 5, ground - 12, 3, 3, palette.lit)
  }
  px(ctx, x + 8, y + 7, 4, h - 18, palette.stoneDark)
  px(ctx, x + w - 15, y + 9, 4, h - 19, palette.deep)
  if ((options.balconies || seed % 6 === 0) && rows >= 4) {
    for (let balcony = 0; balcony < Math.min(3, rows - 1); balcony += 1) {
      const by = y + 37 + balcony * Math.max(24, Math.floor((h - 76) / Math.max(1, rows - 1)))
      px(ctx, x + w - 48, by, 37, 4, palette.deep)
      px(ctx, x + w - 44, by + 4, 3, 10, palette.deep)
      px(ctx, x + w - 29, by + 4, 3, 10, palette.deep)
      px(ctx, x + w - 14, by + 4, 3, 10, palette.deep)
    }
  }
  px(ctx, x - 3, ground - 6, w + 6, 6, palette.deep)
}

function townhouse(ctx: CanvasRenderingContext2D, x: number, ground: number, color: string, seed: number, occupied = true) {
  facade(ctx, x, ground, 78, 91 + (seed % 2) * 9, color, 2, 3, seed, { roof: 'gable', door: true, brickwork: seed % 2 === 0 })
  px(ctx, x + 26, ground - 6, 30, 4, palette.stoneDark)
  px(ctx, x + 30, ground - 10, 22, 4, palette.stone)
  px(ctx, x + 6, ground - 35, 17, 8, occupied ? palette.green : palette.coral)
  px(ctx, x + 10, ground - 48, 10, 13, palette.window)
  px(ctx, x + 58, ground - 77, 9, 26, palette.brickDark)
  px(ctx, x + 55, ground - 80, 15, 5, palette.deep)
  if (!occupied) label(ctx, 'FOR RENT', x + 5, ground - 40, palette.coral, 5)
}

function tree(ctx: CanvasRenderingContext2D, x: number, ground: number, scale = 1, tick = 0) {
  const sway = Math.round(Math.sin(tick / 13 + x) * 2)
  px(ctx, x + 16 * scale, ground - 38 * scale, 8 * scale, 39 * scale, palette.trunk)
  px(ctx, x + 10 * scale, ground - 34 * scale, 7 * scale, 18 * scale, palette.trunk)
  px(ctx, x + 23 * scale, ground - 31 * scale, 8 * scale, 15 * scale, palette.trunk)
  px(ctx, x + 7 * scale + sway, ground - 67 * scale, 29 * scale, 40 * scale, palette.tree)
  px(ctx, x - 5 * scale + sway, ground - 55 * scale, 26 * scale, 26 * scale, palette.tree)
  px(ctx, x + 27 * scale + sway, ground - 57 * scale, 24 * scale, 28 * scale, palette.tree)
  px(ctx, x + 10 * scale + sway, ground - 76 * scale, 23 * scale, 20 * scale, palette.treeLight)
  px(ctx, x + 2 * scale + sway, ground - 59 * scale, 13 * scale, 13 * scale, palette.grassLight)
  px(ctx, x + 28 * scale + sway, ground - 51 * scale, 12 * scale, 11 * scale, palette.treeLight)
  px(ctx, x + 8 * scale, ground - 2 * scale, 28 * scale, 3 * scale, palette.grassDark)
}

function lamppost(ctx: CanvasRenderingContext2D, x: number, ground: number) {
  px(ctx, x + 8, ground - 62, 5, 62, palette.deep)
  px(ctx, x + 5, ground - 58, 3, 54, palette.metal)
  px(ctx, x + 1, ground - 68, 19, 5, palette.deep)
  px(ctx, x + 4, ground - 63, 14, 12, palette.lit)
  px(ctx, x + 6, ground - 60, 10, 4, '#fff1b3')
  px(ctx, x - 1, ground - 72, 23, 5, palette.deep)
  px(ctx, x + 5, ground - 77, 13, 5, palette.deep)
  px(ctx, x - 2, ground - 5, 25, 5, palette.deep)
  px(ctx, x + 3, ground - 9, 15, 4, palette.metal)
}

function bench(ctx: CanvasRenderingContext2D, x: number, ground: number) {
  px(ctx, x + 2, ground - 25, 44, 5, '#8f5e3e')
  px(ctx, x + 2, ground - 17, 44, 5, '#a77046')
  px(ctx, x + 5, ground - 11, 38, 5, '#8f5e3e')
  px(ctx, x, ground - 28, 4, 22, palette.deep)
  px(ctx, x + 46, ground - 28, 4, 22, palette.deep)
  px(ctx, x + 8, ground - 7, 4, 9, palette.deep)
  px(ctx, x + 37, ground - 7, 4, 9, palette.deep)
  px(ctx, x + 4, ground, 41, 3, palette.shadow)
}

function person(ctx: CanvasRenderingContext2D, x: number, ground: number, index: number, tick: number, carrying = false) {
  const phase = Math.sin(tick / 4.6 + index * .9)
  const step = phase > .4 ? 3 : phase < -.4 ? -3 : 0
  const bob = step === 0 ? 0 : 1
  const skins = [palette.skin1, palette.skin2, palette.skin3]
  const clothes = [palette.cobalt, palette.coral, palette.green, palette.amber, palette.clothPlum, palette.clothTeal]
  const skin = skins[index % skins.length]
  const cloth = clothes[index % clothes.length]
  const hair = [palette.hair1, palette.hair2, palette.hair3][index % 3]
  const bodyWide = index % 4 === 1
  const headX = x + (bodyWide ? 6 : 5)
  px(ctx, x + 2, ground - 2, 20, 3, palette.shadow)
  px(ctx, headX, ground - 41 + bob, 11, 11, skin)
  px(ctx, headX - 1, ground - 44 + bob, 13, 6, hair)
  if (index % 5 === 1) {
    px(ctx, headX + 8, ground - 47 + bob, 7, 7, hair)
    px(ctx, headX + 11, ground - 44 + bob, 5, 10, hair)
  } else if (index % 5 === 2) {
    px(ctx, headX - 3, ground - 43 + bob, 5, 12, hair)
    px(ctx, headX + 9, ground - 43 + bob, 5, 12, hair)
  } else if (index % 5 === 3) {
    px(ctx, headX - 2, ground - 48 + bob, 18, 5, cloth)
    px(ctx, headX + 2, ground - 51 + bob, 10, 4, cloth)
  }
  px(ctx, headX + 8, ground - 36 + bob, 2, 2, palette.deep)
  const torsoX = x + (bodyWide ? 2 : 3)
  const torsoW = bodyWide ? 20 : 16
  px(ctx, torsoX, ground - 30 + bob, torsoW, 17, cloth)
  px(ctx, torsoX + 3, ground - 28 + bob, Math.max(4, torsoW - 7), 4, '#e3d8c5')
  const armSwing = step > 0 ? 3 : step < 0 ? -1 : 1
  px(ctx, torsoX - 3, ground - 28 + bob + armSwing, 4, 14, skin)
  px(ctx, torsoX + torsoW - 1, ground - 27 + bob - armSwing, 4, 14, skin)
  px(ctx, x + 5, ground - 13 + bob, 5, 12 + step, palette.deep)
  px(ctx, x + 13, ground - 13 + bob, 5, 12 - step, '#344a56')
  px(ctx, x + 3, ground - 2 + step, 8, 4, palette.rubber)
  px(ctx, x + 12, ground - 2 - step, 8, 4, palette.rubber)
  if (carrying) {
    px(ctx, x + 19, ground - 23 + bob, 11, 14, palette.amber)
    px(ctx, x + 21, ground - 27 + bob, 7, 5, palette.deep)
    px(ctx, x + 22, ground - 20 + bob, 7, 3, '#f2ca66')
  }
}

function wheel(ctx: CanvasRenderingContext2D, x: number, ground: number, radius = 8) {
  px(ctx, x + 2, ground - radius * 2, radius * 2 - 4, radius * 2, palette.rubber)
  px(ctx, x, ground - radius * 2 + 3, radius * 2, radius * 2 - 6, palette.rubber)
  px(ctx, x + 5, ground - radius * 2 + 5, radius * 2 - 10, radius * 2 - 10, palette.chrome)
  px(ctx, x + radius - 2, ground - radius - 2, 4, 4, palette.metal)
}

function car(ctx: CanvasRenderingContext2D, x: number, ground: number, color: string, direction = 1, variant = 0) {
  const length = variant === 2 ? 76 : variant === 1 ? 62 : 68
  const drawX = direction === 1 ? Math.round(x) : Math.round(W - x - length)
  ctx.save()
  ctx.translate(direction === 1 ? drawX : drawX + length, 0)
  ctx.scale(direction, 1)
  px(ctx, 3, ground - 4, length - 5, 4, palette.shadow)
  if (variant === 2) {
    px(ctx, 2, ground - 28, length - 7, 22, color)
    px(ctx, 10, ground - 43, 43, 16, color)
    px(ctx, 14, ground - 39, 17, 11, palette.window)
    px(ctx, 34, ground - 39, 15, 11, palette.glassDark)
    px(ctx, 56, ground - 24, 14, 15, palette.deep)
    label(ctx, 'CITY', 7, ground - 12, palette.white, 5)
  } else {
    px(ctx, 1, ground - 24, length - 4, 18, color)
    const cabinX = variant === 1 ? 10 : 17
    const cabinW = variant === 1 ? 39 : 35
    px(ctx, cabinX, ground - 38, cabinW, 16, color)
    px(ctx, cabinX + 5, ground - 34, 13, 10, palette.window)
    px(ctx, cabinX + 21, ground - 34, cabinW - 25, 10, palette.glassDark)
    px(ctx, 5, ground - 21, 7, 4, '#f4e293')
    px(ctx, length - 8, ground - 20, 6, 5, palette.coral)
    px(ctx, 17, ground - 17, length - 32, 3, 'rgba(255,255,255,.35)')
  }
  px(ctx, 0, ground - 10, 6, 6, palette.chrome)
  px(ctx, length - 6, ground - 10, 6, 6, palette.chrome)
  wheel(ctx, 10, ground, 8)
  wheel(ctx, length - 26, ground, 8)
  ctx.restore()
}

function bus(ctx: CanvasRenderingContext2D, x: number, ground: number, color = palette.cobalt) {
  px(ctx, x + 4, ground - 4, 122, 4, palette.shadow)
  px(ctx, x, ground - 50, 126, 43, color)
  px(ctx, x + 5, ground - 55, 113, 7, palette.cobaltLight)
  px(ctx, x + 6, ground - 45, 89, 21, palette.deep)
  for (let pane = 0; pane < 4; pane += 1) {
    px(ctx, x + 9 + pane * 22, ground - 42, 17, 15, pane % 2 ? palette.glassDark : palette.window)
    px(ctx, x + 15 + pane * 22, ground - 34, 4, 7, [palette.skin1, palette.skin2, palette.skin3][pane % 3])
  }
  px(ctx, x + 98, ground - 44, 19, 35, palette.deep)
  px(ctx, x + 102, ground - 40, 12, 15, palette.window)
  px(ctx, x + 119, ground - 39, 7, 18, palette.glassDark)
  px(ctx, x + 5, ground - 20, 89, 5, palette.amber)
  px(ctx, x + 3, ground - 48, 35, 8, palette.deep)
  label(ctx, 'E2 RAPID', x + 7, ground - 42, palette.white, 5)
  wheel(ctx, x + 12, ground, 9)
  wheel(ctx, x + 92, ground, 9)
  px(ctx, x + 121, ground - 18, 5, 7, palette.lit)
}

function bike(ctx: CanvasRenderingContext2D, x: number, ground: number, tick: number) {
  const pedal = Math.round(Math.sin(tick / 4) * 3)
  wheel(ctx, x, ground, 7)
  wheel(ctx, x + 31, ground, 7)
  px(ctx, x + 9, ground - 13, 20, 3, palette.coral)
  px(ctx, x + 9, ground - 13, 3, 12, palette.coral)
  px(ctx, x + 18, ground - 23, 3, 12, palette.coral)
  px(ctx, x + 11, ground - 22, 10, 3, palette.coral)
  px(ctx, x + 26, ground - 24, 3, 13, palette.deep)
  px(ctx, x + 23, ground - 25, 10, 3, palette.deep)
  px(ctx, x + 16, ground - 40, 10, 9, palette.skin2)
  px(ctx, x + 15, ground - 44, 12, 5, palette.deep)
  px(ctx, x + 12, ground - 32, 15, 11, palette.green)
  px(ctx, x + 22, ground - 27, 8, 3, palette.skin2)
  px(ctx, x + 13, ground - 21, 4, 12 + pedal, palette.deep)
  px(ctx, x + 20, ground - 20, 4, 11 - pedal, palette.deep)
}

function boat(ctx: CanvasRenderingContext2D, x: number, waterline: number, tick: number) {
  const bob = Math.round(Math.sin(tick / 8) * 2)
  const y = waterline + bob
  px(ctx, x - 9, y + 16, 128, 4, '#287b9e')
  px(ctx, x, y, 112, 16, palette.white)
  px(ctx, x + 9, y + 15, 94, 8, palette.cobalt)
  px(ctx, x + 20, y - 23, 52, 24, palette.coral)
  px(ctx, x + 26, y - 18, 16, 13, palette.window)
  px(ctx, x + 46, y - 18, 19, 13, palette.glassDark)
  px(ctx, x + 54, y - 46, 5, 24, palette.deep)
  px(ctx, x + 59, y - 44, 31, 14, palette.white)
  px(ctx, x + 10, y - 5, 91, 4, palette.deep)
  px(ctx, x + 4, y + 4, 7, 5, palette.lit)
  px(ctx, x + 104, y + 3, 6, 5, palette.coral)
  px(ctx, x - 17, y + 24, 58, 3, palette.waterLight)
  px(ctx, x + 67, y + 27, 67, 3, palette.waterLight)
}

function busShelter(ctx: CanvasRenderingContext2D, x: number, ground: number) {
  px(ctx, x, ground - 63, 7, 63, palette.deep)
  px(ctx, x + 68, ground - 63, 7, 63, palette.deep)
  px(ctx, x - 6, ground - 69, 87, 8, palette.cobalt)
  px(ctx, x + 7, ground - 59, 61, 48, palette.glassDark)
  px(ctx, x + 11, ground - 55, 53, 40, '#bde3e8')
  px(ctx, x + 16, ground - 29, 42, 5, palette.deep)
  px(ctx, x + 20, ground - 24, 4, 15, palette.deep)
  px(ctx, x + 51, ground - 24, 4, 15, palette.deep)
  px(ctx, x + 81, ground - 73, 5, 73, palette.deep)
  px(ctx, x + 74, ground - 81, 19, 12, palette.white)
  label(ctx, 'E2', x + 78, ground - 72, palette.cobalt, 6)
}

function marketStall(ctx: CanvasRenderingContext2D, x: number, ground: number, accent: string, seed: number) {
  px(ctx, x + 4, ground - 36, 66, 32, '#a97143')
  px(ctx, x, ground - 48, 74, 13, accent)
  for (let stripe = 0; stripe < 4; stripe += 1) px(ctx, x + 4 + stripe * 18, ground - 48, 9, 13, palette.white)
  px(ctx, x + 6, ground - 31, 62, 5, palette.deep)
  for (let item = 0; item < 5; item += 1) pixelCircle(ctx, x + 11 + item * 11, ground - 28, 3, (item + seed) % 2 ? palette.green : palette.coral)
  px(ctx, x + 4, ground - 4, 5, 7, palette.deep)
  px(ctx, x + 65, ground - 4, 5, 7, palette.deep)
}

function worksite(ctx: CanvasRenderingContext2D, x: number, ground: number, tick: number) {
  px(ctx, x + 86, ground - 128, 10, 128, palette.amber)
  px(ctx, x + 17, ground - 128, 79, 8, palette.amber)
  px(ctx, x + 22, ground - 122, 5, 72, palette.deep)
  px(ctx, x + 15, ground - 52, 20, 13, palette.coral)
  px(ctx, x + 74, ground - 119, 11, 10, palette.deep)
  px(ctx, x + 78, ground - 112, 4, 31 + Math.round(Math.sin(tick / 9) * 7), palette.deep)
  px(ctx, x + 70, ground - 77 + Math.round(Math.sin(tick / 9) * 7), 20, 8, palette.metal)
  for (let panel = 0; panel < 4; panel += 1) {
    px(ctx, x + panel * 31, ground - 28, 27, 21, panel % 2 ? palette.white : palette.coral)
    px(ctx, x + panel * 31, ground - 25, 27, 5, panel % 2 ? palette.coral : palette.white)
    px(ctx, x + panel * 31 + 3, ground - 7, 4, 9, palette.deep)
  }
  person(ctx, x + 123, ground, 3, tick, true)
  px(ctx, x + 128, ground - 48, 16, 5, palette.amber)
}

function drawSky(ctx: CanvasRenderingContext2D, state: SceneState) {
  px(ctx, 0, 0, W, 92, palette.skyTop)
  px(ctx, 0, 92, W, 90, palette.skyMid)
  px(ctx, 0, 182, W, 82, palette.skyLow)
  const hot = state.event?.visual === 'heat'
  pixelCircle(ctx, 1020, 34, hot ? 38 : 30, hot ? '#f09242' : '#f2d36a')
  if (hot) {
    px(ctx, 0, 190, W, 7, '#f2c879')
    px(ctx, 0, 206, W, 4, '#f5d894')
  }
  const cloudShift = state.tick * .22
  cloud(ctx, (95 + cloudShift) % 1390 - 100, 55, 1.1)
  cloud(ctx, (600 + cloudShift * .55) % 1450 - 120, 102, .8)
  cloud(ctx, (1120 + cloudShift * .32) % 1500 - 130, 61, .95)
  for (let i = 0; i < 17; i += 1) {
    const height = 52 + ((i * 37 + state.year * 11) % 92)
    const x = i * 82 - 36
    px(ctx, x, 264 - height, 66, height, i % 3 === 0 ? palette.farDark : palette.far)
    px(ctx, x + 10, 254 - height, 18, 10, palette.skyLow)
    for (let row = 0; row < height - 25; row += 20) for (let col = 0; col < 46; col += 18) px(ctx, x + 10 + col, 281 - height + row, 7, 8, '#a9c9d2')
  }
  for (let i = 0; i < 5; i += 1) {
    const bx = 250 + i * 147 + Math.sin(state.tick / 24 + i) * 7
    px(ctx, bx, 73 + i * 7, 7, 3, palette.deep)
    px(ctx, bx + 7, 70 + i * 7, 7, 3, palette.deep)
  }
}

function drawStreet(ctx: CanvasRenderingContext2D, state: SceneState, layer: 'base' | 'actors') {
  const ground = 337
  if (layer === 'base') {
    px(ctx, 0, 254, W, 84, palette.grass)
    for (let i = 0; i < 43; i += 1) px(ctx, i * 31 + (i % 3) * 4, 269 + (i % 4) * 13, 10, 3, palette.grassLight)
    px(ctx, 0, 320, W, 28, palette.sidewalk)
    px(ctx, 0, 320, W, 5, palette.white)
    for (let i = 0; i < 24; i += 1) px(ctx, i * 58, 341, 37, 3, palette.curb)
    px(ctx, 0, 348, W, 104, palette.road)
    px(ctx, 0, 352, W, 5, palette.asphalt)
    px(ctx, 0, 444, W, 8, palette.asphalt)
    for (let i = 0; i < 16; i += 1) px(ctx, i * 86 + 13, 399, 50, 5, palette.line)
    for (let i = 0; i < 12; i += 1) px(ctx, i * 112 + 34, 366, 4, 5, palette.roadLight)
    return
  }
  {
    const carA = (state.tick * 2.1) % 1390 - 80
    const carB = (state.tick * 1.35 + 480) % 1390 - 80
    car(ctx, carA, 397, state.metrics.trust > 50 ? palette.coral : '#7b858b', 1, 0)
    car(ctx, carB, 442, palette.amber, -1, state.event?.visual === 'fuel' ? 2 : 1)
    if (state.choices.includes('transit-bus')) bus(ctx, (state.tick * 1.15 + 120) % 1450 - 130, 394)
    if (state.metrics.sustainability > 58) bike(ctx, (state.tick * 1.55 + 210) % 1360 - 70, 444, state.tick)
  }
  for (let i = 0; i < 11; i += 1) {
    const drift = state.metrics.opportunity > 55 ? state.tick * .18 : state.tick * .09
    const x = (44 + i * 116 + drift * (i % 2 ? 1 : -1) + W) % W
    person(ctx, x, ground, i, state.tick, i % 4 === 0)
  }
  lamppost(ctx, 112, ground)
  lamppost(ctx, 650, ground)
  lamppost(ctx, 1160, ground)
  bench(ctx, 211, ground)
  px(ctx, 1018, ground - 18, 12, 18, palette.coral)
  px(ctx, 1015, ground - 20, 18, 4, palette.deep)
}

function downtown(ctx: CanvasRenderingContext2D, state: SceneState) {
  facade(ctx, 28, 320, 122, 154, palette.brickLight, 3, 4, 1, { sign: 'COFFEE', awning: palette.coral, roof: 'cornice', brickwork: true })
  facade(ctx, 171, 320, 150, 226, palette.stone, 4, 6, 2, { sign: 'OFFICES', roof: 'flat', accent: palette.cobalt, balconies: true })
  facade(ctx, 350, 320, 218, 195, '#d7ad73', 5, 4, 3, { sign: 'CITY HALL', roof: 'cornice', accent: palette.cobalt })
  px(ctx, 400, 145, 118, 12, palette.deep)
  for (let col = 0; col < 4; col += 1) px(ctx, 380 + col * 48, 259, 12, 61, palette.white)
  pixelCircle(ctx, 449, 151, 15, palette.white)
  px(ctx, 462, 158, 3, 12, palette.deep)
  px(ctx, 463, 164, 8, 3, palette.deep)
  px(ctx, 458, 116, 4, 31, palette.deep)
  px(ctx, 462, 117, 34, 13, palette.coral)
  facade(ctx, 597, 320, 167, 176, '#657b89', 4, 5, 4, { sign: 'CENTRAL STATION', roof: 'flat', accent: palette.amber })
  facade(ctx, 790, 320, 129, 138, palette.brick, 3, 3, 5, { sign: 'BOOKS', awning: palette.amber, roof: 'cornice', brickwork: true })
  facade(ctx, 943, 320, 204, 206, '#7f9dab', 5, 5, 6, { sign: 'ECONCITY LEDGER', roof: 'flat', accent: palette.coral, balconies: true })
  facade(ctx, 1168, 320, 92, 128, '#cc8665', 2, 3, 7, { sign: 'DELI', awning: palette.green, roof: 'cornice' })
  if (state.choices.includes('legacy-civic')) {
    px(ctx, 812, 184, 86, 23, palette.green)
    label(ctx, 'CIVIC HUB', 822, 199, palette.white, 7)
  }
  if (state.metrics.trust < 42) {
    px(ctx, 508, 292, 72, 20, palette.white)
    label(ctx, 'HEAR US', 516, 306, palette.coral, 7)
  }
}

function riverside(ctx: CanvasRenderingContext2D, state: SceneState) {
  px(ctx, 0, 286, W, 194, palette.water)
  for (let i = 0; i < 30; i += 1) px(ctx, i * 48 + (state.tick % 19), 302 + (i % 5) * 31, 26, 3, palette.waterLight)
  px(ctx, 0, 252, W, 38, '#708b70')
  facade(ctx, 35, 252, 172, 121, palette.brick, 4, 3, 8, { sign: 'WAREHOUSE 12', roof: 'gable', brickwork: true, industrial: true })
  facade(ctx, 229, 252, 132, 162, palette.stone, 3, 4, 9, { sign: 'CLINIC', roof: 'flat', accent: palette.coral })
  facade(ctx, 382, 252, 181, 105, '#d18a62', 4, 2, 10, { sign: 'RIVER MARKET', awning: palette.amber, roof: 'cornice' })
  facade(ctx, 585, 252, 143, 188, '#627c8a', 3, 5, 11, { sign: 'RIVERSIDE', roof: 'flat', accent: palette.cobalt, balconies: true })
  facade(ctx, 1067, 252, 174, 131, palette.brickLight, 4, 3, 12, { sign: 'FERRY HOUSE', roof: 'gable', brickwork: true })
  const resilient = state.choices.includes('flood-resilient')
  const bridgeY = resilient ? 220 : 245
  px(ctx, 730, bridgeY, 337, 19, palette.deep)
  px(ctx, 737, bridgeY - 7, 323, 8, palette.stone)
  for (let x = 759; x < 1050; x += 57) {
    px(ctx, x, bridgeY + 18, 13, H - bridgeY, palette.deep)
    px(ctx, x - 4, bridgeY + 53, 21, 8, palette.stoneDark)
  }
  if (resilient) {
    px(ctx, 742, bridgeY - 16, 309, 7, palette.cobalt)
    label(ctx, 'RAISED RESILIENT CROSSING', 791, bridgeY - 22, palette.cobalt, 6)
  }
  boat(ctx, 86 + Math.sin(state.tick / 12) * 19, 365, state.tick)
  marketStall(ctx, 393, 278, palette.amber, 2)
  marketStall(ctx, 474, 278, palette.green, 5)
  if (state.choices.includes('housing-build')) {
    px(ctx, 576, 92, 8, 160, palette.amber)
    px(ctx, 576, 92, 124, 8, palette.amber)
    px(ctx, 685, 99, 4, 77, palette.deep)
    px(ctx, 615, 232, 92, 20, palette.stone)
    label(ctx, 'NEW HOMES', 624, 246, palette.ink, 7)
  }
  if (state.event?.visual === 'storm') {
    px(ctx, 0, 0, W, 55, '#506f86')
    cloud(ctx, 80, 35, 1.7)
    cloud(ctx, 560, 22, 2)
    cloud(ctx, 980, 48, 1.5)
  }
}

function midtown(ctx: CanvasRenderingContext2D, state: SceneState) {
  facade(ctx, 26, 320, 218, 153, palette.brick, 5, 3, 14, { sign: 'MIDTOWN SCHOOL', roof: 'gable', brickwork: true, accent: palette.amber })
  px(ctx, 93, 128, 79, 18, palette.deep)
  label(ctx, 'EST. 1968', 104, 141, palette.white, 6)
  facade(ctx, 268, 320, 143, 112, '#d8a268', 3, 2, 15, { sign: 'FRESH FOODS', awning: palette.green, roof: 'cornice' })
  facade(ctx, 435, 320, 182, 197, palette.stone, 4, 5, 16, { sign: 'MIDTOWN HOMES', roof: 'flat', accent: palette.coral, balconies: true })
  facade(ctx, 641, 320, 169, 165, '#ca8061', 4, 4, 17, { sign: 'ORPHEUM', roof: 'cornice', accent: palette.amber, brickwork: true })
  facade(ctx, 834, 320, 151, 127, '#8ca49e', 3, 3, 18, { sign: 'LIBRARY', roof: 'flat', accent: palette.green })
  townhouse(ctx, 1007, 320, '#d5a778', 19)
  townhouse(ctx, 1090, 320, '#b86f5c', 20)
  townhouse(ctx, 1173, 320, '#d0bd91', 21)
  if (state.choices.includes('school-build')) {
    px(ctx, 174, 194, 86, 126, '#e0b76f')
    px(ctx, 169, 186, 96, 10, palette.cobalt)
    label(ctx, 'NEW WING', 185, 212, palette.ink, 7)
  }
  if (state.choices.includes('transit-bus')) busShelter(ctx, 711, 320)
  for (let x = 14; x < W; x += 166) tree(ctx, x, 320, .72, state.tick)
}

function northview(ctx: CanvasRenderingContext2D, state: SceneState) {
  px(ctx, 0, 239, W, 82, palette.grassLight)
  for (let i = 0; i < 7; i += 1) townhouse(ctx, 32 + i * 174, 320, i % 3 === 0 ? '#d7ae74' : i % 3 === 1 ? '#c87458' : '#b6c5af', i + 23, state.metrics.wellbeing > 38)
  for (let i = 0; i < 7; i += 1) {
    tree(ctx, 111 + i * 174, 320, .72 + (i % 2) * .08, state.tick)
    px(ctx, 25 + i * 174, 304, 63, 5, '#e7e2cc')
    px(ctx, 33 + i * 174, 288, 4, 18, palette.deep)
    px(ctx, 29 + i * 174, 283, 12, 7, palette.cobalt)
  }
  px(ctx, 457, 244, 182, 76, palette.green)
  px(ctx, 475, 261, 146, 59, '#75b867')
  px(ctx, 521, 249, 56, 12, palette.white)
  px(ctx, 530, 260, 5, 42, palette.white)
  px(ctx, 563, 260, 5, 42, palette.white)
  label(ctx, 'NORTHVIEW PARK', 488, 318, palette.white, 7)
  bench(ctx, 656, 320)
}

function college(ctx: CanvasRenderingContext2D, state: SceneState) {
  facade(ctx, 34, 320, 201, 171, '#b96a50', 5, 4, 31, { sign: 'ECONCITY COLLEGE', roof: 'gable', brickwork: true, accent: palette.amber })
  px(ctx, 104, 98, 62, 50, palette.brick)
  px(ctx, 94, 91, 82, 10, palette.deep)
  pixelCircle(ctx, 120, 107, 12, palette.white)
  facade(ctx, 263, 320, 171, 221, palette.stone, 4, 6, 32, { sign: 'RESIDENCE HALL', roof: 'flat', accent: palette.coral, balconies: true })
  facade(ctx, 462, 320, 202, 142, '#d3a064', 5, 3, 33, { sign: 'PUBLIC LIBRARY', roof: 'cornice', accent: palette.cobalt })
  facade(ctx, 692, 320, 175, 185, '#667d8b', 4, 5, 34, { sign: 'SCIENCE LABS', roof: 'flat', accent: palette.green, industrial: true })
  facade(ctx, 895, 320, 145, 124, '#c37759', 3, 3, 35, { sign: 'STUDENT CO-OP', awning: palette.amber, roof: 'cornice' })
  facade(ctx, 1066, 320, 181, 162, '#b5c0b8', 4, 4, 36, { sign: 'START-UP WORKS', roof: 'flat', accent: palette.cobalt })
  for (let x = 15; x < W; x += 144) tree(ctx, x, 320, .68, state.tick)
  if (state.choices.includes('housing-build')) {
    px(ctx, 1080, 145, 153, 15, palette.coral)
    label(ctx, 'MIXED-USE HOMES', 1090, 157, palette.white, 6)
    px(ctx, 1212, 75, 8, 70, palette.amber)
    px(ctx, 1125, 75, 95, 7, palette.amber)
  }
  if (state.choices.includes('transit-bus')) busShelter(ctx, 966, 320)
}

function industrial(ctx: CanvasRenderingContext2D, state: SceneState) {
  px(ctx, 0, 247, W, 74, '#8d9f8d')
  facade(ctx, 28, 320, 225, 183, '#91584e', 5, 3, 41, { sign: 'FOUNDRY', roof: 'gable', brickwork: true, accent: palette.coral, industrial: true })
  facade(ctx, 276, 320, 190, 149, palette.stoneDark, 4, 3, 42, { sign: 'MACHINE WORKS', roof: 'flat', accent: palette.amber, industrial: true })
  facade(ctx, 488, 320, 198, 222, '#607477', 5, 5, 43, { sign: 'EAST MILL', roof: 'flat', accent: palette.cobalt, industrial: true })
  facade(ctx, 709, 320, 175, 161, palette.brick, 4, 4, 44, { sign: 'FREIGHT DEPOT', roof: 'gable', brickwork: true, industrial: true })
  facade(ctx, 906, 320, 154, 132, '#788987', 3, 3, 45, { sign: 'UNION HALL', roof: 'cornice', accent: palette.coral })
  facade(ctx, 1083, 320, 164, 194, '#6d7d82', 4, 5, 46, { sign: 'ASSEMBLY', roof: 'flat', accent: palette.amber, industrial: true })
  const cleaner = state.choices.includes('factory-clean')
  for (let i = 0; i < 5; i += 1) {
    const x = 92 + i * 242
    px(ctx, x, 64 + (i % 2) * 21, 20, 92, palette.deep)
    px(ctx, x - 6, 59 + (i % 2) * 21, 32, 8, cleaner ? palette.green : palette.deep)
    if (!cleaner || i % 2 === 0) {
      const drift = (state.tick * .28 + i * 13) % 38
      px(ctx, x - 3 + drift, 43 + (i % 2) * 21, 35, 11, cleaner ? '#d7e4df' : palette.smoke)
      px(ctx, x + 13 + drift, 27 + (i % 2) * 21, 42, 13, cleaner ? '#e6eeea' : '#abbab8')
      px(ctx, x + 35 + drift, 14 + (i % 2) * 21, 30, 10, '#d9e1dd')
    }
  }
  if (cleaner) {
    for (let i = 0; i < 5; i += 1) {
      px(ctx, 298 + i * 43, 160, 35, 11, palette.cobalt)
      px(ctx, 302 + i * 43, 163, 27, 2, palette.window)
    }
    label(ctx, 'CLEAN AIR MONITOR', 921, 174, palette.green, 6)
  }
  px(ctx, 0, 316, W, 7, palette.deep)
  for (let x = 0; x < W; x += 38) {
    px(ctx, x, 307, 4, 13, palette.deep)
    px(ctx, x + 4, 307, 22, 3, palette.deep)
  }
}

function drawEventOverlay(ctx: CanvasRenderingContext2D, state: SceneState) {
  const visual = state.event?.visual
  if (!visual) return
  const eventGround = state.district === 'riverside' ? 278 : 320
  if (visual === 'rain' || visual === 'storm') {
    const count = visual === 'storm' ? 82 : 44
    for (let i = 0; i < count; i += 1) {
      const x = (i * 47 + state.tick * 7) % (W + 80) - 40
      const y = (i * 73 + state.tick * 11) % H
      px(ctx, x, y, 3, 12, '#d9f0f4')
    }
    for (let splash = 0; splash < 12; splash += 1) {
      const x = (splash * 113 + state.tick * 5) % W
      const y = state.district === 'riverside' ? 430 + splash % 3 * 10 : 451 + splash % 2 * 11
      px(ctx, x, y, 19, 3, palette.waterLight)
      px(ctx, x + 5, y - 4, 3, 4, palette.white)
    }
    if (visual === 'storm' && Math.floor(state.tick / 23) % 11 === 4) {
      px(ctx, 753, 18, 10, 37, palette.lit)
      px(ctx, 741, 49, 16, 9, palette.lit)
      px(ctx, 744, 57, 7, 32, palette.lit)
    }
  }
  if (visual === 'construction') worksite(ctx, 917, state.district === 'riverside' ? 278 : 320, state.tick)
  if (visual === 'fuel') {
    px(ctx, 1148, eventGround - 84, 63, 84, palette.white)
    px(ctx, 1144, eventGround - 88, 71, 10, palette.coral)
    px(ctx, 1157, eventGround - 71, 45, 31, palette.deep)
    label(ctx, '4.89', 1162, eventGround - 50, palette.lit, 9)
    px(ctx, 1162, eventGround - 32, 34, 8, palette.cobalt)
    px(ctx, 1174, eventGround - 24, 8, 24, palette.deep)
    px(ctx, 1137, eventGround - 2, 87, 5, palette.deep)
  }
  if (visual === 'grant') {
    px(ctx, 1027, eventGround - 75, 177, 72, '#eadfb9')
    px(ctx, 1027, eventGround - 75, 177, 8, palette.cobalt)
    px(ctx, 1037, eventGround - 62, 37, 42, palette.cobalt)
    pixelCircle(ctx, 1047, eventGround - 54, 9, palette.white)
    label(ctx, 'PROJECT FUNDED', 1083, eventGround - 49, palette.ink, 7)
    label(ctx, 'MATCHING FUNDS', 1083, eventGround - 32, palette.cobalt, 6)
    px(ctx, 1038, eventGround - 13, 156, 6, palette.deep)
  }
  if (visual === 'inflation') {
    marketStall(ctx, 874, state.district === 'riverside' ? 278 : 320, palette.coral, 7)
    px(ctx, 884, state.district === 'riverside' ? 232 : 274, 48, 20, palette.white)
    label(ctx, '$$$', 894, state.district === 'riverside' ? 246 : 288, palette.coral, 8)
    px(ctx, 956, state.district === 'riverside' ? 243 : 285, 33, 26, palette.white)
    px(ctx, 960, state.district === 'riverside' ? 247 : 289, 25, 4, palette.coral)
    label(ctx, '+', 968, state.district === 'riverside' ? 263 : 305, palette.coral, 9)
  }
  if (visual === 'audit') {
    px(ctx, 1078, eventGround - 74, 58, 70, palette.white)
    px(ctx, 1091, eventGround - 80, 33, 12, palette.cobalt)
    for (let line = 0; line < 4; line += 1) {
      px(ctx, 1087, eventGround - 56 + line * 12, 8, 7, line === 3 ? palette.coral : palette.green)
      px(ctx, 1100, eventGround - 53 + line * 12, 27, 3, palette.metal)
    }
    person(ctx, 1145, eventGround, 4, state.tick, true)
  }
}

function drawWorld(ctx: CanvasRenderingContext2D, state: SceneState) {
  ctx.imageSmoothingEnabled = false
  ctx.clearRect(0, 0, W, H)
  drawSky(ctx, state)
  if (state.district !== 'riverside') drawStreet(ctx, state, 'base')
  if (state.district === 'downtown') downtown(ctx, state)
  if (state.district === 'riverside') riverside(ctx, state)
  if (state.district === 'midtown') midtown(ctx, state)
  if (state.district === 'northview') northview(ctx, state)
  if (state.district === 'college') college(ctx, state)
  if (state.district === 'industrial') industrial(ctx, state)
  if (state.district !== 'riverside') drawStreet(ctx, state, 'actors')
  else {
    for (let i = 0; i < 8; i += 1) person(ctx, 38 + i * 151, 278, i, state.tick)
    for (let x = 12; x < 700; x += 142) lamppost(ctx, x, 278)
  }
  if (state.metrics.sustainability > 60 && state.district !== 'industrial') for (let x = 738; x < 1240; x += 122) tree(ctx, x, state.district === 'riverside' ? 278 : 320, .57, state.tick)
  drawEventOverlay(ctx, state)
}

export function PixelCity({ district, metrics, previousMetrics, choices, previousChoices = [], event, year, phase, reducedMotion, demoMemory }: PixelCityProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [memory, setMemory] = useState(0)
  const visibleMemory = demoMemory ?? memory

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const nowCanvas = document.createElement('canvas')
    const beforeCanvas = document.createElement('canvas')
    nowCanvas.width = beforeCanvas.width = W
    nowCanvas.height = beforeCanvas.height = H
    const nowCtx = nowCanvas.getContext('2d')
    const beforeCtx = beforeCanvas.getContext('2d')
    if (!nowCtx || !beforeCtx) return
    let tick = 0
    let animation = 0
    let lastFrame = 0

    const render = (time = 0) => {
      if (!reducedMotion && time - lastFrame < 70) {
        animation = requestAnimationFrame(render)
        return
      }
      lastFrame = time
      drawWorld(nowCtx, { district, metrics, choices, event, year, tick })
      if (previousMetrics && visibleMemory > 0) drawWorld(beforeCtx, { district, metrics: previousMetrics, choices: previousChoices, event: null, year: Math.max(1, year - 1), tick })
      ctx.clearRect(0, 0, W, H)
      if (previousMetrics && visibleMemory > 0) {
        const split = Math.round(W * visibleMemory / 100)
        ctx.save()
        ctx.beginPath(); ctx.rect(0, 0, split, H); ctx.clip(); ctx.drawImage(beforeCanvas, 0, 0); ctx.restore()
        ctx.save()
        ctx.beginPath(); ctx.rect(split, 0, W - split, H); ctx.clip(); ctx.drawImage(nowCanvas, 0, 0); ctx.restore()
        px(ctx, split - 2, 0, 4, H, palette.white)
        px(ctx, split - 1, 0, 2, H, palette.cobalt)
        px(ctx, Math.max(6, split - 42), 42, 84, 24, palette.white)
        label(ctx, 'MEMORY', Math.max(12, split - 34), 58, palette.cobalt, 7)
      } else ctx.drawImage(nowCanvas, 0, 0)
      tick += reducedMotion ? 0 : 1
      if (!reducedMotion) animation = requestAnimationFrame(render)
    }
    render()
    return () => cancelAnimationFrame(animation)
  }, [district, metrics, previousMetrics, choices, previousChoices, event, year, reducedMotion, visibleMemory])

  return <section className={`city-stage ${phase === 'transition' ? 'city-stage--advancing' : ''}`} aria-label={`A detailed side-view pixel city scene of ${district} in year ${year}`}>
    <canvas ref={ref} width={W} height={H} />
    <div className="city-caption"><span>Year {year}</span><strong>{district}</strong></div>
    {previousMetrics && <label className="memory-control"><span><History size={14} /> Memory</span><input aria-label="Compare the previous city with the current city" type="range" min="0" max="100" step="1" value={visibleMemory} disabled={demoMemory !== undefined} onInput={event => setMemory(Number(event.currentTarget.value))} onChange={event => setMemory(Number(event.target.value))} /><small>{visibleMemory === 0 ? 'Now' : `${visibleMemory}% before`}</small></label>}
  </section>
}
