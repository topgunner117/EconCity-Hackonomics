import { Fragment, useId, useState } from 'react'
import { createPortal } from 'react-dom'
import type { CSSProperties, FocusEvent, MouseEvent, PointerEvent, ReactNode } from 'react'
import type { UnderstandingMode } from '../game/types'

interface Definition {
  guided: string
  standard: string
  complex?: string
}

const glossary: Record<string, Definition> = {
  'scarcity': { guided: 'There is not enough money or resources to do everything.', standard: 'Limited resources force people and governments to choose between competing uses.' },
  'opportunity cost': { guided: 'What you give up when you choose something else.', standard: 'The value of the best alternative sacrificed by a decision.' },
  'public debt': { guided: 'Money the city borrows and must repay later.', standard: 'Accumulated government borrowing that creates future repayment obligations.', complex: 'Outstanding public liabilities financed through future revenue and debt service.' },
  'municipal bond': { guided: 'A loan investors make to the city.', standard: 'A security issued by a local government to borrow for public projects.', complex: 'A local-government debt instrument repaid through taxes, fees, or dedicated revenue.' },
  'tax incidence': { guided: 'Who really ends up carrying the cost of a tax.', standard: 'How the economic burden of a tax is divided, which may differ from who sends the payment.' },
  'externalities': { guided: 'Side effects that reach people outside the decision.', standard: 'Costs or benefits imposed on people who were not directly part of a transaction.' },
  'induced demand': { guided: 'When easier driving encourages more driving until roads fill again.', standard: 'New road capacity can generate additional trips that absorb part of the initial congestion relief.' },
  'supply and demand': { guided: 'Prices change when what people want and what is available do not match.', standard: 'The interaction between available quantity and willingness to buy that helps determine prices.' },
  'time lags': { guided: 'Some results take years to appear.', standard: 'A delay between a policy action and its measurable economic effect.' },
  'incentives': { guided: 'Reasons that make people more or less likely to act.', standard: 'Rewards, costs, and rules that alter behavior.' },
  'human capital': { guided: 'Skills and knowledge that help people work and create value.', standard: 'The productive value of education, skills, experience, and health.' },
  'public goods': { guided: 'Shared services that benefit a whole community.', standard: 'Goods that are difficult to exclude people from using and are not depleted by one person’s use.' },
  'purchasing power': { guided: 'How much your money can actually buy.', standard: 'The quantity of goods and services that a unit of money can purchase.' },
  'inflation': { guided: 'When prices rise across many parts of the economy.', standard: 'A sustained increase in the general price level that reduces purchasing power.' },
  'fiscal capacity': { guided: 'How much room the city has to raise and spend money.', standard: 'A government’s ability to collect revenue, borrow responsibly, and fund services.' },
  'reserve liquidity': { guided: 'Emergency money the city can use quickly.', standard: 'Funds that can be accessed rapidly without new borrowing or asset sales.' },
  'debt service': { guided: 'The regular payments owed on city borrowing.', standard: 'Principal and interest payments required by outstanding debt.' },
  'real household purchasing power': { guided: 'What a household can buy after prices change.', standard: 'Household income adjusted for changes in the cost of goods and services.' },
  'marginal local cost': { guided: 'The extra amount the city pays for one more project.', standard: 'The additional local expense created by the next unit of public investment.' },
  'distributional effects': { guided: 'How benefits and costs land differently on different groups.', standard: 'The way a policy’s gains and burdens are divided across populations.' },
  'capital investment': { guided: 'Money spent on things that last, such as buildings and equipment.', standard: 'Spending on long-lived productive assets or infrastructure.' },
  'intertemporal choice': { guided: 'A choice between benefits now and costs later.', standard: 'A decision that distributes costs and benefits across different points in time.' },
  'resilience': { guided: 'The ability to keep working and recover during a crisis.', standard: 'The capacity of a system to absorb shocks, continue functioning, and recover.' },
  'cost avoidance': { guided: 'Spending now to prevent a larger bill later.', standard: 'Future expenses prevented by an earlier investment or intervention.' },
}

const terms = Object.keys(glossary).sort((a, b) => b.length - a.length)
const matcher = new RegExp(`(${terms.map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')

function EconomicTerm({ children, mode }: { children: string; mode: UnderstandingMode }) {
  const id = useId()
  const [position, setPosition] = useState<CSSProperties | null>(null)
  const definition = glossary[children.toLowerCase()]
  const copy = mode === 'complex' ? definition.complex ?? definition.standard : definition[mode]

  const open = (target: HTMLElement) => {
    const rect = target.getBoundingClientRect()
    const width = Math.min(300, window.innerWidth - 24)
    const left = Math.max(12, Math.min(window.innerWidth - width - 12, rect.left + rect.width / 2 - width / 2))
    const top = rect.bottom + 9 + 120 > window.innerHeight ? rect.top - 9 : rect.bottom + 9
    setPosition({ left, top, width, transform: top < rect.top ? 'translateY(-100%)' : undefined })
  }
  const show = (event: MouseEvent<HTMLSpanElement> | FocusEvent<HTMLSpanElement> | PointerEvent<HTMLSpanElement>) => open(event.currentTarget)

  return <>
    <span className="economic-term" tabIndex={0} aria-describedby={position ? id : undefined} onMouseEnter={show} onMouseOver={show} onPointerEnter={show} onMouseLeave={() => setPosition(null)} onPointerLeave={() => setPosition(null)} onFocus={show} onBlur={() => setPosition(null)} onClick={event => position ? setPosition(null) : open(event.currentTarget)} onKeyDown={event => { if (event.key === 'Escape') setPosition(null) }}>{children}</span>
    {position && createPortal(<span id={id} role="tooltip" className="economic-tooltip" style={position}><strong>{children}</strong><span>{copy}</span><small>Hover or focus any dotted term to learn it.</small></span>, document.body)}
  </>
}

export function EconomicText({ children, mode, as = 'span' }: { children: string; mode: UnderstandingMode | null; as?: 'span' | 'p' }) {
  const activeMode = mode ?? 'standard'
  const pieces = children.split(matcher)
  const content: ReactNode = pieces.map((piece, index) => glossary[piece.toLowerCase()]
    ? <EconomicTerm key={`${piece}-${index}`} mode={activeMode}>{piece}</EconomicTerm>
    : <Fragment key={`${piece}-${index}`}>{piece}</Fragment>)
  return as === 'p' ? <p>{content}</p> : <span>{content}</span>
}

export const glossarySize = terms.length
