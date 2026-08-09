import { useEffect, useMemo, useRef, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import {
  ArrowRight, BookOpenText, BrainCircuit, Building2, CheckCircle2, ChevronLeft,
  ChevronRight, CloudLightning, Code2, Expand, Gauge, GraduationCap, Landmark,
  LoaderCircle, LockKeyhole, MapPinned, MessageCircleQuestion, Play, RefreshCcw,
  RotateCcw, Send, ShieldCheck, Sparkles, Trophy, Users, WalletCards,
} from 'lucide-react'
import { departments, scenarios } from '../game/data'
import type { CityEventResult, DistrictKey, Metrics, UnderstandingMode } from '../game/types'
import { EconomicText } from './EconomicText'
import { HelperMessageText } from './HelperMessageText'
import { PixelCity } from './PixelCity'
import './showcase.css'

const chapters = [
  { id: 'opening', label: 'The challenge' },
  { id: 'city', label: 'Explore districts' },
  { id: 'learning', label: 'Choose a lens' },
  { id: 'decision', label: 'Make a decision' },
  { id: 'events', label: 'Trigger an event' },
  { id: 'helper', label: 'Ask the helper' },
  { id: 'finale', label: 'Why it wins' },
]

const emptyChoices: string[] = []
const launchChoices = ['transit-bus']
const floodScenario = scenarios[5]
const initialBudgetValues = [4.5, 3.5, 3.5, 4.5, 4, 4]

interface DemoState {
  district: DistrictKey
  mode: UnderstandingMode
  budget: Record<string, number>
  selectedChoiceId: string | null
  committed: boolean
  eventRevealed: boolean
  helperUsed: boolean
}

interface FrameProps {
  demo: DemoState
  setDemo: Dispatch<SetStateAction<DemoState>>
  onAdvance: () => void
  onNavigate: (index: number) => void
}

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

const baseMetrics: Metrics = { treasury: 48, trust: 54, opportunity: 51, wellbeing: 53, sustainability: 49 }
const improvedMetrics: Metrics = { treasury: 44, trust: 63, opportunity: 68, wellbeing: 62, sustainability: 67 }
const stormMetrics: Metrics = { treasury: 39, trust: 58, opportunity: 61, wellbeing: 56, sustainability: 72 }
const stormFailureMetrics: Metrics = { treasury: 33, trust: 46, opportunity: 45, wellbeing: 47, sustainability: 38 }

const successfulStormEvent: CityEventResult = {
  id: 'showcase-storm-success',
  title: 'A powerful storm crosses the watershed',
  label: 'WEATHER ALERT',
  summary: 'Heavy rain tests streets, drainage, bridges, and emergency services.',
  detail: 'Infrastructure, public budgets, and household access are affected together.',
  interaction: 'The reinforced crossing remains open because the city invested in resilience.',
  visual: 'storm',
  effects: {},
  indicatorEffects: {},
}

const failedStormEvent: CityEventResult = {
  ...successfulStormEvent,
  id: 'showcase-storm-failure',
  interaction: 'The repaired crossing closes again because the original flood risk remained in place.',
}

const districtDemos: Array<{ id: DistrictKey; name: string; prompt: string; choices: string[]; metrics: Metrics }> = [
  { id: 'riverside', name: 'Riverside', prompt: 'Working waterfront where transit access and flood risk shape household opportunity.', choices: ['transit-bus', 'flood-resilient'], metrics: improvedMetrics },
  { id: 'midtown', name: 'Midtown', prompt: 'A mixed neighborhood where school capacity and service access affect families.', choices: ['school-build'], metrics: { ...improvedMetrics, wellbeing: 68 } },
  { id: 'college', name: 'College Hill', prompt: 'A rental market where housing supply, students, and local businesses compete for space.', choices: ['housing-build', 'transit-bus'], metrics: { ...improvedMetrics, opportunity: 72 } },
]

const modeDetails: Array<{ id: UnderstandingMode; name: string; copy: string; effect: string }> = [
  { id: 'guided', name: 'Guided', copy: 'Everyday language and more budget room.', effect: '$26M budget · Direct explanations' },
  { id: 'standard', name: 'Civic', copy: 'Core terms and balanced simulation.', effect: '$24M budget · Core indicators' },
  { id: 'complex', name: 'Systems', copy: 'Advanced variables and council pressure.', effect: '$23M budget · Compound shocks' },
]

function createDemoState(): DemoState {
  return {
    district: 'riverside',
    mode: 'standard',
    budget: Object.fromEntries(departments.map((department, index) => [department.id, initialBudgetValues[index]])),
    selectedChoiceId: null,
    committed: false,
    eventRevealed: false,
    helperUsed: false,
  }
}

function selectedPolicy(demo: DemoState) {
  return floodScenario.choices.find(choice => choice.id === demo.selectedChoiceId)
}

function questStates(demo: DemoState) {
  return [demo.district !== 'riverside', demo.mode !== 'standard', demo.committed, demo.eventRevealed, demo.helperUsed]
}

function ShowcaseCity({ district, metrics, choices = emptyChoices, event, year = 4 }: { district: DistrictKey; metrics: Metrics; choices?: string[]; event?: CityEventResult | null; year?: number }) {
  const previousChoices = useMemo(() => choices.slice(0, -1), [choices])
  return <div className="showcase-city"><PixelCity district={district} metrics={metrics} choices={choices} previousChoices={previousChoices} event={event} year={year} phase="showcase" reducedMotion={false} /></div>
}

function OpeningFrame({ onAdvance }: FrameProps) {
  return <div className="showcase-frame showcase-frame--world">
    <ShowcaseCity district="downtown" metrics={baseMetrics} year={1} />
    <div className="showcase-copy showcase-copy--opening"><span>HACKONOMICS 2027</span><h1>EconCity turns economics into a living city.</h1><button className="showcase-frame-action" onClick={onAdvance}>Start the civic lab <ArrowRight size={18} /></button></div>
  </div>
}

function CityFrame({ demo, setDemo }: FrameProps) {
  const selected = districtDemos.find(item => item.id === demo.district) ?? districtDemos[0]
  const completed = demo.district !== 'riverside'
  return <div className="showcase-frame showcase-frame--world showcase-frame--camera">
    <ShowcaseCity district={selected.id} metrics={selected.metrics} choices={selected.choices} year={3} />
    <div className="showcase-copy showcase-copy--left"><span>THE CITY IS THE FEEDBACK</span><h2>Click a district. Watch the world respond.</h2><p>{selected.prompt}</p></div>
    <section className="showcase-district-picker" aria-label="Explore showcase districts"><header><MapPinned size={20} /><div><strong>Field mission</strong><span>Compare two neighborhoods</span></div>{completed && <CheckCircle2 size={20} />}</header><div role="tablist" aria-label="Showcase districts">{districtDemos.map(district => <button key={district.id} role="tab" aria-selected={selected.id === district.id} className={selected.id === district.id ? 'is-active' : ''} onClick={() => setDemo(current => ({ ...current, district: district.id }))}>{district.name}</button>)}</div><small>{completed ? 'Quest complete: you changed the city viewpoint.' : 'Choose another district to complete this quest.'}</small></section>
  </div>
}

function LearningFrame({ demo, setDemo }: FrameProps) {
  const active = modeDetails.find(mode => mode.id === demo.mode)!
  const completed = demo.mode !== 'standard'
  return <div className="showcase-frame showcase-frame--learning">
    <div className="showcase-learning-city"><ShowcaseCity district="midtown" metrics={improvedMetrics} choices={['school-build']} year={5} /></div>
    <section className="showcase-learning-panel">
      <div className="showcase-icon"><GraduationCap size={30} /></div><span>UNDERSTANDING MODE</span><h2>Change the game’s teaching lens.</h2>
      <div className="showcase-mode-list" role="radiogroup" aria-label="Understanding mode">{modeDetails.map(mode => <button role="radio" aria-checked={demo.mode === mode.id} className={demo.mode === mode.id ? 'is-active' : ''} key={mode.id} onClick={() => setDemo(current => ({ ...current, mode: mode.id }))}><strong>{mode.name}</strong><span>{mode.copy}</span></button>)}</div>
      <div className="showcase-mode-effect"><WalletCards size={17} /><strong>{active.effect}</strong>{completed && <CheckCircle2 size={17} />}</div>
      <p className="showcase-term-line">Hover a dotted term to learn it: <EconomicText mode={demo.mode}>opportunity cost, tax incidence, and externalities</EconomicText></p>
    </section>
  </div>
}

function DecisionFrame({ demo, setDemo, onAdvance }: FrameProps) {
  const total = Object.values(demo.budget).reduce((sum, value) => sum + value, 0)
  const remaining = 24 - total
  const choice = selectedPolicy(demo)
  const canCommit = Boolean(choice) && remaining >= 0
  const updateBudget = (id: string, value: number) => setDemo(current => ({ ...current, committed: false, eventRevealed: false, budget: { ...current.budget, [id]: value } }))
  return <div className="showcase-frame showcase-frame--decision">
    <header><div><span>PLAYABLE DECISION</span><h2>Balance the budget, then choose.</h2></div><div className="showcase-hidden"><LockKeyhole size={18} /> Outcomes stay hidden until commitment</div></header>
    <div className="showcase-decision-body">
      <section className="showcase-budget"><div className="showcase-budget-heading"><WalletCards size={21} /><strong>Annual public budget</strong><span className={remaining < 0 ? 'is-over' : ''}>{remaining >= 0 ? `$${remaining.toFixed(1)}M left` : `$${Math.abs(remaining).toFixed(1)}M over`}</span></div>{departments.map(department => <label className="showcase-budget-row" key={department.id}><span>{department.label}</span><input aria-label={`${department.label} showcase budget`} type="range" min="1" max="7" step="0.5" disabled={demo.committed} value={demo.budget[department.id]} onChange={event => updateBudget(department.id, Number(event.target.value))} /><strong>${demo.budget[department.id].toFixed(1)}M</strong></label>)}</section>
      <section className="showcase-policy"><span>{floodScenario.question.toUpperCase()}</span>{floodScenario.choices.map(policy => <button className={demo.selectedChoiceId === policy.id ? 'is-selected' : ''} aria-pressed={demo.selectedChoiceId === policy.id} disabled={demo.committed} key={policy.id} onClick={() => setDemo(current => ({ ...current, selectedChoiceId: policy.id, committed: false, eventRevealed: false }))}><strong>{policy.title}</strong><small>{policy.summary}</small><span><b>Funding</b>{policy.funding}</span><span><b>Uncertainty</b>{policy.uncertainty}</span></button>)}</section>
    </div>
    <footer>{demo.committed && choice ? <div className="showcase-decision-reveal"><div><CheckCircle2 size={22} /><span><strong>Decision recorded: {choice.shortTitle}</strong><small>{choice.why}</small></span></div><div className="showcase-reveal-metrics">{Object.entries(choice.effects).slice(0, 4).map(([key, value]) => <span key={key}>{key}<b>{Number(value) > 0 ? '+' : ''}{value}</b></span>)}</div><div className="showcase-reveal-actions"><button onClick={() => setDemo(current => ({ ...current, committed: false, eventRevealed: false }))}><RotateCcw size={16} /> Try another</button><button className="showcase-commit" onClick={onAdvance}>Test it in the city <ArrowRight size={17} /></button></div></div> : <><div className="showcase-decision-instruction"><BookOpenText size={19} /><p>Adjust a department, select a bridge policy, then commit to reveal its immediate effects.</p></div><button className="showcase-commit" disabled={!canCommit} onClick={() => setDemo(current => ({ ...current, committed: true, eventRevealed: false }))}><LockKeyhole size={17} /> Commit policy</button></>}</footer>
  </div>
}

function EventFrame({ demo, setDemo, onNavigate }: FrameProps) {
  const choice = selectedPolicy(demo)
  const resilient = choice?.id === 'flood-resilient'
  const event = demo.eventRevealed ? resilient ? successfulStormEvent : failedStormEvent : null
  const metrics = demo.eventRevealed ? resilient ? stormMetrics : stormFailureMetrics : improvedMetrics
  const choices = choice ? [choice.id] : emptyChoices
  return <div className="showcase-frame showcase-frame--world showcase-frame--storm">
    <ShowcaseCity district="riverside" metrics={metrics} choices={choices} event={event} year={6} />
    <div className="showcase-event-card">{!demo.committed || !choice ? <><div><LockKeyhole size={25} /><span>POLICY REQUIRED</span></div><h2>Commit a bridge decision first.</h2><p>The event needs a stored choice so the city can respond to what you did earlier.</p><button className="showcase-frame-action" onClick={() => onNavigate(3)}>Return to the decision <ArrowRight size={18} /></button></> : !demo.eventRevealed ? <><div><BrainCircuit size={25} /><span>CITY MEMORY ARMED</span></div><h2>Your policy is now part of the simulation.</h2><p>You chose <strong>{choice.shortTitle}</strong>. Trigger a connected event to see how the same shock produces a different city outcome.</p><button className="showcase-event-trigger" onClick={() => setDemo(current => ({ ...current, eventRevealed: true }))}><CloudLightning size={19} /> Trigger unexpected storm</button></> : <><div><CloudLightning size={25} /><span>UNEXPECTED EVENT</span><CheckCircle2 size={20} /></div><h2>{resilient ? 'The reinforced crossing holds.' : 'The repaired crossing closes again.'}</h2><p>{event?.summary}</p><div className={`showcase-event-result ${resilient ? 'is-positive' : 'is-warning'}`}><ArrowRight size={18} /><span>{event?.interaction}</span></div><button className="showcase-event-trigger" onClick={() => setDemo(current => ({ ...current, eventRevealed: false }))}><RotateCcw size={17} /> Replay the event</button></>}</div>
  </div>
}

function HelperFrame({ demo, setDemo }: FrameProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: 'assistant', content: 'Ask me about the policy, the storm, or an economic term. I will explain the system without giving away hidden forecasts.' }])
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const choice = selectedPolicy(demo)
  const prompts = demo.eventRevealed ? ['Why did the storm outcome change?', 'Explain resilience'] : ['Compare the bridge choices', 'Explain opportunity cost']
  const cityChoices = useMemo(() => choice ? [choice.id] : ['housing-build'], [choice])

  const context = useMemo(() => ({
    mode: demo.mode,
    year: 6,
    maxYears: 8,
    phase: demo.eventRevealed ? 'outcome' : 'decision',
    district: 'Riverside',
    budget: demo.budget,
    budgetRemaining: 24 - Object.values(demo.budget).reduce((sum, value) => sum + value, 0),
    annualBudget: 24,
    metrics: demo.eventRevealed ? choice?.id === 'flood-resilient' ? stormMetrics : stormFailureMetrics : improvedMetrics,
    selectedChoice: choice?.title ?? null,
    councilPriority: null,
    previousDecisions: choice ? [choice.shortTitle] : [],
    previousEvents: demo.eventRevealed ? ['A powerful storm crosses the watershed'] : [],
    revealedOutcome: demo.eventRevealed ? choice?.id === 'flood-resilient' ? successfulStormEvent.interaction : failedStormEvent.interaction : null,
    scenario: {
      title: floodScenario.title,
      briefing: floodScenario.briefing,
      question: floodScenario.question,
      concepts: floodScenario.concepts,
      choices: floodScenario.choices.map(policy => ({ title: policy.title, summary: policy.summary, cost: policy.cost, funding: policy.funding, uncertainty: policy.uncertainty, affected: policy.affected, evidence: policy.evidence, concepts: policy.concepts })),
    },
  }), [choice, demo])

  async function ask(question = draft) {
    const cleanQuestion = question.trim()
    if (!cleanQuestion || loading) return
    const nextMessages = [...messages, { role: 'user' as const, content: cleanQuestion }]
    setMessages(nextMessages)
    setDraft('')
    setError('')
    setLoading(true)
    try {
      const response = await fetch('/api/econ-helper', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: nextMessages.slice(-8), context }) })
      const data = await response.json() as { message?: string; error?: string }
      if (!response.ok || !data.message) throw new Error(data.error || 'The helper could not answer right now.')
      setMessages(current => [...current, { role: 'assistant', content: data.message! }])
      setDemo(current => ({ ...current, helperUsed: true }))
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The helper could not answer right now.')
    } finally {
      setLoading(false)
    }
  }

  return <div className="showcase-frame showcase-frame--helper">
    <div className="showcase-helper-world"><ShowcaseCity district="college" metrics={demo.eventRevealed ? stormMetrics : improvedMetrics} choices={cityChoices} year={7} /></div>
    <section className="showcase-helper-panel">
      <header><div><GraduationCap size={25} /></div><span><strong>EconEducation Helper</strong><small>Live game-aware coaching</small></span>{demo.helperUsed ? <CheckCircle2 size={20} /> : <ShieldCheck size={19} />}</header>
      <div className="showcase-helper-context"><BrainCircuit size={16} /> Year 6 · Riverside · {demo.eventRevealed ? 'revealed outcome' : 'policy decision'}</div>
      <div className="showcase-helper-chat" aria-live="polite">{messages.slice(-4).map((message, index) => <div className={message.role === 'assistant' ? 'is-helper' : 'is-player'} key={`${message.role}-${index}`}><span>{message.role === 'assistant' ? 'HELPER' : 'PLAYER'}</span><HelperMessageText content={message.content} /></div>)}{loading && <div className="showcase-helper-loading"><LoaderCircle size={16} /> Reading the city state...</div>}</div>
      {messages.length === 1 && <div className="showcase-helper-prompts">{prompts.map(prompt => <button key={prompt} onClick={() => void ask(prompt)}>{prompt}</button>)}</div>}
      {error && <p className="showcase-helper-error" role="alert">{error}</p>}
      <form className="showcase-helper-form" onSubmit={event => { event.preventDefault(); void ask() }}><label htmlFor="showcase-helper-input">Ask about this city</label><div><input id="showcase-helper-input" value={draft} maxLength={700} placeholder="Why did this outcome happen?" onChange={event => setDraft(event.target.value)} /><button aria-label="Send helper question" disabled={!draft.trim() || loading}><Send size={17} /></button></div></form>
      <footer><MessageCircleQuestion size={18} /><span>Explains mechanics without revealing future outcomes</span></footer>
    </section>
  </div>
}

function FinaleFrame({ demo }: FrameProps) {
  const completed = questStates(demo).filter(Boolean).length
  const technologies = ['React 18', 'TypeScript', 'Vite', 'Canvas 2D', 'Lucide', 'DeepSeek V4 Flash', 'Vitest', 'Vercel Functions']
  return <div className="showcase-frame showcase-frame--finale">
    <div className={`showcase-finale-seal ${completed === 5 ? 'is-complete' : ''}`}>{completed === 5 ? <Trophy size={42} /> : <Landmark size={42} />}</div><span>ECONCITY</span><h2>{completed === 5 ? 'Five civic quests completed.' : `${completed} of 5 civic quests completed.`}</h2><p>Financial literacy becomes a world you can explore, test, and question.</p>
    <div className="showcase-tech"><div><Code2 size={20} /><strong>Technical stack</strong></div>{technologies.map(technology => <span key={technology}>{technology}</span>)}</div>
    <div className="showcase-criteria"><span><Gauge size={17} /> Technical execution</span><span><Users size={17} /> Community impact</span><span><Sparkles size={17} /> Original interaction</span><span><GraduationCap size={17} /> Real economic learning</span></div>
    <a href="/" className="showcase-enter"><Play size={18} fill="currentColor" /> Enter the full game</a>
  </div>
}

const frameComponents = [OpeningFrame, CityFrame, LearningFrame, DecisionFrame, EventFrame, HelperFrame, FinaleFrame]

export function ShowcaseDemo() {
  const [started, setStarted] = useState(false)
  const [chapterIndex, setChapterIndex] = useState(0)
  const [demo, setDemo] = useState<DemoState>(() => createDemoState())
  const wheelLock = useRef(false)
  const Frame = frameComponents[chapterIndex]
  const completedQuests = questStates(demo).filter(Boolean).length
  const chapterComplete = [true, demo.district !== 'riverside', demo.mode !== 'standard', demo.committed, demo.eventRevealed, demo.helperUsed, completedQuests === 5]

  const chooseChapter = (index: number) => {
    setStarted(true)
    setChapterIndex(Math.max(0, Math.min(chapters.length - 1, index)))
  }
  const previous = () => chooseChapter(chapterIndex - 1)
  const next = () => chooseChapter(chapterIndex + 1)
  const restart = () => { setDemo(createDemoState()); chooseChapter(0) }
  const toggleFullscreen = () => { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen() }

  useEffect(() => {
    if (!started) return
    const handleKey = (event: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((event.target as HTMLElement)?.tagName)) return
      if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(event.key)) { event.preventDefault(); setChapterIndex(current => Math.min(chapters.length - 1, current + 1)) }
      if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(event.key)) { event.preventDefault(); setChapterIndex(current => Math.max(0, current - 1)) }
      if (event.key === 'Home') { event.preventDefault(); setChapterIndex(0) }
      if (event.key === 'End') { event.preventDefault(); setChapterIndex(chapters.length - 1) }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [started])

  const handleWheel = (event: React.WheelEvent<HTMLElement>) => {
    if (Math.abs(event.deltaY) < 30 || wheelLock.current || (event.target as HTMLElement).closest('input, .showcase-helper-chat')) return
    wheelLock.current = true
    setChapterIndex(current => Math.max(0, Math.min(chapters.length - 1, current + (event.deltaY > 0 ? 1 : -1))))
    window.setTimeout(() => { wheelLock.current = false }, 550)
  }

  if (!started) return <main className="showcase-launch">
    <div className="showcase-launch-world"><ShowcaseCity district="downtown" metrics={improvedMetrics} choices={launchChoices} year={3} /></div>
    <section><div className="showcase-launch-brand"><Building2 size={27} /><span>ECONCITY</span></div><h1>EconCity turns economics into a living city.</h1><button onClick={() => chooseChapter(0)}><Play size={21} fill="currentColor" /> Enter playable demo</button><a href="/">Return to the full game</a></section>
  </main>

  return <main className="showcase-player">
    <header className="showcase-player-bar"><div className="showcase-player-brand"><Building2 size={21} /><span>ECONCITY</span></div><div className="showcase-quest-meter"><Sparkles size={16} /><span>Civic quests</span><strong>{completedQuests} / 5</strong><i><b style={{ transform: `scaleX(${completedQuests / 5})` }} /></i></div><div className="showcase-player-actions"><button aria-label="Previous chapter" disabled={chapterIndex === 0} onClick={previous}><ChevronLeft size={18} /></button><button aria-label="Next chapter" disabled={chapterIndex === chapters.length - 1} onClick={next}><ChevronRight size={18} /></button><button aria-label="Reset playable demo" onClick={restart}><RefreshCcw size={17} /></button><button aria-label="Enter fullscreen" onClick={toggleFullscreen}><Expand size={17} /></button></div></header>
    <section className="showcase-screen" aria-live="polite" onWheel={handleWheel}><div className={`showcase-frame-wrap showcase-frame-wrap--${chapters[chapterIndex].id}`} key={chapters[chapterIndex].id}><Frame demo={demo} setDemo={setDemo} onAdvance={next} onNavigate={chooseChapter} /></div></section>
    <nav className="showcase-timeline" aria-label="Playable demo chapters">{chapters.map((chapter, index) => <button key={chapter.id} className={`${index === chapterIndex ? 'is-active' : ''} ${chapterComplete[index] ? 'is-complete' : ''}`} aria-current={index === chapterIndex ? 'step' : undefined} onClick={() => chooseChapter(index)}><span>{chapterComplete[index] ? '✓' : String(index + 1).padStart(2, '0')}</span><strong>{chapter.label}</strong><i /></button>)}</nav>
  </main>
}
