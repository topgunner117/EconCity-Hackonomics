import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight, BookOpenText, BrainCircuit, Building2, ChevronLeft,
  ChevronRight, CloudLightning, Code2, Expand, Gauge, GraduationCap, Landmark,
  LockKeyhole, MessageCircleQuestion, Play, RefreshCcw, ShieldCheck, Sparkles,
  Users, WalletCards,
} from 'lucide-react'
import { departments, scenarios } from '../game/data'
import type { CityEventResult, Metrics } from '../game/types'
import { EconomicText } from './EconomicText'
import { PixelCity } from './PixelCity'
import './showcase.css'

const chapters = [
  { id: 'opening', label: 'The challenge' },
  { id: 'city', label: 'Living city' },
  { id: 'learning', label: 'Learning modes' },
  { id: 'decision', label: 'Decision engine' },
  { id: 'events', label: 'Connected events' },
  { id: 'helper', label: 'Education helper' },
  { id: 'finale', label: 'Why it wins' },
]

const emptyChoices: string[] = []
const launchChoices = ['transit-bus']
const cityChoices = ['transit-bus', 'housing-build']
const learningChoices = ['school-build']
const eventChoices = ['transit-bus', 'flood-resilient']
const helperChoices = ['housing-build', 'transit-bus']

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

function ShowcaseCity({ district, metrics, choices = emptyChoices, event, year = 4 }: { district: 'downtown' | 'riverside' | 'midtown' | 'northview' | 'college' | 'industrial'; metrics: Metrics; choices?: string[]; event?: CityEventResult | null; year?: number }) {
  const previousChoices = useMemo(() => choices.slice(0, -1), [choices])
  return <div className="showcase-city"><PixelCity district={district} metrics={metrics} choices={choices} previousChoices={previousChoices} event={event} year={year} phase="showcase" reducedMotion={false} /></div>
}

function OpeningFrame() {
  return <div className="showcase-frame showcase-frame--world">
    <ShowcaseCity district="downtown" metrics={baseMetrics} year={1} />
    <div className="showcase-copy showcase-copy--opening"><span>HACKONOMICS 2027</span><h1>EconCity turns economics into a living city.</h1></div>
  </div>
}

function CityFrame() {
  return <div className="showcase-frame showcase-frame--world showcase-frame--camera">
    <ShowcaseCity district="riverside" metrics={improvedMetrics} choices={cityChoices} year={3} />
    <div className="showcase-copy showcase-copy--left"><span>THE CITY IS THE FEEDBACK</span><h2>Every decision becomes visible.</h2><p>Residents walk, buses arrive, homes rise, markets react, and districts develop differently over time.</p></div>
  </div>
}

function LearningFrame() {
  return <div className="showcase-frame showcase-frame--learning">
    <div className="showcase-learning-city"><ShowcaseCity district="midtown" metrics={improvedMetrics} choices={learningChoices} year={5} /></div>
    <section className="showcase-learning-panel">
      <div className="showcase-icon"><GraduationCap size={30} /></div><span>UNDERSTANDING MODE</span><h2>Economics meets every learner at the right level.</h2>
      <div className="showcase-mode-list"><div><strong>Guided</strong><p>Everyday language and more budget room.</p></div><div className="is-active"><strong>Civic</strong><p>Core terms and balanced simulation.</p></div><div><strong>Systems</strong><p>Advanced indicators, tighter budgets, and council pressure.</p></div></div>
      <p className="showcase-term-line">Hover a dotted term to learn it: <EconomicText mode="standard">opportunity cost, tax incidence, and externalities</EconomicText></p>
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

function EventFrame() {
  return <div className="showcase-frame showcase-frame--world showcase-frame--storm">
    <ShowcaseCity district="riverside" metrics={stormMetrics} choices={eventChoices} event={stormEvent} year={6} />
    <div className="showcase-event-card"><div><CloudLightning size={25} /><span>UNEXPECTED EVENT</span></div><h2>A storm tests a decision made years earlier.</h2><p>Events interact with budgets, earlier policies, delayed effects, and understanding mode. The outcome is never a disconnected quiz answer.</p><div className="showcase-event-result"><ArrowRight size={18} /><span>The reinforced crossing stays open because the city invested in resilience earlier.</span></div></div>
  </div>
}

function HelperFrame() {
  return <div className="showcase-frame showcase-frame--helper">
    <div className="showcase-helper-world"><ShowcaseCity district="college" metrics={improvedMetrics} choices={helperChoices} year={7} /></div>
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

const frameComponents = [OpeningFrame, CityFrame, LearningFrame, DecisionFrame, EventFrame, HelperFrame, FinaleFrame]

export function ShowcaseDemo() {
  const [started, setStarted] = useState(false)
  const [chapterIndex, setChapterIndex] = useState(0)
  const wheelLock = useRef(false)
  const Frame = frameComponents[chapterIndex]

  const chooseChapter = (index: number) => {
    setStarted(true)
    setChapterIndex(Math.max(0, Math.min(chapters.length - 1, index)))
  }
  const previous = () => chooseChapter(chapterIndex - 1)
  const next = () => chooseChapter(chapterIndex + 1)
  const toggleFullscreen = () => { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen() }

  useEffect(() => {
    if (!started) return
    const handleKey = (event: KeyboardEvent) => {
      if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(event.key)) { event.preventDefault(); setChapterIndex(current => Math.min(chapters.length - 1, current + 1)) }
      if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(event.key)) { event.preventDefault(); setChapterIndex(current => Math.max(0, current - 1)) }
      if (event.key === 'Home') { event.preventDefault(); setChapterIndex(0) }
      if (event.key === 'End') { event.preventDefault(); setChapterIndex(chapters.length - 1) }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [started])

  const handleWheel = (event: React.WheelEvent<HTMLElement>) => {
    if (Math.abs(event.deltaY) < 30 || wheelLock.current) return
    wheelLock.current = true
    setChapterIndex(current => Math.max(0, Math.min(chapters.length - 1, current + (event.deltaY > 0 ? 1 : -1))))
    window.setTimeout(() => { wheelLock.current = false }, 550)
  }

  if (!started) return <main className="showcase-launch">
    <div className="showcase-launch-world"><ShowcaseCity district="downtown" metrics={improvedMetrics} choices={launchChoices} year={3} /></div>
    <section><div className="showcase-launch-brand"><Building2 size={27} /><span>ECONCITY</span></div><h1>EconCity turns economics into a living city.</h1><button onClick={() => chooseChapter(0)}><Play size={21} fill="currentColor" /> Open presentation</button><a href="/">Return to the full game</a></section>
  </main>

  return <main className="showcase-player">
    <header className="showcase-player-bar"><div className="showcase-player-brand"><Building2 size={21} /><span>ECONCITY</span></div><div className="showcase-player-actions"><button aria-label="Previous chapter" disabled={chapterIndex === 0} onClick={previous}><ChevronLeft size={18} /></button><button aria-label="Next chapter" disabled={chapterIndex === chapters.length - 1} onClick={next}><ChevronRight size={18} /></button><button aria-label="Return to first chapter" onClick={() => chooseChapter(0)}><RefreshCcw size={17} /></button><button aria-label="Enter fullscreen" onClick={toggleFullscreen}><Expand size={17} /></button></div></header>
    <section className="showcase-screen" aria-live="polite" onWheel={handleWheel}><div className={`showcase-frame-wrap showcase-frame-wrap--${chapters[chapterIndex].id}`} key={chapters[chapterIndex].id}><Frame /></div></section>
    <nav className="showcase-timeline" aria-label="Presentation chapters">{chapters.map((chapter, index) => <button key={chapter.id} className={index === chapterIndex ? 'is-active' : ''} aria-current={index === chapterIndex ? 'step' : undefined} onClick={() => chooseChapter(index)}><span>{String(index + 1).padStart(2, '0')}</span><strong>{chapter.label}</strong><i /></button>)}</nav>
  </main>
}
