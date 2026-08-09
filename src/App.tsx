import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight, BookOpen, Building2, ChevronRight, CircleHelp, Landmark, Lightbulb, LockKeyhole,
  BarChart3, BriefcaseBusiness, Eye, GraduationCap, House, Leaf, RotateCcw, Settings2, Sparkles,
  Route, Users, Volume2, VolumeX, WalletCards, X,
} from 'lucide-react'
import { EconomicText, glossarySize } from './components/EconomicText'
import { EconEducationHelper } from './components/EconEducationHelper'
import { GameTutorial } from './components/GameTutorial'
import { PixelCity } from './components/PixelCity'
import { departments, districts, scenarios } from './game/data'
import { annualBudgetForMode, budgetRemaining, budgetTotal, initialState, legacyTitle, metricLabel, resolveTurn, updateBudget } from './game/engine'
import type { CouncilPriority, DistrictKey, EconomicIndicators, GameState, MetricKey, PolicyChoice, UnderstandingMode } from './game/types'

const SAVE_KEY = 'econcity-campaign-v2'
const PREF_KEY = 'econcity-understanding-mode'
const metricOrder: MetricKey[] = ['treasury', 'trust', 'opportunity', 'wellbeing', 'sustainability']
const predictionOptions = ['More opportunity', 'More household pressure', 'A stronger city budget', 'Better everyday life', 'A future problem', 'I am not sure yet']

function money(value: number) {
  return `$${value.toFixed(1)}M`
}

function signed(value: number) {
  return `${value > 0 ? '+' : ''}${Math.round(value)}`
}

function currentScenario(state: GameState) {
  return scenarios[Math.min(state.scenarioIndex, scenarios.length - 1)]
}

const modes: { id: UnderstandingMode; name: string; level: string; description: string; detail: string; icon: typeof Eye }[] = [
  { id: 'guided', name: 'Guided understanding', level: 'Clear and supported', description: 'Everyday language, a little more budget room, and direct explanations after every shock.', detail: 'Best if economic policy is new to you.', icon: GraduationCap },
  { id: 'standard', name: 'Civic understanding', level: 'Balanced simulation', description: 'Core economic terms, standard budget pressure, and connected policy consequences.', detail: 'The intended first campaign.', icon: Building2 },
  { id: 'complex', name: 'Systems understanding', level: 'Hard and interconnected', description: 'Tighter budgets, advanced variables, council pressure, compound shocks, and technical language.', detail: 'Best for judges and experienced players.', icon: BarChart3 },
]

const complexIndicatorLabels: Record<keyof EconomicIndicators, string> = {
  unemployment: 'Unemployment', pricePressure: 'Price pressure', debtLoad: 'Debt load', rentPressure: 'Rent pressure', emissions: 'Emissions index',
}

function modeMetricLabel(key: MetricKey, mode: UnderstandingMode | null) {
  if (mode === 'guided') return ({ treasury: 'City funds', trust: 'Community confidence', opportunity: 'Access to opportunity', wellbeing: 'Everyday life', sustainability: 'Future readiness' })[key]
  if (mode === 'complex') return ({ treasury: 'Fiscal capacity', trust: 'Institutional trust', opportunity: 'Labor access', wellbeing: 'Social welfare', sustainability: 'System resilience' })[key]
  return metricLabel(key)
}

function indicatorValue(key: keyof EconomicIndicators, value: number) {
  if (key === 'unemployment' || key === 'pricePressure') return `${value.toFixed(1)}%`
  return `${Math.round(value)}`
}

function MetricRail({ state, onHome, onTutorial }: { state: GameState; onHome: () => void; onTutorial?: () => void }) {
  const metricIcons: Record<MetricKey, string> = { treasury: '▣', trust: '●', opportunity: '↗', wellbeing: '✚', sustainability: '♧' }
  return <header className={`metric-rail ${state.phase === 'outcome' ? 'metric-rail--outcome' : ''}`}>
    <button className="brand-lockup" type="button" aria-label="Return home and choose difficulty" title="Return home" onClick={onHome}><Building2 size={22} aria-hidden="true" /><span>ECONCITY</span></button>
    <div className="year-lockup"><span>TERM</span><strong>{state.year} / {state.maxYears}</strong></div>
    <div className="metric-list" aria-label="City indicators">
      {metricOrder.map(key => <div className="metric-chip" key={key}>
        <span className={`metric-glyph metric-glyph--${key}`} aria-hidden="true">{metricIcons[key]}</span>
        <span className="metric-copy"><small>{modeMetricLabel(key, state.mode)}</small><strong>{key === 'treasury' ? money(state.metrics[key] / 2) : `${state.metrics[key]}%`}</strong></span>
      </div>)}
    </div>
    <div className="rail-actions">
      {onTutorial && <button className="icon-button" aria-label="Start animated tutorial" title="Start animated tutorial" onClick={onTutorial}><Route size={19} /></button>}
      <button className="icon-button" aria-label={state.muted ? 'Turn sound on' : 'Mute sound'} onClick={() => window.dispatchEvent(new Event('econcity:mute'))}>{state.muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
      <button className="icon-button" aria-label="Open guide" onClick={() => window.dispatchEvent(new Event('econcity:guide'))}><CircleHelp size={19} /></button>
    </div>
  </header>
}

function AdvancedIndicatorStrip({ state }: { state: GameState }) {
  if (state.mode !== 'complex') return null
  return <section className="advanced-strip" aria-label="Advanced economic variables">
    <span className="advanced-strip-title"><BarChart3 size={15} /> Systems lens</span>
    {(Object.entries(state.indicators) as [keyof EconomicIndicators, number][]).map(([key, value]) => <div key={key}><span>{complexIndicatorLabels[key]}</span><strong>{indicatorValue(key, value)}</strong></div>)}
  </section>
}

function DistrictStrip({ state, onSelect }: { state: GameState; onSelect: (id: DistrictKey) => void }) {
  return <nav className="district-strip" aria-label="City districts">
    {districts.map((district, index) => <button key={district.id} className={`district-tab ${state.selectedDistrict === district.id ? 'is-active' : ''}`} onClick={() => onSelect(district.id)}>
      <span className="district-number">{index + 1}</span><span><strong>{district.name}</strong><small>{district.subtitle}</small></span>
    </button>)}
  </nav>
}

const councilVoices: { id: CouncilPriority; name: string; role: string; icon: typeof Users; request: (district: string) => string }[] = [
  { id: 'households', name: 'Neighborhood Coalition', role: 'Residents and service groups', icon: House, request: district => `Protect daily life in ${district} and show who carries the cost.` },
  { id: 'enterprise', name: 'Employers Council', role: 'Small businesses and major employers', icon: BriefcaseBusiness, request: () => 'Keep implementation practical and preserve access to jobs and commerce.' },
  { id: 'future', name: 'Future Generations Committee', role: 'Youth and resilience advocates', icon: Leaf, request: () => 'Do not solve this year by quietly creating a larger risk later.' },
]

function ExplorePanel({ state, setState, onBudget }: { state: GameState; setState: (next: GameState) => void; onBudget: () => void }) {
  const district = districts.find(item => item.id === state.selectedDistrict)!
  const scenario = currentScenario(state)
  const councilRequired = state.mode === 'complex'
  return <section className="workbench explore-panel" aria-labelledby="briefing-title">
    <div className="workbench-heading">
      <div><span className="section-kicker">YEAR {state.year} BRIEFING</span><h1 id="briefing-title">{scenario.title}</h1><EconomicText as="p" mode={state.mode}>{scenario.briefing}</EconomicText></div>
      <div className="scenario-location"><span>Decision location</span><strong>{districts.find(item => item.id === scenario.location)?.name}</strong></div>
    </div>
    <div className="explore-columns">
      <div className="evidence-ledger">
        <div className="ledger-title"><BookOpen size={19} /><span>What you can verify</span></div>
        <ul>{district.facts.map(fact => <li key={fact}><EconomicText mode={state.mode}>{fact}</EconomicText></li>)}</ul>
        <p className="local-concern"><span>LOCAL CONCERN</span><EconomicText mode={state.mode}>{district.concern}</EconomicText></p>
      </div>
      <article className="resident-note">
        <div className="resident-avatar" aria-hidden="true">{district.residents[0].name.split(' ').map(part => part[0]).join('')}</div>
        <div><span>{district.residents[0].name} · {district.residents[0].role}</span><blockquote>“<EconomicText mode={state.mode}>{district.residents[0].quote}</EconomicText>”</blockquote></div>
      </article>
      <div className="mission-box">
        <span className="section-kicker">YOUR TASK</span><p><EconomicText mode={state.mode}>{scenario.question}</EconomicText></p><small>Gather facts, then set this year’s budget. EconCity will not show you what each choice will do.</small>
        <button className="primary-button" disabled={councilRequired && !state.councilPriority} onClick={onBudget}>Set the annual budget <ArrowRight size={18} /></button>
        {councilRequired && !state.councilPriority && <small className="council-required">Hear one council delegation before continuing.</small>}
      </div>
    </div>
    {councilRequired && <section className="council-pressure" aria-labelledby="council-title">
      <div className="council-intro"><Users size={24} /><div><span className="section-kicker">COUNCIL PRESSURE</span><h2 id="council-title">Who gets the floor before the vote?</h2><p>You cannot satisfy every coalition. Choose which testimony receives formal priority. The outcome remains hidden.</p></div></div>
      <div className="council-voices">{councilVoices.map(voice => { const Icon = voice.icon; const selected = state.councilPriority === voice.id; return <button key={voice.id} className={selected ? 'is-selected' : ''} aria-pressed={selected} onClick={() => setState({ ...state, councilPriority: voice.id })}><Icon size={19} /><span><strong>{voice.name}</strong><small>{voice.role}</small><em>{voice.request(district.name)}</em></span><span className="council-choice">{selected ? 'Testimony prioritized' : 'Hear this group'}</span></button> })}</div>
    </section>}
  </section>
}

function BudgetPanel({ state, setState }: { state: GameState; setState: (next: GameState) => void }) {
  const annualBudget = annualBudgetForMode(state.mode)
  const remaining = budgetRemaining(state.budget, annualBudget)
  const total = budgetTotal(state.budget)
  const valid = remaining >= 0
  return <section className="workbench budget-panel" aria-labelledby="budget-title">
    <div className="workbench-heading compact"><div><span className="section-kicker">YEAR {state.year} BUDGET</span><h1 id="budget-title">{state.mode === 'complex' ? 'Allocate fiscal capacity' : 'Fund what matters'}</h1><EconomicText as="p" mode={state.mode}>{state.mode === 'guided' ? 'Move funding between six city services. You have a little extra room while you learn how the trade-offs work.' : state.mode === 'complex' ? 'Allocate operating capacity across six departments. Every marginal local cost competes with debt service and reserve liquidity.' : 'Set six departmental budgets. The city must live within its annual allocation.'}</EconomicText></div><div className={`budget-total ${valid ? 'is-valid' : 'is-over'}`}><span>Available</span><strong>{money(annualBudget)}</strong><small>{valid ? `${money(remaining)} still unallocated` : `${money(Math.abs(remaining))} over budget`}</small></div></div>
    <div className="budget-rows">
      {departments.map(department => {
        const value = state.budget[department.id]
        return <div className="budget-row" key={department.id}>
          <div className="department-name"><span style={{ background: department.color }}>{department.icon}</span><div><strong>{department.label}</strong><small>{department.description}</small></div></div>
          <div className="budget-controls">
            <button aria-label={`Decrease ${department.label} budget`} onClick={() => setState({ ...state, budget: updateBudget(state.budget, department.id, value - .5) })}>−</button>
            <input aria-label={`${department.label} budget`} type="range" min="1" max="7" step="0.5" value={value} onChange={event => setState({ ...state, budget: updateBudget(state.budget, department.id, Number(event.target.value)) })} />
            <button aria-label={`Increase ${department.label} budget`} onClick={() => setState({ ...state, budget: updateBudget(state.budget, department.id, value + .5) })}>+</button>
            <output>{money(value)}</output>
          </div>
        </div>
      })}
    </div>
    <div className="workbench-footer"><span>Allocated: <strong>{money(total)}</strong></span><button className="secondary-button" onClick={() => setState({ ...state, phase: 'explore' })}>Review evidence</button><button className="primary-button" disabled={!valid} onClick={() => setState({ ...state, phase: 'decision' })}>Open policy decision <ArrowRight size={18} /></button></div>
  </section>
}

function ChoiceCard({ choice, selected, onSelect, mode }: { choice: PolicyChoice; selected: boolean; onSelect: () => void; mode: UnderstandingMode | null }) {
  return <article className={`choice-card ${selected ? 'is-selected' : ''}`}>
    <span className="choice-cost">{choice.cost > 0 ? money(choice.cost) : 'No new cost'}</span><h2>{choice.title}</h2><p><EconomicText mode={mode}>{choice.summary}</EconomicText></p>
    <dl><div><dt>Funding</dt><dd><EconomicText mode={mode}>{choice.funding}</EconomicText></dd></div><div><dt>Affected</dt><dd>{choice.affected}</dd></div><div><dt>Uncertainty</dt><dd>{choice.uncertainty}</dd></div></dl>
    <button className="choice-select" onClick={onSelect} aria-pressed={selected}>{selected ? 'Selected' : 'Choose this approach'} <ChevronRight size={16} /></button>
  </article>
}

function DecisionPanel({ state, setState }: { state: GameState; setState: (next: GameState) => void }) {
  const scenario = currentScenario(state)
  return <section className="workbench decision-panel" aria-labelledby="decision-title">
    <div className="decision-heading"><div><span className="section-kicker">POLICY DECISION</span><h1 id="decision-title"><EconomicText mode={state.mode}>{scenario.question}</EconomicText></h1><p>There are no forecast arrows here. Use the facts, then commit to the trade-off you think serves EconCity best.</p></div><div className="concept-tags">{scenario.concepts.map(concept => <span key={concept}><EconomicText mode={state.mode}>{concept}</EconomicText></span>)}</div></div>
    <div className="choice-grid">{scenario.choices.map(choice => <ChoiceCard key={choice.id} choice={choice} mode={state.mode} selected={state.selectedChoiceId === choice.id} onSelect={() => setState({ ...state, selectedChoiceId: choice.id })} />)}</div>
    <div className="evidence-ribbon"><Lightbulb size={18} /><span>Evidence to weigh:</span>{scenario.choices.flatMap(choice => choice.evidence).slice(0, 3).map(item => <small key={item}><EconomicText mode={state.mode}>{item}</EconomicText></small>)}</div>
    <div className="workbench-footer"><button className="secondary-button" onClick={() => setState({ ...state, phase: 'budget' })}>Revise budget</button><button className="primary-button" disabled={!state.selectedChoiceId} onClick={() => setState({ ...state, phase: 'prediction' })}>Record your expectation <ArrowRight size={18} /></button></div>
  </section>
}

function PredictionPanel({ state, setState, commit }: { state: GameState; setState: (next: GameState) => void; commit: () => void }) {
  const choice = currentScenario(state).choices.find(item => item.id === state.selectedChoiceId)!
  return <section className="workbench prediction-panel" aria-labelledby="prediction-title">
    <div className="prediction-lead"><LockKeyhole size={27} /><div><span className="section-kicker">PREDICTION JOURNAL</span><h1 id="prediction-title">What do you expect to happen?</h1><p>You selected <strong>{choice.title}</strong>. This will not change the outcome. It gives you something honest to compare with the city’s response.</p></div></div>
    <div className="prediction-options" role="group" aria-label="Expected outcome">
      {predictionOptions.map(option => <button key={option} className={state.prediction === option ? 'is-selected' : ''} onClick={() => setState({ ...state, prediction: option })}>{option}</button>)}
    </div>
    <div className="workbench-footer"><button className="secondary-button" onClick={() => setState({ ...state, phase: 'decision' })}>Reconsider choice</button><button className="primary-button" disabled={!state.prediction} onClick={commit}>Seal this year’s decision <LockKeyhole size={17} /></button></div>
  </section>
}

function OutcomePanel({ state, onLesson }: { state: GameState; onLesson: () => void }) {
  const result = state.currentResult!
  const chosen = state.choices.at(-1)
  const choice = scenarios[state.year - 2]?.choices.find(item => item.id === chosen)
  return <section className="workbench outcome-panel" aria-labelledby="outcome-title">
    <div className="newspaper-strip"><span>THE ECONCITY LEDGER</span><span>YEAR {state.year - 1} RECAP</span></div>
    <div className="outcome-content"><div><span className="section-kicker">WHAT CHANGED</span><h1 id="outcome-title">{result.headline}</h1><EconomicText as="p" mode={state.mode}>{result.summary}</EconomicText>{result.prediction && <div className="prediction-recall"><span>Your expectation</span><strong>{result.prediction}</strong><small>{choice ? `You chose: ${choice.shortTitle}.` : ''}</small></div>}</div><div className="change-list" aria-label="Revealed city changes">{metricOrder.map(metric => { const value = Math.round(result.changes[metric] ?? 0); return <div className={value > 0 ? 'positive' : value < 0 ? 'negative' : ''} key={metric}><span>{modeMetricLabel(metric, state.mode)}</span><strong>{value === 0 ? 'No clear shift' : signed(value)}</strong></div>})}</div></div>
    {result.event && <section className={`event-reveal event-reveal--${result.event.visual}`} aria-labelledby="event-title"><div className="event-stamp"><Sparkles size={22} /><span>{result.event.label}</span></div><div><h2 id="event-title">{result.event.title}</h2><EconomicText as="p" mode={state.mode}>{result.event.summary}</EconomicText><p className="event-interaction"><strong>Because the city remembers:</strong> <EconomicText mode={state.mode}>{result.event.interaction}</EconomicText></p>{state.mode === 'complex' && <p className="event-system-detail"><EconomicText mode={state.mode}>{result.event.detail}</EconomicText></p>}</div></section>}
    {result.councilNote && <div className="council-outcome"><Users size={18} /><p><strong>Council response:</strong> {result.councilNote}</p></div>}
    <div className="district-impact"><span>Across the city</span>{Object.entries(result.districtNotes).map(([district, note]) => <p key={district}><strong>{districts.find(item => item.id === district)?.name}:</strong> {note}</p>)}</div>
    <div className="workbench-footer"><span className="outcome-note">Some consequences arrive late. The city keeps a memory of each decision.</span><button className="primary-button" onClick={onLesson}>See the economic lesson <BookOpen size={18} /></button></div>
  </section>
}

function LessonPanel({ state, onNews }: { state: GameState; onNews: () => void }) {
  const result = state.currentResult!
  return <section className="workbench lesson-panel" aria-labelledby="lesson-title">
    <div className="lesson-icon"><Sparkles size={32} /></div><span className="section-kicker">WHY IT HAPPENED</span><h1 id="lesson-title"><EconomicText mode={state.mode}>{result.teachingTitle}</EconomicText></h1><p className="lesson-body"><EconomicText mode={state.mode}>{result.teachingBody}</EconomicText></p>
    <ol className="cause-chain">{result.causeChain.map((item, index) => <li key={item}><span>{index + 1}</span><p><EconomicText mode={state.mode}>{item}</EconomicText></p></li>)}</ol>
    <div className="teaching-prompt"><Lightbulb size={18} /><p>Think like an economist: who benefited first, who carried a cost, and which effect took time to appear?</p></div>
    <div className="workbench-footer"><button className="primary-button" onClick={onNews}>Read the city ledger <ArrowRight size={18} /></button></div>
  </section>
}

function LegacyPanel({ state, restart }: { state: GameState; restart: () => void }) {
  return <section className="legacy-panel" aria-labelledby="legacy-title"><div className="legacy-seal"><Landmark size={46} /></div><span className="section-kicker">YOUR EIGHT-YEAR LEGACY</span><h1 id="legacy-title">{legacyTitle(state.metrics)}</h1><p>EconCity is not a score to perfect. It is a record of priorities, trade-offs, and people affected over time.</p><div className="legacy-metrics">{metricOrder.map(metric => <div key={metric}><span>{modeMetricLabel(metric, state.mode)}</span><strong>{metric === 'treasury' ? money(state.metrics[metric] / 2) : `${state.metrics[metric]}%`}</strong><i><b style={{ width: `${state.metrics[metric]}%` }} /></i></div>)}</div><div className="legacy-actions"><button className="secondary-button" onClick={restart}><RotateCcw size={17} /> Start a new term</button><button className="primary-button" onClick={() => window.print()}>Save your legacy report</button></div></section>
}

function Welcome({ mode, onMode, onStart }: { mode: UnderstandingMode | null; onMode: (mode: UnderstandingMode) => void; onStart: (demo: boolean, tutorial?: boolean) => void }) {
  return <main className="welcome-screen"><div className="welcome-city" aria-hidden="true"><div className="welcome-sun" /><div className="welcome-skyline" /><div className="welcome-road" /><div className="welcome-park" /></div><section className="welcome-copy"><div className="welcome-mark"><Building2 size={29} /><span>ECONCITY</span></div><h1>The city remembers what you decide.</h1><p>A living economics game where budgets, policy, outside events, and earlier decisions combine across a changing city.</p>
    <section className="understanding-picker" aria-labelledby="understanding-title"><div className="understanding-heading"><div><span className="section-kicker">FIRST, CHOOSE YOUR LENS</span><h2 id="understanding-title">How should EconCity teach you?</h2></div><span>{glossarySize} terms explain themselves on hover</span></div><div className="mode-options">{modes.map(option => { const Icon = option.icon; const selected = mode === option.id; return <button key={option.id} className={selected ? 'is-selected' : ''} aria-pressed={selected} onClick={() => onMode(option.id)}><Icon size={22} /><span><strong>{option.name}</strong><small>{option.level}</small><em>{option.description}</em><b>{option.detail}</b></span>{selected && <span className="mode-check">Selected</span>}</button> })}</div></section>
    <div className="welcome-actions"><button className="primary-button" disabled={!mode} onClick={() => onStart(true)}>Play the 3-year judge demo <ArrowRight size={18} /></button><button className="secondary-button" disabled={!mode} onClick={() => onStart(false)}>Begin the full eight-year term</button><button className="secondary-button" disabled={!mode} onClick={() => onStart(true, true)}><Route size={18} /> Start with animated tutorial</button><a className="secondary-button" href="/?showcase=1"><Sparkles size={18} /> Open the presentation</a></div><div className="welcome-principles"><span><WalletCards size={18} /> Make a budget</span><span><Lightbulb size={18} /> Weigh evidence</span><span><Building2 size={18} /> Watch the city change</span></div></section></main>
}

export default function App() {
  const [state, setState] = useState<GameState>(() => initialState())
  const [showTutorial, setShowTutorial] = useState(false)
  const scenario = useMemo(() => currentScenario(state), [state])
  useEffect(() => {
    const saved = localStorage.getItem(SAVE_KEY)
    const preference = localStorage.getItem(PREF_KEY) as UnderstandingMode | null
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Partial<GameState>
        const fresh = initialState()
        const hydrated = { ...fresh, ...parsed, metrics: { ...fresh.metrics, ...parsed.metrics }, indicators: { ...fresh.indicators, ...parsed.indicators }, eventHistory: parsed.eventHistory ?? [] }
        if (hydrated.phase !== 'welcome') setState(hydrated)
        else if (preference && modes.some(mode => mode.id === preference)) setState({ ...hydrated, mode: preference })
      } catch { localStorage.removeItem(SAVE_KEY) }
    } else if (preference && modes.some(mode => mode.id === preference)) setState(current => ({ ...current, mode: preference }))
  }, [])
  useEffect(() => { if (state.phase !== 'welcome') localStorage.setItem(SAVE_KEY, JSON.stringify(state)) }, [state])
  useEffect(() => {
    const mute = () => setState(current => ({ ...current, muted: !current.muted }))
    const guide = () => setState(current => ({ ...current, showGuide: !current.showGuide }))
    window.addEventListener('econcity:mute', mute); window.addEventListener('econcity:guide', guide)
    return () => { window.removeEventListener('econcity:mute', mute); window.removeEventListener('econcity:guide', guide) }
  }, [])
  useEffect(() => {
    const handler = (event: KeyboardEvent) => { const index = Number(event.key) - 1; if (index >= 0 && index < districts.length && !['INPUT', 'TEXTAREA'].includes((event.target as HTMLElement)?.tagName)) setState(current => ({ ...current, selectedDistrict: districts[index].id })) }
    window.addEventListener('keydown', handler); return () => window.removeEventListener('keydown', handler)
  }, [])

  const chooseMode = (mode: UnderstandingMode) => { localStorage.setItem(PREF_KEY, mode); setState(current => ({ ...current, mode, councilPriority: mode === 'complex' ? current.councilPriority : null })) }
  const start = (demo: boolean, tutorial = false) => { const next = initialState(); next.mode = state.mode ?? 'standard'; next.maxYears = demo ? 3 : scenarios.length; next.phase = 'explore'; window.scrollTo({ top: 0, behavior: 'auto' }); setState(next); setShowTutorial(tutorial) }
  const restart = () => { localStorage.removeItem(SAVE_KEY); const next = initialState(); next.mode = state.mode; setShowTutorial(false); setState(next) }
  const returnHome = () => { localStorage.removeItem(SAVE_KEY); localStorage.removeItem(PREF_KEY); window.scrollTo({ top: 0, behavior: 'auto' }); setShowTutorial(false); setState(initialState()) }
  const commit = () => {
    const choice = scenario.choices.find(item => item.id === state.selectedChoiceId)
    if (!choice) return
    setState(current => ({ ...current, phase: 'transition' }))
    window.setTimeout(() => setState(current => resolveTurn(current, choice).state), state.reducedMotion ? 0 : 1050)
  }
  const nextYear = () => setState(current => current.year > current.maxYears ? { ...current, phase: 'legacy' } : { ...current, phase: 'explore', selectedDistrict: currentScenario(current).location })

  if (state.phase === 'welcome') return <Welcome mode={state.mode} onMode={chooseMode} onStart={start} />
  if (state.phase === 'legacy') return <div className="app-shell legacy-shell"><MetricRail state={state} onHome={returnHome} /><AdvancedIndicatorStrip state={state} /><LegacyPanel state={state} restart={restart} /><EconEducationHelper state={state} scenario={scenario} /></div>

  return <div className="app-shell">
    <a className="skip-link" href="#workbench">Skip to the decision area</a>
    <MetricRail state={state} onHome={returnHome} onTutorial={() => setShowTutorial(true)} />
    <AdvancedIndicatorStrip state={state} />
    <main>
      <DistrictStrip state={state} onSelect={id => setState({ ...state, selectedDistrict: id })} />
      <PixelCity key={state.selectedDistrict} district={state.selectedDistrict} metrics={state.metrics} previousMetrics={state.history.length > 1 ? state.history.at(-2) : undefined} choices={state.choices} previousChoices={state.choices.slice(0, -1)} event={['outcome', 'lesson', 'newspaper'].includes(state.phase) ? state.currentResult?.event : null} year={state.year} phase={state.phase} reducedMotion={state.reducedMotion} />
      <div id="workbench" className="workbench-wrap" aria-live={state.phase === 'outcome' ? 'polite' : undefined}>
        {state.phase === 'explore' && <ExplorePanel state={state} setState={setState} onBudget={() => setState({ ...state, phase: 'budget' })} />}
        {state.phase === 'budget' && <BudgetPanel state={state} setState={setState} />}
        {state.phase === 'decision' && <DecisionPanel state={state} setState={setState} />}
        {state.phase === 'prediction' && <PredictionPanel state={state} setState={setState} commit={commit} />}
        {state.phase === 'transition' && <section className="workbench transition-panel"><div className="transition-calendar"><span>YEAR {state.year}</span><ArrowRight size={28} /><span>YEAR {state.year + 1}</span></div><h1>Time moves through EconCity</h1><p>Buildings open, roads fill, budgets carry forward, and earlier choices continue to matter.</p></section>}
        {state.phase === 'outcome' && <OutcomePanel state={state} onLesson={() => setState({ ...state, phase: 'lesson' })} />}
        {state.phase === 'lesson' && <LessonPanel state={state} onNews={() => setState({ ...state, phase: 'newspaper' })} />}
        {state.phase === 'newspaper' && <section className="workbench newspaper-panel"><div className="newspaper-strip"><span>THE ECONCITY LEDGER</span><span>COMMUNITY EDITION</span></div><h1>{state.currentResult?.headline}</h1>{state.currentResult && <EconomicText as="p" mode={state.mode}>{state.currentResult.summary}</EconomicText>}<div className="newspaper-quote">“The city is made from choices that keep working after the meeting ends.”</div><div className="workbench-footer"><span>{state.year > state.maxYears ? 'Your term is complete.' : `Next: Year ${state.year} briefing.`}</span><button className="primary-button" onClick={nextYear}>{state.year > state.maxYears ? 'View your legacy' : 'Continue to next year'} <ArrowRight size={18} /></button></div></section>}
      </div>
    </main>
    <button className="settings-pill" onClick={() => setState({ ...state, showGuide: true })}><Settings2 size={17} /> Game guide</button>
    <EconEducationHelper state={state} scenario={scenario} />
    <GameTutorial open={showTutorial} onClose={() => setShowTutorial(false)} reducedMotion={state.reducedMotion} />
    {state.showGuide && <div className="guide-backdrop" role="presentation"><section className="guide-sheet" role="dialog" aria-modal="true" aria-labelledby="guide-title"><button className="icon-button guide-close" aria-label="Close guide" onClick={() => setState({ ...state, showGuide: false })}><X size={18} /></button><span className="section-kicker">HOW ECONCITY WORKS</span><h2 id="guide-title">Learn from the city, not a predicted score.</h2><ol><li>Visit districts and gather evidence.</li><li>Fund six departments within a fixed annual budget.</li><li>Choose a policy without seeing projected outcomes.</li><li>Record what you expect, then watch consequences unfold.</li><li>Use the revealed lesson to make a sharper next decision.</li></ol><div className="guide-mode"><strong>Understanding mode</strong><div>{modes.map(mode => <button key={mode.id} className={state.mode === mode.id ? 'is-selected' : ''} onClick={() => chooseMode(mode.id)}>{mode.name.replace(' understanding', '')}</button>)}</div><small>Changing mode immediately changes budget pressure, language, variables, and event complexity.</small></div><button className="primary-button guide-tutorial-button" onClick={() => { setState({ ...state, showGuide: false }); setShowTutorial(true) }}><Route size={18} /> Start animated tutorial</button><label className="settings-check"><input type="checkbox" checked={state.reducedMotion} onChange={event => setState({ ...state, reducedMotion: event.target.checked })} /> Reduce city motion</label></section></div>}
  </div>
}
