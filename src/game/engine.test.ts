import { describe, expect, it } from 'vitest'
import { defaultBudget, scenarios } from './data'
import { annualBudget, annualBudgetForMode, budgetRemaining, initialState, resolveTurn, updateBudget } from './engine'

describe('EconCity simulation engine', () => {
  it('keeps annual allocations within clear limits', () => {
    const higherEducation = updateBudget(defaultBudget, 'education', 9)
    const lowerHousing = updateBudget(defaultBudget, 'housing', -5)
    expect(higherEducation.education).toBe(7)
    expect(lowerHousing.housing).toBe(1)
    expect(budgetRemaining(defaultBudget)).toBe(annualBudget - 23)
    expect(annualBudgetForMode('guided')).toBe(26)
    expect(annualBudgetForMode('complex')).toBe(23)
  })

  it('applies a policy result and schedules its delayed effect', () => {
    const state = { ...initialState(), phase: 'prediction' as const, selectedChoiceId: 'gap-bond', prediction: 'More opportunity' }
    const choice = scenarios[0].choices.find(item => item.id === 'gap-bond')!
    const resolved = resolveTurn(state, choice)
    expect(resolved.state.year).toBe(2)
    expect(resolved.state.metrics.trust).toBeGreaterThan(state.metrics.trust)
    expect(resolved.state.scheduled).toHaveLength(1)
    expect(resolved.result.prediction).toBe('More opportunity')
  })

  it('reveals a delayed effect in the year it is due', () => {
    const state = initialState()
    const choice = scenarios[0].choices.find(item => item.id === 'gap-bond')!
    const first = resolveTurn({ ...state, selectedChoiceId: choice.id, prediction: 'A stronger city budget' }, choice).state
    const nextChoice = scenarios[1].choices[0]
    const second = resolveTurn({ ...first, selectedChoiceId: nextChoice.id, prediction: 'More opportunity' }, nextChoice)
    expect(second.result.revealed).toHaveLength(1)
    expect(second.result.revealed[0].title).toBe('Bond payments arrive')
  })

  it('adds events in every mode and makes complex events affect advanced variables', () => {
    const choice = scenarios[0].choices[0]
    const guided = resolveTurn({ ...initialState(), mode: 'guided' }, choice)
    const complex = resolveTurn({ ...initialState(), mode: 'complex', councilPriority: 'households' }, choice)
    expect(guided.result.event.id).toBe('fuel-spike')
    expect(complex.result.event.id).toBe('fuel-spike')
    expect(complex.state.indicators.pricePressure).toBeGreaterThan(guided.state.indicators.pricePressure)
    expect(complex.result.councilNote).toContain('Neighborhood Coalition')
  })

  it('lets an outside event remember a decision from an earlier year', () => {
    const state = { ...initialState(), mode: 'complex' as const, year: 2, scenarioIndex: 1, choices: ['gap-bond'] }
    const choice = scenarios[1].choices[0]
    const resolved = resolveTurn(state, choice)
    expect(resolved.result.event.id).toBe('materials-surge')
    expect(resolved.result.event.interaction).toContain('Last year’s bond')
  })
})
