import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Building2, Gauge, GraduationCap,
  MapPinned, MousePointerClick, X,
} from 'lucide-react'
import './tutorial.css'

type Placement = 'bottom' | 'top' | 'left'

interface TutorialStep {
  id: string
  selector: string
  title: string
  copy: string
  placement: Placement
  icon: typeof Gauge
}

interface Geometry {
  target: CSSProperties
  card: CSSProperties
  placement: Placement
}

const tutorialSteps: TutorialStep[] = [
  { id: 'metrics', selector: '.metric-list', title: 'Read the city at a glance', copy: 'These indicators show the city budget, public trust, opportunity, wellbeing, and resilience. They respond after you commit, never before.', placement: 'bottom', icon: Gauge },
  { id: 'districts', selector: '.district-strip', title: 'Investigate every district', copy: 'Select neighborhoods to compare local facts and resident testimony. Number keys 1 through 6 switch districts quickly.', placement: 'bottom', icon: MapPinned },
  { id: 'city', selector: '.city-stage', title: 'Watch policy become visible', copy: 'Animated streets, buildings, residents, weather, and public projects change as your choices interact across years.', placement: 'top', icon: Building2 },
  { id: 'workbench', selector: '#workbench', title: 'Make one decision at a time', copy: 'Gather evidence, build a budget, choose a policy, and record your expectation. EconCity reveals the outcome only after commitment.', placement: 'top', icon: MousePointerClick },
  { id: 'helper', selector: '.econ-helper-orb', title: 'Ask for an explanation anytime', copy: 'The EconEducation Helper knows the rules and economic concepts. It teaches without giving away hidden outcomes.', placement: 'left', icon: GraduationCap },
]

function clamp(value: number, minimum: number, maximum: number) {
  return Math.max(minimum, Math.min(maximum, value))
}

function measureStep(step: TutorialStep): Geometry | null {
  const target = document.querySelector<HTMLElement>(step.selector)
  if (!target) return null
  const rect = target.getBoundingClientRect()
  const margin = 18
  const gap = 18
  const cardWidth = Math.min(380, window.innerWidth - margin * 2)
  const cardHeight = 250
  let placement = step.placement
  let left = clamp(rect.left + rect.width / 2 - cardWidth / 2, margin, window.innerWidth - cardWidth - margin)
  let top = rect.bottom + gap

  if (placement === 'top') top = rect.top - cardHeight - gap
  if (placement === 'left') {
    left = rect.left - cardWidth - gap
    top = rect.top + rect.height / 2 - cardHeight / 2
  }
  if (placement === 'bottom' && top + cardHeight > window.innerHeight - margin) {
    placement = 'top'
    top = rect.top - cardHeight - gap
  }
  if (placement === 'top' && top < margin) {
    placement = 'bottom'
    top = rect.bottom + gap
  }
  if (placement === 'left' && left < margin) {
    placement = rect.top > cardHeight + gap + margin ? 'top' : 'bottom'
    left = clamp(rect.left + rect.width / 2 - cardWidth / 2, margin, window.innerWidth - cardWidth - margin)
    top = placement === 'top' ? rect.top - cardHeight - gap : rect.bottom + gap
  }

  top = clamp(top, margin, Math.max(margin, window.innerHeight - cardHeight - margin))
  return {
    target: { top: Math.max(6, rect.top - 6), left: Math.max(6, rect.left - 6), width: Math.max(0, Math.min(window.innerWidth - 12, rect.width + 12)), height: Math.max(0, rect.height + 12) },
    card: { top, left, width: cardWidth },
    placement,
  }
}

function Pointer({ placement }: { placement: Placement }) {
  if (placement === 'top') return <ArrowDown size={28} />
  if (placement === 'left') return <ArrowRight size={28} />
  return <ArrowUp size={28} />
}

export function GameTutorial({ open, onClose, reducedMotion }: { open: boolean; onClose: () => void; reducedMotion: boolean }) {
  const [stepIndex, setStepIndex] = useState(0)
  const [geometry, setGeometry] = useState<Geometry | null>(null)
  const nextButton = useRef<HTMLButtonElement>(null)
  const step = tutorialSteps[stepIndex]

  useEffect(() => {
    if (!open) { setStepIndex(0); setGeometry(null); return }
    const target = document.querySelector<HTMLElement>(step.selector)
    if (!target) return
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: stepIndex < 2 ? 'start' : 'center' })
    const update = () => setGeometry(measureStep(step))
    const timer = window.setTimeout(update, reducedMotion ? 0 : 360)
    update()
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)
    return () => { window.clearTimeout(timer); window.removeEventListener('resize', update); window.removeEventListener('scroll', update, true) }
  }, [open, reducedMotion, step, stepIndex])

  useEffect(() => {
    if (!open) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') setStepIndex(current => Math.min(tutorialSteps.length - 1, current + 1))
      if (event.key === 'ArrowLeft') setStepIndex(current => Math.max(0, current - 1))
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, open])

  useEffect(() => {
    if (open && geometry) nextButton.current?.focus({ preventScroll: true })
  }, [geometry, open, stepIndex])

  if (!open || !geometry) return null
  const Icon = step.icon
  const last = stepIndex === tutorialSteps.length - 1

  return <div className="tutorial-layer" role="presentation">
    <div className="tutorial-highlight" style={geometry.target} aria-hidden="true" />
    <section className={`tutorial-card tutorial-card--${geometry.placement}`} style={geometry.card} role="dialog" aria-modal="true" aria-labelledby="tutorial-title" aria-describedby="tutorial-copy" key={step.id}>
      <span className="tutorial-pointer" aria-hidden="true"><Pointer placement={geometry.placement} /></span>
      <button className="tutorial-close" aria-label="Close tutorial" onClick={onClose}><X size={18} /></button>
      <div className="tutorial-heading"><span><Icon size={22} /></span><div><small>STEP {stepIndex + 1} OF {tutorialSteps.length}</small><h2 id="tutorial-title">{step.title}</h2></div></div>
      <p id="tutorial-copy">{step.copy}</p>
      <div className="tutorial-progress" aria-label="Tutorial progress">{tutorialSteps.map((item, index) => <button key={item.id} aria-label={`Go to tutorial step ${index + 1}`} aria-current={index === stepIndex ? 'step' : undefined} className={index === stepIndex ? 'is-active' : ''} onClick={() => setStepIndex(index)} />)}</div>
      <footer><button className="tutorial-skip" onClick={onClose}>Skip tour</button><div><button disabled={stepIndex === 0} onClick={() => setStepIndex(current => Math.max(0, current - 1))}><ArrowLeft size={16} /> Back</button><button ref={nextButton} className="tutorial-next" onClick={() => last ? onClose() : setStepIndex(current => current + 1)}>{last ? 'Finish tutorial' : 'Next'} {!last && <ArrowRight size={16} />}</button></div></footer>
    </section>
  </div>
}
