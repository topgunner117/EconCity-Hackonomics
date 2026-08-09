import { useEffect, useMemo, useRef, useState } from 'react'
import { BookOpenText, GraduationCap, LoaderCircle, Minimize2, Send } from 'lucide-react'
import { districts, scenarios } from '../game/data'
import { annualBudgetForMode, budgetRemaining } from '../game/engine'
import type { GameState, Scenario } from '../game/types'
import { HelperMessageText } from './HelperMessageText'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

const starterPrompts = ['Explain this decision', 'What should I investigate?', 'Explain opportunity cost', 'How does Memory work?']

function decisionTitles(ids: string[]) {
  return ids.flatMap(id => scenarios.flatMap(scenario => scenario.choices).filter(choice => choice.id === id).map(choice => choice.shortTitle))
}

export function EconEducationHelper({ state, scenario }: { state: GameState; scenario: Scenario }) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Hi, I am your EconEducation Helper. I can explain game mechanics, economic terms, evidence, and trade-offs without revealing hidden outcomes.' },
  ])
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const messageEndRef = useRef<HTMLDivElement>(null)
  const selectedChoice = scenario.choices.find(choice => choice.id === state.selectedChoiceId)
  const district = districts.find(item => item.id === state.selectedDistrict)
  const limit = annualBudgetForMode(state.mode)

  const context = useMemo(() => ({
    mode: state.mode,
    year: state.year,
    maxYears: state.maxYears,
    phase: state.phase,
    district: district?.name ?? state.selectedDistrict,
    budget: state.budget,
    budgetRemaining: budgetRemaining(state.budget, limit),
    annualBudget: limit,
    metrics: state.metrics,
    indicators: state.mode === 'complex' ? state.indicators : undefined,
    selectedChoice: selectedChoice?.title ?? null,
    councilPriority: state.councilPriority,
    previousDecisions: decisionTitles(state.choices),
    previousEvents: state.eventHistory.map(event => event.title),
    revealedOutcome: ['outcome', 'lesson', 'newspaper'].includes(state.phase) ? state.currentResult?.summary ?? null : null,
    scenario: {
      title: scenario.title,
      briefing: scenario.briefing,
      question: scenario.question,
      concepts: scenario.concepts,
      choices: scenario.choices.map(choice => ({
        title: choice.title,
        summary: choice.summary,
        cost: choice.cost,
        funding: choice.funding,
        uncertainty: choice.uncertainty,
        affected: choice.affected,
        evidence: choice.evidence,
        concepts: choice.concepts,
      })),
    },
  }), [district?.name, limit, scenario, selectedChoice?.title, state])

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  useEffect(() => { messageEndRef.current?.scrollIntoView({ behavior: state.reducedMotion ? 'auto' : 'smooth' }) }, [messages, loading, state.reducedMotion])

  async function ask(question = draft) {
    const cleanQuestion = question.trim()
    if (!cleanQuestion || loading) return
    const nextMessages = [...messages, { role: 'user' as const, content: cleanQuestion }]
    setMessages(nextMessages)
    setDraft('')
    setError('')
    setLoading(true)
    try {
      const response = await fetch('/api/econ-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages.slice(-8), context }),
      })
      const data = await response.json() as { message?: string; error?: string }
      if (!response.ok || !data.message) throw new Error(data.error || 'The helper could not answer right now.')
      setMessages(current => [...current, { role: 'assistant', content: data.message! }])
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The helper could not answer right now.')
    } finally {
      setLoading(false)
    }
  }

  if (!open) return <button className="econ-helper-orb" aria-label="Open EconEducation Helper" onClick={() => setOpen(true)}><GraduationCap size={27} /><span>EconEducation Helper</span></button>

  return <aside className="econ-helper" aria-label="EconEducation Helper">
    <header className="econ-helper__header">
      <div className="econ-helper__mark"><GraduationCap size={24} /></div>
      <div><strong>EconEducation Helper</strong><span>Learn the system. Keep the decision yours.</span></div>
      <button aria-label="Minimize helper" onClick={() => setOpen(false)}><Minimize2 size={18} /></button>
    </header>
    <div className="econ-helper__context"><BookOpenText size={15} /><span>Year {state.year} · {district?.name} · {state.phase}</span></div>
    <div className="econ-helper__messages" aria-live="polite">
      {messages.map((message, index) => <div key={`${message.role}-${index}`} className={`econ-helper__message econ-helper__message--${message.role}`}><span>{message.role === 'assistant' ? 'Helper' : 'You'}</span><HelperMessageText content={message.content} /></div>)}
      {loading && <div className="econ-helper__thinking"><LoaderCircle size={16} /> Connecting the evidence...</div>}
      <div ref={messageEndRef} />
    </div>
    {messages.length === 1 && <div className="econ-helper__prompts" aria-label="Suggested questions">{starterPrompts.map(prompt => <button key={prompt} onClick={() => ask(prompt)}>{prompt}</button>)}</div>}
    {error && <p className="econ-helper__error" role="alert">{error}</p>}
    <form className="econ-helper__form" onSubmit={event => { event.preventDefault(); void ask() }}>
      <label htmlFor="econ-helper-input">Ask about the city</label>
      <div><textarea ref={inputRef} id="econ-helper-input" rows={2} maxLength={700} value={draft} placeholder="Why does opportunity cost matter here?" onChange={event => setDraft(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); void ask() } }} /><button type="submit" disabled={!draft.trim() || loading} aria-label="Send question"><Send size={18} /></button></div>
      <small>No hidden forecasts. The helper teaches you how to reason.</small>
    </form>
  </aside>
}
