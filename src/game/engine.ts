import { defaultBudget, departments, scenarios } from './data'
import { resolveUnexpectedEvent } from './events'
import type { Budget, CouncilPriority, DepartmentKey, EconomicIndicators, GameState, Metrics, PolicyChoice, ScheduledEffect, TurnResult, UnderstandingMode } from './types'

export const annualBudget = 24

export const annualBudgetForMode = (mode: UnderstandingMode | null) => mode === 'guided' ? 26 : mode === 'complex' ? 23 : annualBudget

export const initialMetrics: Metrics = {
  treasury: 48,
  trust: 54,
  opportunity: 51,
  wellbeing: 53,
  sustainability: 49,
}

export const initialIndicators: EconomicIndicators = {
  unemployment: 5.8,
  pricePressure: 3.1,
  debtLoad: 28,
  rentPressure: 61,
  emissions: 52,
}

export function initialState(): GameState {
  return {
    mode: null,
    year: 1,
    maxYears: scenarios.length,
    phase: 'welcome',
    metrics: initialMetrics,
    indicators: initialIndicators,
    budget: { ...defaultBudget },
    selectedDistrict: 'downtown',
    selectedChoiceId: null,
    prediction: null,
    scenarioIndex: 0,
    scheduled: [],
    currentResult: null,
    history: [initialMetrics],
    choices: [],
    eventHistory: [],
    councilPriority: null,
    muted: false,
    reducedMotion: typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true,
    showGuide: false,
  }
}

export const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)))

export function budgetTotal(budget: Budget) {
  return Object.values(budget).reduce((sum, value) => sum + value, 0)
}

export function budgetRemaining(budget: Budget, limit = annualBudget) {
  return Number((limit - budgetTotal(budget)).toFixed(1))
}

export function updateBudget(budget: Budget, key: DepartmentKey, next: number) {
  return { ...budget, [key]: Math.max(1, Math.min(7, Number(next.toFixed(1)))) }
}

function combineEffects(...effects: Partial<Metrics>[]) {
  const total: Partial<Metrics> = {}
  effects.forEach(effect => {
    Object.entries(effect).forEach(([key, value]) => {
      const metric = key as keyof Metrics
      total[metric] = (total[metric] ?? 0) + (value ?? 0)
    })
  })
  return total
}

function applyMetrics(metrics: Metrics, effects: Partial<Metrics>) {
  return Object.fromEntries(
    Object.entries(metrics).map(([key, value]) => [key, clamp(value + (effects[key as keyof Metrics] ?? 0))]),
  ) as Metrics
}

function applyIndicators(indicators: EconomicIndicators, effects: Partial<EconomicIndicators>) {
  const ranges: Record<keyof EconomicIndicators, [number, number]> = {
    unemployment: [1, 25], pricePressure: [-2, 20], debtLoad: [0, 100], rentPressure: [0, 100], emissions: [0, 100],
  }
  const nextIndicators = { ...indicators }
  ;(Object.keys(indicators) as (keyof EconomicIndicators)[]).forEach(indicator => {
    const [minimum, maximum] = ranges[indicator]
    const next = indicators[indicator] + (effects[indicator] ?? 0)
    nextIndicators[indicator] = Math.round(Math.max(minimum, Math.min(maximum, next)) * 10) / 10
  })
  return nextIndicators
}

function budgetEffects(budget: Budget, mode: UnderstandingMode | null): Partial<Metrics> {
  const effect: Partial<Metrics> = {}
  const base = defaultBudget
  const changes = departments.map(department => ({ id: department.id, delta: budget[department.id] - base[department.id] }))
  changes.forEach(({ id, delta }) => {
    if (id === 'education') {
      effect.opportunity = (effect.opportunity ?? 0) + delta * 1.2
      effect.wellbeing = (effect.wellbeing ?? 0) + delta * 0.4
    }
    if (id === 'health') effect.wellbeing = (effect.wellbeing ?? 0) + delta * 1.1
    if (id === 'safety') effect.trust = (effect.trust ?? 0) + delta * 0.8
    if (id === 'transport') {
      effect.opportunity = (effect.opportunity ?? 0) + delta * 0.75
      effect.sustainability = (effect.sustainability ?? 0) + delta * 0.6
    }
    if (id === 'housing') {
      effect.wellbeing = (effect.wellbeing ?? 0) + delta * 0.8
      effect.trust = (effect.trust ?? 0) + delta * 0.45
    }
    if (id === 'environment') {
      effect.sustainability = (effect.sustainability ?? 0) + delta * 1.2
      effect.wellbeing = (effect.wellbeing ?? 0) + delta * 0.3
    }
  })
  const scale = mode === 'guided' ? 1.12 : mode === 'complex' ? .92 : 1
  Object.keys(effect).forEach(key => { effect[key as keyof Metrics] = (effect[key as keyof Metrics] ?? 0) * scale })
  return effect
}

function councilEffects(priority: CouncilPriority | null, mode: UnderstandingMode | null): { effects: Partial<Metrics>; note: string | null } {
  if (mode !== 'complex' || !priority) return { effects: {}, note: null }
  const options: Record<CouncilPriority, { effects: Partial<Metrics>; note: string }> = {
    households: { effects: { trust: 1, wellbeing: 1 }, note: 'The Neighborhood Coalition sees its testimony reflected in the process, strengthening public legitimacy.' },
    enterprise: { effects: { opportunity: 1, treasury: .5, trust: -.5 }, note: 'The Employers Council values the focus on implementation capacity, while neighborhood organizers remain watchful.' },
    future: { effects: { sustainability: 1, treasury: -.5 }, note: 'The Future Generations Committee keeps long-run risk on the agenda, even when the investment is less visible today.' },
  }
  return options[priority]
}

function headlineFor(choice: PolicyChoice, revealed: ScheduledEffect[]) {
  if (revealed.length) return revealed[0].title
  if (choice.id.includes('transit')) return 'A new path through the city'
  if (choice.id.includes('housing')) return 'The housing question changes shape'
  if (choice.id.includes('factory')) return 'The Industrial Ward reacts'
  if (choice.id.includes('flood')) return 'Riverside begins to recover'
  return 'EconCity moves into a new year'
}

export function resolveTurn(state: GameState, choice: PolicyChoice): { state: GameState; result: TurnResult } {
  const remaining = budgetRemaining(state.budget, annualBudgetForMode(state.mode))
  const dueYear = state.year + 1
  const revealed = state.scheduled.filter(effect => effect.dueYear === dueYear)
  const stillScheduled = state.scheduled.filter(effect => effect.dueYear !== dueYear)
  const delayed = choice.delayed ? [{ ...choice.delayed, dueYear: state.year + choice.delayed.afterYears, source: choice.shortTitle }] : []
  const unexpectedEvent = resolveUnexpectedEvent(state, choice)
  const council = councilEffects(state.councilPriority, state.mode)
  const spendingEffect = { treasury: Math.round(remaining * 1.5 - choice.cost * 2) }
  const changes = combineEffects(budgetEffects(state.budget, state.mode), choice.effects, spendingEffect, unexpectedEvent.effects, council.effects, ...revealed.map(item => item.effects))
  const nextMetrics = applyMetrics(state.metrics, changes)
  const nextIndicators = applyIndicators(state.indicators, unexpectedEvent.indicatorEffects)
  const teachingTitle = revealed.length ? revealed[0].title : choice.concepts[0]
  const teachingBody = revealed.length
    ? `${revealed[0].message} This is a delayed consequence: decisions can continue shaping a city after the first headlines fade.`
    : choice.why
  const causeChain = revealed.length
    ? [revealed[0].source, 'A delayed effect built over several years', revealed[0].message]
    : [choice.shortTitle, choice.summary, choice.why]
  const result: TurnResult = {
    headline: headlineFor(choice, revealed),
    summary: revealed.length
      ? `${revealed[0].message} The current year’s budget and policy also changed the city in quieter ways.`
      : `The city responds first in the places closest to this decision. Some effects will remain uncertain until later years.`,
    changes,
    districtNotes: choice.districtEffects,
    delayed,
    revealed,
    teachingTitle,
    teachingBody,
    causeChain,
    prediction: state.prediction,
    event: unexpectedEvent,
    councilNote: council.note,
  }
  return {
    result,
    state: {
      ...state,
      year: dueYear,
      phase: 'outcome',
      metrics: nextMetrics,
      indicators: nextIndicators,
      selectedChoiceId: null,
      prediction: null,
      scenarioIndex: Math.min(state.scenarioIndex + 1, scenarios.length - 1),
      scheduled: [...stillScheduled, ...delayed],
      currentResult: result,
      history: [...state.history, nextMetrics],
      choices: [...state.choices, choice.id],
      eventHistory: [...state.eventHistory, unexpectedEvent],
      councilPriority: null,
    },
  }
}

export function legacyTitle(metrics: Metrics) {
  const ranked = (Object.entries(metrics) as [keyof Metrics, number][]).sort((a, b) => b[1] - a[1])
  const best = ranked[0][0]
  const title: Record<keyof Metrics, string> = {
    treasury: 'The Prepared Steward',
    trust: 'The Community Listener',
    opportunity: 'The Opportunity Builder',
    wellbeing: 'The Everyday Mayor',
    sustainability: 'The Resilient Reformer',
  }
  return title[best]
}

export function metricLabel(key: keyof Metrics) {
  return ({ treasury: 'Treasury', trust: 'Public Trust', opportunity: 'Opportunity', wellbeing: 'Wellbeing', sustainability: 'Sustainability' })[key]
}
