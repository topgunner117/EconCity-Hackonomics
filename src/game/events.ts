import type { CityEventResult, EconomicIndicators, GameState, Metrics, PolicyChoice, UnderstandingMode } from './types'

interface EventTemplate {
  id: string
  title: string
  label: string
  simple: string
  complex: string
  visual: CityEventResult['visual']
  baseEffects: Partial<Metrics>
  complexEffects: Partial<Metrics>
  indicators: Partial<EconomicIndicators>
}

const events: EventTemplate[] = [
  {
    id: 'fuel-spike', title: 'Regional fuel prices jump', label: 'MARKET SHOCK', visual: 'fuel',
    simple: 'Fuel costs rise across the region, making every car and delivery trip more expensive.',
    complex: 'A regional fuel-supply disruption raises household transport costs and municipal fleet expenses at the same time.',
    baseEffects: { treasury: -1, wellbeing: -1 }, complexEffects: { opportunity: -1, sustainability: -1 },
    indicators: { pricePressure: 4, unemployment: .3 },
  },
  {
    id: 'materials-surge', title: 'Construction materials become scarce', label: 'SUPPLY SHOCK', visual: 'construction',
    simple: 'Concrete, lumber, and skilled construction crews cost more than expected.',
    complex: 'A regional supply bottleneck raises capital costs and slows the rate at which housing and infrastructure can be delivered.',
    baseEffects: { treasury: -2 }, complexEffects: { opportunity: -1, wellbeing: -1 },
    indicators: { pricePressure: 3, rentPressure: 2 },
  },
  {
    id: 'heat-dome', title: 'A severe heat wave settles over EconCity', label: 'CLIMATE EVENT', visual: 'heat',
    simple: 'Clinics, cooling centers, trees, and reliable electricity become especially important.',
    complex: 'Extreme heat increases peak energy demand, worsens ozone exposure, and reduces outdoor labor productivity.',
    baseEffects: { wellbeing: -2, sustainability: -1 }, complexEffects: { opportunity: -1, treasury: -1 },
    indicators: { emissions: 2, unemployment: .2 },
  },
  {
    id: 'automation-wave', title: 'Factories adopt new automation', label: 'LABOR SHIFT', visual: 'audit',
    simple: 'Factories produce more, but some workers need training for different jobs.',
    complex: 'Capital investment raises industrial productivity while displacing routine work and increasing demand for technical skills.',
    baseEffects: { opportunity: -1, treasury: 1 }, complexEffects: { trust: -1, wellbeing: -1 },
    indicators: { unemployment: 1.2 },
  },
  {
    id: 'state-grant', title: 'A competitive state grant opens', label: 'FUNDING WINDOW', visual: 'grant',
    simple: 'The state offers matching funds for projects that already have a clear local plan.',
    complex: 'A time-limited intergovernmental grant lowers the marginal local cost of eligible public investment.',
    baseEffects: { treasury: 2, trust: 1 }, complexEffects: { opportunity: 1 },
    indicators: { debtLoad: -1 },
  },
  {
    id: 'storm-front', title: 'A powerful storm crosses the watershed', label: 'WEATHER ALERT', visual: 'storm',
    simple: 'Heavy rain tests streets, drains, bridges, and emergency services.',
    complex: 'Intense precipitation creates a correlated infrastructure shock across drainage, freight access, and emergency response.',
    baseEffects: { treasury: -2, wellbeing: -1 }, complexEffects: { opportunity: -1, sustainability: -1 },
    indicators: { pricePressure: 1 },
  },
  {
    id: 'price-wave', title: 'Food and rent outpace wages', label: 'PRICE PRESSURE', visual: 'inflation',
    simple: 'Household paychecks do not stretch as far as they did last year.',
    complex: 'Essentials inflation reduces real household purchasing power, with a larger burden on residents who spend most of their income on rent and food.',
    baseEffects: { wellbeing: -2, trust: -1 }, complexEffects: { opportunity: -1, treasury: -1 },
    indicators: { pricePressure: 5, rentPressure: 4 },
  },
  {
    id: 'credit-review', title: 'The city receives its fiscal review', label: 'CREDIT REVIEW', visual: 'audit',
    simple: 'Auditors examine whether the city can afford its promises and respond to another emergency.',
    complex: 'The review weighs debt-service coverage, reserve liquidity, and long-run operating obligations.',
    baseEffects: { trust: 1 }, complexEffects: { treasury: -1 },
    indicators: { debtLoad: -1 },
  },
]

const includesAny = (choices: string[], ids: string[]) => ids.some(id => choices.includes(id))

export function resolveUnexpectedEvent(state: GameState, choice: PolicyChoice): CityEventResult {
  const template = events[(state.year - 1) % events.length]
  const mode: UnderstandingMode = state.mode ?? 'standard'
  const choices = [...state.choices, choice.id]
  let interaction = 'The event reaches every district regardless of the policy selected this year.'
  let adjustment: Partial<Metrics> = {}
  const indicatorAdjustment: Partial<EconomicIndicators> = {}

  if (template.id === 'fuel-spike' && includesAny(choices, ['transit-bus'])) {
    adjustment = { opportunity: 2, wellbeing: 1, sustainability: 1 }
    interaction = 'Your rapid-bus investment gives residents an alternative when driving becomes more expensive.'
  } else if (template.id === 'materials-surge' && state.choices.includes('gap-bond')) {
    adjustment = { treasury: -1 }
    indicatorAdjustment.debtLoad = 1
    interaction = 'Last year’s bond protected services, but debt service and higher construction prices now compete for the same fiscal capacity.'
  } else if (template.id === 'materials-surge' && includesAny(choices, ['transit-bus', 'transit-road'])) {
    adjustment = { treasury: -1 }
    interaction = 'The transportation project remains possible, but the supply shock increases its capital cost after the decision is locked.'
  } else if (template.id === 'heat-dome' && (state.budget.environment >= 4.5 || state.choices.includes('transit-bus'))) {
    adjustment = { wellbeing: 2, sustainability: 2 }
    indicatorAdjustment.emissions = -2
    interaction = 'Earlier transit access and this year’s cooling investments reduce car exposure and help residents reach cooling centers.'
  } else if (template.id === 'automation-wave' && state.budget.education >= 5) {
    adjustment = { opportunity: 2, trust: 1 }
    indicatorAdjustment.unemployment = -1
    interaction = 'The larger education budget helps the college and workforce center open rapid retraining programs.'
  } else if (template.id === 'state-grant' && includesAny(choices, ['school-build', 'flood-resilient'])) {
    adjustment = { treasury: 2, opportunity: 1 }
    interaction = 'A project you already approved is ready for matching funds, so EconCity wins the grant instead of starting from zero.'
  } else if (template.id === 'storm-front' && includesAny(choices, ['flood-resilient'])) {
    adjustment = { treasury: 3, sustainability: 3, trust: 1 }
    interaction = 'The reinforced crossing and drainage system stay open, avoiding emergency repair costs.'
  } else if (template.id === 'storm-front' && includesAny(choices, ['flood-repair'])) {
    adjustment = { treasury: -2, sustainability: -2 }
    interaction = 'The quick repair restored access, but the old design remains exposed to the stronger storm.'
  } else if (template.id === 'price-wave' && includesAny(choices, ['inflation-target'])) {
    adjustment = { wellbeing: 2, opportunity: 1 }
    indicatorAdjustment.pricePressure = -1
    interaction = 'Targeted transit and food support reaches the households most exposed to rising essentials.'
  } else if (template.id === 'price-wave' && state.choices.includes('transit-bus')) {
    adjustment = { wellbeing: 1, opportunity: 1 }
    interaction = 'The rapid route built years earlier gives households a lower-cost alternative as fuel and food prices rise.'
  } else if (template.id === 'credit-review' && includesAny(choices, ['legacy-reserve'])) {
    adjustment = { treasury: 3, trust: 2 }
    indicatorAdjustment.debtLoad = -2
    interaction = 'The rebuilt reserve improves liquidity and gives the next council more room to respond.'
  } else if (template.id === 'credit-review' && includesAny(choices, ['gap-bond', 'school-build', 'flood-resilient'])) {
    adjustment = { treasury: -1 }
    indicatorAdjustment.debtLoad = 2
    interaction = 'Earlier borrowing financed public assets, but debt service now receives closer scrutiny.'
  }

  const scale = mode === 'guided' ? .65 : 1
  const complex = mode === 'complex' ? template.complexEffects : {}
  const effects = mergeScaled(template.baseEffects, complex, adjustment, scale)
  const indicatorEffects = mergeIndicators(template.indicators, indicatorAdjustment, mode === 'complex' ? 1 : .55)

  return {
    id: template.id,
    title: template.title,
    label: template.label,
    summary: mode === 'guided' ? template.simple : template.complex,
    detail: mode === 'complex'
      ? `System effect: ${formatIndicatorEffects(indicatorEffects)}.`
      : 'The city reveals how this outside event changes the result after your decision is locked.',
    interaction,
    visual: template.visual,
    effects,
    indicatorEffects,
  }
}

function mergeScaled(...parts: [...Partial<Metrics>[], number]) {
  const scale = parts.pop() as number
  const total: Partial<Metrics> = {}
  ;(parts as Partial<Metrics>[]).forEach(part => Object.entries(part).forEach(([key, value]) => {
    const metric = key as keyof Metrics
    total[metric] = Math.round(((total[metric] ?? 0) + (value ?? 0)) * 10) / 10
  }))
  Object.keys(total).forEach(key => { total[key as keyof Metrics] = Math.round((total[key as keyof Metrics] ?? 0) * scale * 10) / 10 })
  return total
}

function mergeIndicators(base: Partial<EconomicIndicators>, adjustment: Partial<EconomicIndicators>, scale: number) {
  const total: Partial<EconomicIndicators> = {}
  Object.entries({ ...base, ...adjustment }).forEach(([key]) => {
    const indicator = key as keyof EconomicIndicators
    total[indicator] = Math.round((((base[indicator] ?? 0) + (adjustment[indicator] ?? 0)) * scale) * 10) / 10
  })
  return total
}

function formatIndicatorEffects(effects: Partial<EconomicIndicators>) {
  return Object.entries(effects).map(([key, value]) => `${key.replace(/([A-Z])/g, ' $1').toLowerCase()} ${Number(value) >= 0 ? '+' : ''}${value}`).join(', ')
}
