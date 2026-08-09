export type MetricKey = 'treasury' | 'trust' | 'opportunity' | 'wellbeing' | 'sustainability'
export type DepartmentKey = 'education' | 'health' | 'safety' | 'transport' | 'housing' | 'environment'
export type DistrictKey = 'downtown' | 'riverside' | 'midtown' | 'northview' | 'college' | 'industrial'
export type Phase = 'welcome' | 'explore' | 'budget' | 'decision' | 'prediction' | 'transition' | 'outcome' | 'lesson' | 'newspaper' | 'legacy'
export type UnderstandingMode = 'guided' | 'standard' | 'complex'
export type CouncilPriority = 'households' | 'enterprise' | 'future'

export type Metrics = Record<MetricKey, number>
export type Budget = Record<DepartmentKey, number>

export interface EconomicIndicators {
  unemployment: number
  pricePressure: number
  debtLoad: number
  rentPressure: number
  emissions: number
}

export interface CityEventResult {
  id: string
  title: string
  label: string
  summary: string
  detail: string
  interaction: string
  visual: 'rain' | 'heat' | 'construction' | 'fuel' | 'grant' | 'storm' | 'inflation' | 'audit'
  effects: Partial<Metrics>
  indicatorEffects: Partial<EconomicIndicators>
}

export interface District {
  id: DistrictKey
  name: string
  subtitle: string
  color: string
  population: string
  concern: string
  facts: string[]
  residents: Resident[]
}

export interface Resident {
  name: string
  role: string
  quote: string
  district: DistrictKey
}

export interface PolicyChoice {
  id: string
  title: string
  shortTitle: string
  summary: string
  cost: number
  funding: string
  uncertainty: 'Lower' | 'Moderate' | 'Higher'
  affected: string
  evidence: string[]
  effects: Partial<Metrics>
  districtEffects: Partial<Record<DistrictKey, string>>
  delayed?: DelayedEffect
  concepts: string[]
  why: string
}

export interface DelayedEffect {
  afterYears: number
  title: string
  effects: Partial<Metrics>
  message: string
}

export interface Scenario {
  id: string
  year: number
  title: string
  location: DistrictKey
  briefing: string
  question: string
  concepts: string[]
  choices: PolicyChoice[]
}

export interface ScheduledEffect extends DelayedEffect {
  dueYear: number
  source: string
}

export interface TurnResult {
  headline: string
  summary: string
  changes: Partial<Metrics>
  districtNotes: Partial<Record<DistrictKey, string>>
  delayed: ScheduledEffect[]
  revealed: ScheduledEffect[]
  teachingTitle: string
  teachingBody: string
  causeChain: string[]
  prediction: string | null
  event: CityEventResult
  councilNote: string | null
}

export interface GameState {
  mode: UnderstandingMode | null
  year: number
  maxYears: number
  phase: Phase
  metrics: Metrics
  indicators: EconomicIndicators
  budget: Budget
  selectedDistrict: DistrictKey
  selectedChoiceId: string | null
  prediction: string | null
  scenarioIndex: number
  scheduled: ScheduledEffect[]
  currentResult: TurnResult | null
  history: Metrics[]
  choices: string[]
  eventHistory: CityEventResult[]
  councilPriority: CouncilPriority | null
  muted: boolean
  reducedMotion: boolean
  showGuide: boolean
}
