import { describe, expect, it } from 'vitest'
import { buildHelperPrompt, type HelperGameContext } from './helperPrompt'

const context: HelperGameContext = {
  mode: 'standard',
  year: 1,
  maxYears: 3,
  phase: 'decision',
  district: 'Downtown',
  budget: { education: 4.5, health: 3.5, safety: 3.5, transport: 4.2, housing: 3.8, environment: 3.5 },
  budgetRemaining: 1,
  annualBudget: 24,
  metrics: { treasury: 48, trust: 54, opportunity: 51, wellbeing: 53, sustainability: 49 },
  selectedChoice: null,
  councilPriority: null,
  previousDecisions: [],
  previousEvents: [],
  scenario: {
    title: 'A budget with a gap',
    briefing: 'Revenue is lower than expected.',
    question: 'How will you close the gap?',
    concepts: ['Scarcity', 'Opportunity cost'],
    choices: [{ title: 'Trim every department a little', summary: 'Reduce departments equally.', cost: -1.5, funding: 'Service reductions', uncertainty: 'Lower', affected: 'Every district', evidence: ['Equal cuts are easy to explain.'], concepts: ['Scarcity'] }],
  },
}

describe('EconEducation Helper prompt', () => {
  it('teaches the game without embedding hidden scenario effects', () => {
    const prompt = buildHelperPrompt(context)
    expect(prompt).toContain('Never predict what each option will do')
    expect(prompt).toContain('Trim every department a little')
    expect(prompt).not.toContain('Bond payments arrive')
    expect(prompt).not.toContain('Annual debt payments now reduce')
    expect(prompt).not.toContain('treasury\":7')
  })
})
