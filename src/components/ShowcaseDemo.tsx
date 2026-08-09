import { useEffect, useMemo, useState } from 'react'
import {
  BookOpenText, BrainCircuit, Building2, CloudLightning, Code2, Expand, Gauge,
  Github, GraduationCap, History, Landmark, LockKeyhole, MessageCircleQuestion,
  Pause, Play, RefreshCcw, ShieldCheck, Sparkles, Trophy, Users, WalletCards,
} from 'lucide-react'
import { departments, scenarios } from '../game/data'
import type { CityEventResult, Metrics } from '../game/types'
import { PixelCity } from './PixelCity'
import './showcase.css'

const chapterDurations = [9000, 14000, 14000, 17000, 15000, 12000, 9000]
const totalDuration = chapterDurations.reduce((sum, duration) => sum + duration, 0)

const chapters = [
  { id: 'opening', label: 'The challenge' },
  { id: 'city', label: 'Living city' },
  { id: 'learning', label: 'Learning modes' },
  { id: 'decision', label: 'Decision engine' },
  { id: 'memory', label: 'Events and memory' },
  { id: 'helper', label: 'Education helper' },
  { id: 'finale', label: 'Why it wins' },
]

const baseMetrics: Metrics = { treasury: 48, trust: 54, opportunity: 51, wellbeing: 53, sustainability: 49 }
const improvedMetrics: Metrics = { treasury: 44, trust: 63, opportunity: 68, wellbeing: 62, sustainability: 67 }
const stormMetrics: Metrics = { treasury: 39, trust: 58, opportunity: 61, wellbeing: 56, sustainability: 72 }

const stormEvent: CityEventResult = {
  id: 'showcase-storm',
  title: 'A powerful storm crosses the watershed',
  label: 'WEATHER ALERT',
  summary: 'Heavy rain tests streets, drainage, bridges, and emergency services.',
  detail: 'Infrastructure, public budgets, and household access are affected together.',
  interaction: 'The reinforced crossing remains open because an earlier decision invested in resilience.',
  visual: 'storm',
  effects: {},
  indicatorEffects: {},
}

function formatTime(milliseconds: number) {
  const seconds = Math.max(0, Math.ceil(milliseconds / 1000))
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

function chapterStart(index: number) {
  return chapterDurations.slice(0, index).reduce((sum, duration) => sum + duration, 0)
}

function ShowcaseCity({ district, metrics, choices = [], event, previousMetrics, demoMemory, year = 4 }: { district: 'downtown' | 'riverside' | 'midtown' | 'northview' | 'college' | 'industrial'; metrics: Metrics; choices?: string[]; event?: CityEventResult | null; previousMetrics?: Metrics; demoMemory?: number; year?: number }) {
  return <div className="showcase-city"><PixelCity district={district} metrics={metrics} previousMetrics={previousMetrics} choices={choices} previousChoices={choices.slice(0, -1)} event={event} year={year} phase="showcase" reducedMotion={false} demoMemory={demoMemory} /></div>
}

function OpeningFrame() {
  return <div className="showcase-frame showcase-frame--world">
    <ShowcaseCity district="downtown" metrics={baseMetrics} year={1} />
    <div className="showcase-copy showcase-copy--opening"><span>HACKONOMICS 2027</span><h1>One city. Eight years. No perfect answers.</h1><p>EconCity turns financial literacy and economics into decisions you can see, question, and remember.</p></div>
    <div className="showcase-proof"><Trophy size={19} /><span>Built for relevance, execution, presentation, impact, and innovation</span></div>
  </div>
}

function CityFrame() {
  return <div className="showcase-frame showcase-frame--world showcase-frame--camera">
    <ShowcaseCity district="riverside" metrics={improvedMetrics} choices={['transit-bus', 'housing-build']} year={3} />
    <div className="showcase-copy showcase-copy--left"><span>THE CITY IS THE FEEDBACK</span><h2>Every decision becomes visible.</h2><p>Residents walk, buses arrive, homes rise, markets react, and districts develop differently over time.</p></div>
    <div className="showcase-stats"><div><strong>6</strong><span>distinct districts</span></div><div><strong>8</strong><span>connected years</span></div><div><strong>1</strong><span>city that remembers</span></div></div>
  </div>
}

function LearningFrame() {
  return <div className="showcase-frame showcase-frame--learning">
    <div className="showcase-learning-city"><ShowcaseCity district="midtown" metrics={improvedMetrics} choices={['school-build']} year={5} /></div>
    <section className="showcase-learning-panel">
      <div className="showcase-icon"><GraduationCap size={30} /></div><span>UNDERSTANDING MODE</span><h2>Economics meets every learner at the right level.</h2>
      <div className="showcase-mode-list"><div><strong>Guided</strong><p>Everyday language and more budget room.</p></div><div className="is-active"><strong>Civic</strong><p>Core terms and balanced simulation.</p></div><div><strong>Systems</strong><p>Advanced indicators, tighter budgets, and council pressure.</p></div></div>
      <p className="showcase-term-line">Complex terms explain themselves: <span>opportunity cost</span> <span>tax incidence</span> <span>externalities</span></p>
    </section>
  </div>
}

function DecisionFrame() {
  const scenario = scenarios[0]
  return <div className="showcase-frame showcase-frame--decision">
    <header><div><span>DECISION ENGINE</span><h2>Simple controls. Deep economic systems.</h2></div><div className="showcase-hidden"><LockKeyhole size={18} /> Outcomes stay hidden until commitment</div></header>
    <div className="showcase-decision-body">
      <section className="showcase-budget"><div className="showcase-budget-heading"><WalletCards size={21} /><strong>Annual public budget</strong><span>$24.0M</span></div>{departments.map((department, index) => <div className="showcase-budget-row" key={department.id}><span>{department.label}</span><i><b style={{ width: `${[68, 54, 50, 76, 61, 57][index]}%`, background: department.color }} /></i><strong>${[4.5, 3.5, 3.5, 4.8, 3.8, 3.9][index].toFixed(1)}M</strong></div>)}</section>
      <section className="showcase-policy"><span>HOW WILL YOU CLOSE THE GAP?</span>{scenario.choices.slice(0, 2).map((choice, index) => <article className={index === 1 ? 'is-selected' : ''} key={choice.id}><div><strong>{choice.title}</strong><p>{choice.summary}</p></div><dl><div><dt>Funding</dt><dd>{choice.funding}</dd></div><div><dt>Affected</dt><dd>{choice.affected}</dd></div><div><dt>Uncertainty</dt><dd>{choice.uncertainty}</dd></div></dl></article>)}</section>
    </div>
    <footer><BookOpenText size={19} /><p>Players investigate evidence, allocate scarce resources, predict what may happen, then learn from revealed consequences.</p></footer>
  </div>
}

function MemoryFrame() {
  return <div className="showcase-frame showcase-frame--world showcase-frame--storm">
    <ShowcaseCity district="riverside" metrics={stormMetrics} previousMetrics={baseMetrics} choices={['transit-bus', 'flood-resilient']} event={stormEvent} demoMemory={48} year={6} />
    <div className="showcase-event-card"><div><CloudLightning size={25} /><span>UNEXPECTED EVENT</span></div><h2>A storm tests a decision made years earlier.</h2><p>Events interact with budgets, earlier policies, delayed effects, and understanding mode. The outcome is never a disconnected quiz answer.</p><div className="showcase-event-result"><History size={18} /><span>The Memory slider compares the city before and after.</span></div></div>
  </div>
}

function HelperFrame() {
  return <div className="showcase-frame showcase-frame--helper">
    <div className="showcase-helper-world"><ShowcaseCity district="college" metrics={improvedMetrics} choices={['housing-build', 'transit-bus']} year={7} /></div>
    <section className="showcase-helper-panel">
      <header><div><GraduationCap size={25} /></div><span><strong>EconEducation Helper</strong><small>Powered by DeepSeek V4 Flash</small></span><ShieldCheck size={19} /></header>
      <div className="showcase-helper-context"><BrainCircuit size={16} /> Year 7 · College Hill · Policy decision</div>
      <div className="showcase-helper-chat"><div><span>PLAYER</span><p>How should I compare these housing choices?</p></div><div><span>HELPER</span><p>Start with who receives relief now, whether the policy adds homes later, and which groups carry the uncertainty. I will explain the economics, but the decision stays yours.</p></div></div>
      <footer><MessageCircleQuestion size={18} /><span>Knows game mechanics without revealing hidden forecasts</span></footer>
    </section>
  </div>
}

function FinaleFrame() {
  const technologies = ['React 18', 'TypeScript', 'Vite', 'Canvas 2D', 'Lucide', 'DeepSeek V4 Flash', 'Vitest', 'Vercel Functions']
  return <div className="showcase-frame showcase-frame--finale">
    <div className="showcase-finale-seal"><Landmark size={42} /></div><span>ECONCITY</span><h2>Financial literacy becomes a world you can explore.</h2><p>Accessible enough for a first lesson. Deep enough to show policy interactions across years.</p>
    <div className="showcase-tech"><div><Code2 size={20} /><strong>Technical stack</strong></div>{technologies.map(technology => <span key={technology}>{technology}</span>)}</div>
    <div className="showcase-criteria"><span><Gauge size={17} /> Technical execution</span><span><Users size={17} /> Community impact</span><span><Sparkles size={17} /> Original interaction</span><span><GraduationCap size={17} /> Real economic learning</span></div>
    <a href="/" className="showcase-enter"><Play size={18} fill="currentColor" /> Enter EconCity</a>
  </div>
}

const frameComponents = [OpeningFrame, CityFrame, LearningFrame, DecisionFrame, MemoryFrame, HelperFrame, FinaleFrame]

export function ShowcaseDemo() {
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const chapterIndex = useMemo(() => {
    let cursor = 0
    for (let index = 0; index < chapterDurations.length; index += 1) {
      cursor += chapterDurations[index]
      if (elapsed < cursor) return index
    }
    return chapterDurations.length - 1
  }, [elapsed])
  const Frame = frameComponents[chapterIndex]

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setElapsed(current => {
      const next = Math.min(totalDuration, current + 100)
      if (next >= totalDuration) window.setTimeout(() => setPlaying(false), 0)
      return next
    }), 100)
    return () => window.clearInterval(timer)
  }, [playing])

  const start = () => { setStarted(true); setElapsed(0); setPlaying(true) }
  const restart = () => { setStarted(true); setElapsed(0); setPlaying(true) }
  const chooseChapter = (index: number) => { setStarted(true); setElapsed(chapterStart(index)); setPlaying(true) }
  const toggleFullscreen = () => { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen() }

  if (!started) return <main className="showcase-launch">
    <div className="showcase-launch-world"><ShowcaseCity district="downtown" metrics={improvedMetrics} choices={['transit-bus']} year={3} /></div>
    <section><div className="showcase-launch-brand"><Building2 size={27} /><span>ECONCITY SHOWCASE</span></div><h1>Your 90-second judge demo is ready.</h1><p>No narration required. Press play, enter fullscreen, and record the timed experience.</p><div className="showcase-launch-meta"><span><strong>1:30</strong> runtime</span><span><strong>7</strong> feature chapters</span><span><strong>0</strong> hidden spoilers</span></div><button onClick={start}><Play size={21} fill="currentColor" /> Play showcase</button><a href="/">Return to the full game</a></section>
  </main>

  return <main className="showcase-player">
    <header className="showcase-player-bar"><div className="showcase-player-brand"><Building2 size={21} /><span>ECONCITY</span><b>JUDGE SHOWCASE</b></div><div className="showcase-player-time"><span>{formatTime(elapsed)}</span><i><b style={{ transform: `scaleX(${elapsed / totalDuration})` }} /></i><span>{formatTime(totalDuration - elapsed)}</span></div><div className="showcase-player-actions"><button aria-label={playing ? 'Pause showcase' : 'Play showcase'} onClick={() => setPlaying(current => !current)}>{playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}</button><button aria-label="Restart showcase" onClick={restart}><RefreshCcw size={17} /></button><button aria-label="Enter fullscreen" onClick={toggleFullscreen}><Expand size={17} /></button></div></header>
    <section className="showcase-screen" aria-live="polite"><div className={`showcase-frame-wrap showcase-frame-wrap--${chapters[chapterIndex].id}`} key={chapters[chapterIndex].id}><Frame /></div></section>
    <nav className="showcase-timeline" aria-label="Showcase chapters">{chapters.map((chapter, index) => <button key={chapter.id} className={index === chapterIndex ? 'is-active' : index < chapterIndex ? 'is-complete' : ''} onClick={() => chooseChapter(index)}><span>{String(index + 1).padStart(2, '0')}</span><strong>{chapter.label}</strong><i /></button>)}</nav>
    <div className="showcase-recording-note"><Github size={15} /><span>Tip: record this browser tab at 1080p with system audio off.</span></div>
  </main>
}
